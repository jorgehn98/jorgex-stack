# Audit

Input: repository, configuration, hosting and plan, and the existing record. Walk the areas in scope, checking what was built against the brief and against [decisions.md](decisions.md), gates included. A skip or a "do not decide yet" in the record is deliberate, not an oversight.

- **Without evidence there is no finding.** Each check carries what you saw, with which tool and where, and a verdict: **Pass**, **Improvable**, **Missing** or **N/A** (say why).
- Evidence that needs another user's session, live endpoints or provider consoles needs the user's permission first, and a non-production environment is preferred.

## Severity

**Blocking**

- Secrets, `.env` or database credentials in the repository, its history or the image; an AI key in the client bundle.
- Access control only in the interface, or not per object and organization. Evidence: call the endpoint without a session and with a second user's.
- Database exposed to the internet or without TLS.
- A shared cache serving personalized responses.
- Customer or critical data without a copy outside the failure domain, or whose backups were never restored.
- Non-production environments pointing at production personal data.
- Access or money granted from the browser redirect, or from webhooks that do not verify the signature, deduplicate or act idempotently; card data stored or passing through the own server.
- A language, framework or engine version without security fixes.
- A plan whose terms forbid the commercial use it is put to, when the provider can disable the project.
- Public content with an SEO goal that is invisible without JavaScript; a platform that cannot cover a hard requirement.

**High**

- Built system, scale or cost that does not match the brief; sensitive data not recorded; no maintainer.
- Microservices without independent deployment, team need and operational maturity, or signs of a distributed monolith; a mobile app no hard requirement justifies.
- Support ending before the project's expected life without a migration plan; a key dependency unmaintained or with unfixed advisories.
- Other data without an external copy or a tested restore; destructive migrations without a prior backup; a free plan holding data that cannot be lost.
- No data map or retention; sensitive data copied to cache, search, analytics or logs.
- User key that is the email or a provider's `sub`; hashes without algorithm and parameters; tokens in web storage; a JWT session that is neither short-lived nor revocable.
- Other webhooks that do not verify, deduplicate or tolerate retries; a WebSocket that does not authenticate or check `Origin`; email without SPF, DKIM and DMARC.
- Pay-per-use services, AI included, without a spend limit; critical services without a tested exit.
- Deploys outside the pipeline, broad CI tokens, no tested rollback, no MFA on infrastructure accounts.
- Domain owned by a third party or without auto-renewal; no external probe or certificate alert; a VPS without a named operator.
- No HTTPS or HSTS in production; no threat model in an app with accounts or an API; before-launch list without evidence.
- Accepted records rewritten or without status.

**Medium**: "modular" without a tool in CI; a CMS without a named editor or draft preview; unjustified extra languages, stores, services, accounts, novelty, Kubernetes or infrastructure as code; schema changed by hand in production; compute and database in different regions without a reason; no cost alert; alerts nobody reads; licenses not read; pending major migrations; only one person or one maintainer knows the stack; password rules that ignore current NIST guidance; missing lockfile, start README or CI; non-trivial decisions, skipped areas or volatile facts without a record, reason or date; an expired `security.txt`.

**Low**: rigor far above the need, version or obsolete headers, index out of date, filler records, unknowns without an owner.

## Report

1. The verdict table per area.
2. The ten changes with the highest impact: first the blocking ones, then what lowers risk or cost the most, then the rest. For each: what, why it matters, effort (low, medium, high) and area.
