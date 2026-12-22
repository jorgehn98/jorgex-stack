# Decisions by area

Defaults, traps and the gate of each area. The defaults are this skill's own criteria, not official guidance: a requirement of the brief overrides them, and the record says which one did.

Contents: Type and architecture · Language and framework · Data · Identity and services · Hosting · Security and cost

## Type and architecture

- **Platform**: the most web option that covers the hard requirements, in this order: responsive web, PWA, web wrapper in a native shell, cross-platform, native. Go up one step only for a hard requirement (Bluetooth, NFC or USB on iOS, guaranteed background work, store presence with real native value). Read the stores' review, billing and testing rules before committing to an app. A bot is a scheduled script with logs, not an application.
- **Rendering is decided per zone**, not per project: static, then cached with invalidation, then rendered per request, then SPA. An SPA only where public SEO does not apply. Public content that must be indexed or cited by AI goes in the first HTML response; check it with curl. Isolate the dynamic part before making a whole route dynamic, and check that the chosen host really supports the framework's regeneration (server runtime, cache shared between instances).
- **Content**: ask who edits and how often before naming a tool. Developers: files in Git. A small non-technical team, weekly: a CMS on top of Git. Daily edits, roles or scheduling: a headless CMS. User-generated or highly relational: the application database, not a CMS. Decide how an update is triggered, how drafts are previewed and what happens if the CMS is down during a build.
- **Online store**: an existing commerce platform by default; a payment link on a static site for a handful of products; custom only when the business model fits no platform.
- **Architecture**: a modular monolith with one database and managed services. "Modular" counts only when a tool enforces the boundaries in CI.
- **Splitting a service** needs a signal measured over several weeks or releases (teams blocking each other's releases, a module with a different load or availability, mandatory isolation), and CI/CD, correlated tracing, versioned contracts and an on-call owner already in place. Services that deploy together or share a database are a distributed monolith: redraw the boundaries or consolidate, never add services.
- **Outgrowing a BaaS** starts with an API layer of your own in front, not with a rewrite.

**Gate:** project type and platform, content strategy, rendering per zone and architecture style decided, each tied to the brief.

## Language and framework

- Order: team experience, rendering mode, framework category, product.
- **Filters that eliminate**: active support for the whole path (if the host drops a runtime before the language does, the host's date governs) and a host that accepts the runtime.
- What the maintainer knows today outweighs most technical advantages. For a one-person team, that person counts.
- List the 5 to 10 capabilities the project needs and check that each has a maintained library with more than one maintainer. A missing key library weighs more than any benchmark.
- Performance is a criterion only with a number. On a public page that number includes initial JavaScript and transfer size for the devices and networks in the brief.
- One language across layers unless a recorded reason (a required SDK, a measured need) justifies another.
- **Novelty is a budget.** Spend it only on a real problem the boring option cannot solve, and write the reason. Boring never justifies an unsupported version.
- **Health check** for the framework and key dependencies: end of support against the project's expected life, time from advisory to fix, the LICENSE file read by hand, governance, migration path of the last major version, recent activity. No support policy or a 0.x version is a medium risk: pin it and keep tests. Popularity surveys are not a criterion.

**Gate:** language and framework tied to the brief, supported version checked and dated, key libraries checked, novelty declared, health check done or marked as not done.

## Data

- **Is a database needed?** Once users write in production, more than one process writes, or corruption would cost money or trust, it is no longer a file. Ask volume, write rate and concurrent writers.
- **Default**: a general-purpose relational database. Another family only with a measurement. SQLite does not fit several servers, a network file system or many concurrent writers.
- **Search, queues, vectors and time series start in the main database.** Every extra store is another copy of data that may be personal and needs a measurement behind it. Jobs are idempotent, have capped retries and carry IDs, not personal data.
- **Multi-tenancy**: a shared database with a tenant column and row-level security; stronger isolation only for per-tenant keys, restore, residency or load. In PostgreSQL, superusers, `BYPASSRLS` roles and the table owner bypass row-level security, so the application never connects as one of them.
- **Operation**: managed by default. Self-host only with a concrete reason and a named person who owns backups and tested restores. A BaaS only with its exit path written, including what does not export (auth, policies, storage, functions). Before putting data that cannot be lost on a free plan, check its backup and pause rules.
- **Region** follows the brief. It is often fixed at creation, backups and replicas have a region of their own, and a list of regions is not a legal guarantee.
- **Recovery**: write RPO and RTO. A backup that was never restored is an assumption: put a date on the first restore test and record the measured RTO. Keep an encrypted copy outside the failure domain with separate credentials, because some providers delete automatic backups with the instance. Point-in-time recovery when the RPO is minutes. After a restore, reapply deletions.
- **Migrations**: versioned, immutable once shared, generated SQL reviewed, run one at a time by the pipeline with a user other than the application's, backup before anything destructive. Incompatible changes go through expand and contract, including the final removal. Most `ALTER TABLE` forms in PostgreSQL take an exclusive lock: test on realistic volume.
- **Connections**: serverless goes through a pooler, migrations connect directly. Transaction-mode pooling breaks session state and some prepared statements. In libpq, `sslmode=require` does not stop a man in the middle; `verify-full` does. Some providers offer encryption at rest only at creation.
- **Files and cache**: private bucket with metadata in the database. A signed URL is a bearer credential: keep it short-lived. A cookie does not make a response private: personalized responses need `Cache-Control: private` or a per-user key.
- **License**: if the product is offered as a service or redistributed, read the engine's current license.
- **Data map**, one row per store: store, data (which is personal), sensitivity (public, internal, personal, sensitive), retention, region. Caches, logs, analytics and backups are stores too, a copy inherits the sensitivity of its source, and personal data must be locatable per user in all of them. Sensitive data (health, biometrics, minors, payments) goes in an isolated store with logged access and separate encryption keys, never into cache, search, analytics or logs, and is marked `[NEED: legal review]`.

**Gate:** need for a database justified; operating model and region; RPO and RTO; backup policy with a tested or scheduled restore; migration strategy; data map with retention and region.

## Identity and services

- **Build or integrate**: build what differentiates the product, integrate what everyone needs the same way. Count the operation and the exit in the cost; an exit that cannot be described in two sentences is high lock-in. Add your own interface only around what is hard to replace or has a second real candidate.
- **No "just in case" accounts.** Public content, forms, guest checkout with a signed link and public APIs with a key do not need them.
- **Ask an identity provider before choosing it**: can users and password hashes be exported, in what format and on which plan; can existing hashes be imported; what happens to login when it is down.
- **Expensive to revert, decided before the first user**: an own opaque user ID (not the email or a provider's `sub`); external identities in a separate table keyed by `iss` and `sub`; organization and membership model; hash algorithm and parameters stored with each hash; email verification and account linking; session model and cookie domain; where authorization is enforced; deletion and anonymization.
- **Sessions**: opaque `HttpOnly` cookie, revocable on the server. JWTs only when several services or non-browser clients validate without a shared store. Session IDs and tokens never go in `localStorage` or `sessionStorage`.
- **Authorization**: deny by default, on the server, per object on every request; the organization comes from the session, never from the client. Recovery must not be weaker than normal access. Take password rules from the current NIST SP 800-63B, not from memory.
- **Payments**: decide processor (you are the legal seller and keep taxes and disputes) or merchant of record (it is the seller, and you give up part of the control over receipts, refunds and branding). A merchant of record does not settle every tax: countries it does not cover stay with the seller, `[NEED: legal review]`, and it fits physical goods and in-person services poorly. Ask the merchant of record who owns the customer data and what happens to subscriptions if you leave. Hosted checkout by default; card data never touches your server. Access is granted and revoked from verified provider events, never from the browser redirect. Webhooks verify the signature on the raw body, deduplicate, do not depend on order and are reconciled.
- **Email**: always a sending service, on your own domain with SPF, DKIM and DMARC; separate transactional from marketing. SMS, push or WhatsApp only for a measured case email does not cover, with `[NEED: legal review]` for consent.
- **Realtime**: the simplest transport the tolerated delay allows, starting with polling. Check the idle timeouts of proxies and CDNs. A WebSocket authenticates in the handshake, validates `Origin` and authorizes each message.
- **AI**: keys only on the server; one layer of your own between the app and the model, without a multi-provider abstraction on day one; hard spend limit, per-user limit and alerts from the start (a 429 from a spend cap does not clear on retry); a fixed case set before changing model or prompt; model output is untrusted input and authorization lives in the systems it calls. Personal data in prompts leaves the perimeter: `[NEED: legal review]`.
- **Dependencies**: lockfile, alerts and license policy from the first commit, and a cooldown before adopting newly published versions. Read the real SLA, not the pricing page.

**Gate:** each service tied to the brief with its build-or-integrate reason; expensive-to-revert decisions written; exit, export, SLA and region answered or pending.

## Hosting

- **Model**: no server logic of your own, static hosting and stop. Otherwise the deciding question is who operates it: nobody technical, a PaaS or frontend platform; one developer with time, PaaS or managed containers. Bursty load favors scale to zero; constant load, a fixed instance. A VPS needs a named operator and tested backups. Kubernetes only with many services, a team that maintains the cluster and a need no PaaS covers. For a prototype, the most managed option.
- **Check the real plan before closing**: whether its terms allow commercial use (some free plans forbid it), duration and payload limits, pauses, log retention, spend cap, export. Long jobs, persistent connections or disk rule out many frontend platforms.
- **Environments**: local, preview per pull request, production. Persistent staging only for a validation previews cannot cover. Each environment has its own secrets, database and credentials; none points at production data or uses real personal data without an explicit decision. Previews with unpublished content are neither public nor indexable.
- **Pipeline**: production changes only through it. Minimal token permissions, short-lived cloud credentials, third-party actions pinned by SHA, no untrusted code with secrets, a single concurrent production deploy. Check that the plan includes environment protection.
- **Rollback** does not revert data, migrations or environment variables: write what to do with them and test it once before it is needed. Migrations run before the new version receives traffic and stay compatible with the old one. A smoke test and an error alert after every deploy.
- **Region**: compute next to the database, including a landing's form handler. The platform's default may be the wrong one. Measure before adding regions.
- **Domain**: registered to the project owner, with auto-renewal, MFA and a second administrator. Automatic TLS. HSTS starts with a short `max-age`, and `preload` only when certain; CSP starts in report-only.
- **Images and fonts**: decide who resizes and transcodes (build, host or framework), because a host that does neither leaves it to be done before deploying, and whether fonts are self-hosted. A third-party font service receives the visitor's IP, which the legal phase of `landing-launch` needs to know.
- **Cost**: estimate by billing dimension. An alert is not a cap: check whether the provider notifies, pauses late or never stops. Alert from day one; a hard cap when downtime is preferable to the bill. The owner holds the payment account.
- **Infrastructure as code** once there is a second environment, a second person or an audit requirement; before that, a written list of resources.
- **Observability**: *minimum* (landing, content) is an external probe on the URL and the form, domain and certificate expiry, and one named person who reads the alerts. *Medium* (app or small API) adds errors, latency, structured logs, saturation and scheduled tasks. *High* (paid product, API with clients) adds traces, objectives on one to three critical flows, on-call and a status page. Move up when an hour down has an economic or contractual cost, or more than one person touches production. No personal data or secrets in logs.

**Gate:** hosting model checked against the provider's real plan; environments and deployment with rollback; region; cost estimate with alerts and a cap, or the recorded decision not to have one; domain owner and renewal; observability level.

## Security and cost

This area reviews what the others decided and fills the gaps. Rigor follows data sensitivity and the impact of a failure, not team size. Levels refer to OWASP ASVS; read its current edition.

| Project | Rigor | Can skip |
|---|---|---|
| Static, no personal data | HTTPS with HSTS, basic headers, no secrets in the repository, dependencies up to date, cost alert | threat model, full ASVS |
| With forms, newsletter or analytics | plus minimization and retention, form provider review, reasonable CSP, anti-spam | ASVS level 2 |
| App with accounts | ASVS level 2, threat model, current OWASP Top 10, security logs, tested restore | level 3 |
| Public API or integrations | plus authorization per resource, rate limits, input validation at the edge, explicit CORS origins | level 3 unless data is critical |
| Health, finance or severe impact | ASVS level 3, independent review, secret rotation, legal review first | nothing |

**Threat model in half an hour**: ten minutes for the data flow and trust boundaries, ten for STRIDE over each flow and store, ten to choose mitigate, eliminate, transfer or accept. The top three to five risks become tasks. Repeat it when the design changes.

**Before launch**, each line with evidence, or the reason it does not apply:

1. Access denied by default and enforced on the server per resource.
2. No secret in the repository, its history or the image; scanning active; a plan to revoke and rotate.
3. Least-privilege credentials per environment; the pipeline treated as production; MFA on the provider, DNS, repository and administrator email.
4. HTTPS, HSTS and security headers checked on the real response, not in the configuration.
5. Dependencies pinned, scanned and updated.
6. Errors show no internal data and fail closed.
7. Security events logged and alerted, without unnecessary personal data.
8. Personal data inventoried, with retention and deletion; what is not needed is not collected.
9. Encrypted backups and at least one tested restore.
10. A vulnerability reporting channel if there are external users and someone reads it. An expired `security.txt` is worse than none.
11. Budget with an owner, alerts, a limit on pay-per-use services and a monthly review.

**Gate:** rigor level justified; threat model done or skipped with a reason; before-launch list with a status per line; minimization and retention written; budget with alerts; reporting channel decided, or the reason for not having one.
