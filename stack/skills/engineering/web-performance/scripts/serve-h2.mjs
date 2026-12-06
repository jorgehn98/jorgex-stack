#!/usr/bin/env node
// Serves a static production build over HTTP/2 + TLS for local performance measurement.
// HTTP/1.1 caps parallel requests per origin, so measuring over it turns extra chunks into false regressions.
import { createSecureServer } from 'node:http2';
import { createReadStream, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';
import { createGzip } from 'node:zlib';

const usage =
  'usage: serve-h2.mjs <root> <port> [--cert-dir DIR] [--fallback FILE] [--immutable-prefix PREFIX]...\n' +
  '  --cert-dir          directory with key.pem and cert.pem (default: $PERF_DIR)\n' +
  '  --fallback          file under <root> served for unknown paths, e.g. index.html for a SPA (default: 404)\n' +
  '  --immutable-prefix  URL prefix of hashed assets cached as immutable, e.g. /assets/ (repeatable)';

function fail(message) {
  console.error(`serve-h2: ${message}\n${usage}`);
  process.exit(1);
}

let parsed;
try {
  parsed = parseArgs({
    allowPositionals: true,
    options: {
      'cert-dir': { type: 'string' },
      fallback: { type: 'string' },
      'immutable-prefix': { type: 'string', multiple: true, default: [] },
    },
  });
} catch (error) {
  fail(error.message);
}
const { values, positionals } = parsed;
if (positionals.length !== 2) fail('expected <root> and <port>');

const root = resolve(positionals[0]);
const port = Number(positionals[1]);
const certDir = values['cert-dir'] ?? process.env.PERF_DIR;
if (!statSync(root, { throwIfNoEntry: false })?.isDirectory()) fail(`root is not a directory: ${root}`);
if (!Number.isInteger(port) || port < 1 || port > 65535) fail(`invalid port: ${positionals[1]}`);
if (!certDir) fail('no certificate directory: pass --cert-dir or set PERF_DIR');

let tls;
try {
  tls = { key: readFileSync(join(certDir, 'key.pem')), cert: readFileSync(join(certDir, 'cert.pem')) };
} catch {
  fail(
    `missing key.pem/cert.pem in ${certDir}; create them once with:\n` +
      `  openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj /CN=localhost -keyout "${certDir}/key.pem" -out "${certDir}/cert.pem"`
  );
}

const fallback = values.fallback ? resolve(root, values.fallback) : null;
if (fallback && !fallback.startsWith(root + sep)) fail(`fallback must be inside root: ${fallback}`);
if (fallback && !statSync(fallback, { throwIfNoEntry: false })?.isFile()) fail(`fallback not found: ${fallback}`);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.wasm': 'application/wasm',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

// Any stat error (ENOENT, ENOTDIR for /file.html/x, ...) means there is nothing to serve.
function isFile(file) {
  try {
    return statSync(file).isFile();
  } catch {
    return false;
  }
}

// Resolves inside <root> only; anything that escapes it is treated as not found. Tries
// /path, /path/index.html and /path.html, the layouts static exports use. Symlinks are followed.
function lookup(urlPath) {
  let path;
  try {
    path = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  } catch {
    return null;
  }
  if (path.includes('\0')) return null;
  const file = resolve(root, `.${path}`);
  if (file === root) return isFile(join(root, 'index.html')) ? join(root, 'index.html') : null;
  if (!file.startsWith(root + sep)) return null;
  return [file, join(file, 'index.html'), `${file}.html`].find(isFile) ?? null;
}

createSecureServer({ ...tls, allowHTTP1: true }, (req, res) => {
  const file = lookup(req.url) ?? fallback;
  if (!file) {
    res.statusCode = 404;
    res.end('not found');
    return;
  }
  const type = types[extname(file).toLowerCase()] ?? 'application/octet-stream';
  const immutable = values['immutable-prefix'].some((prefix) => req.url.startsWith(prefix));
  res.setHeader('content-type', type);
  res.setHeader('cache-control', immutable ? 'public, max-age=31536000, immutable' : 'no-cache');
  const stream = createReadStream(file).on('error', () => res.destroy());
  if (/text|javascript|json|xml|svg|manifest|wasm/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '')) {
    res.setHeader('content-encoding', 'gzip');
    stream.pipe(createGzip()).pipe(res);
  } else stream.pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`serving ${root} on https://localhost:${port}`));
