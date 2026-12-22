# Quality and launch

## Decide with the user

- Which third parties are essential and which go (chat, maps, video, pixels): the cost is speed, the decision is business.
- Launch window, who responds if something fails, and who receives uptime and form alerts.
- Whether it replaces a page or changes DNS.

## Performance

Good at the 75th percentile of real visits, mobile and desktop separately: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**, all three.

- Field data judges; lab data diagnoses and compares. A new page has no field data: say so and use lab on a slow mobile profile. Load traces do not measure INP: reproduce the interaction.
- Measure a production build, never the development server, with the form, analytics, banner and third parties in place. Use `web-performance` for the method if installed; otherwise take the median of 3-5 runs under the same conditions. Record date, tool and profile.
- What fails most on these pages: the hero image with `loading="lazy"`, injected by JS or missing `fetchpriority="high"`; the consent banner pushing content instead of overlaying it; synchronous third-party scripts; and slow responses to the menu, the banner, the form and the CTA while the page loads.
- Inventory third parties with owner, purpose and cost. One provider per function. Test what happens when one is down: it can block rendering for many seconds.
- Agree a budget and enforce it on each deploy. When it is exceeded, look at what is in the bundle before cutting anything.
- Hashed assets get a long cache life; HTML revalidates, or a deploy arrives late.

## Accessibility

Target WCAG 2.2 AA. Automated tools find only part of the failures, and miss most of the 2.2 ones, so also go through the main flow by hand: keyboard only, a screen reader, 200% zoom and 320 px. Look at focus hidden behind the sticky header, banner or chat; touch targets of at least 24×24 px or enough spacing; announced form errors; contrast; `prefers-reduced-motion`.

## Before publishing

- Final copy with no `[NEED`, lorem, "TBD" or test prices; real contact details; no broken links; legal pages linked.
- The capture, consent and indexing checks of the earlier phases repeated on the deployed build.
- **Staging is `noindex` or behind a password, and production is not.** Canonical, sitemap and `robots.txt` point to production.
- The legal drafts have been through legal review.
- If it replaces a page: 301 map tested with a sample of old URLs.
- No secrets in client JS or the repo, and no dependency with a known serious vulnerability.
- Real phone, Safari and the in-app browsers of the networks that will send traffic; sharing preview; useful 404.
- HTTPS on every hostname. Headers: `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`; HSTS only once everything is HTTPS and with a moderate `max-age`, because browsers remember it; CSP last and first in report-only, because a strict one silently breaks analytics, fonts and forms. With Nginx, `always` sends them on errors too.
- **Rollback rehearsed once** on the platform: an untested rollback is an assumption.
- If DNS changes: lower the TTL a day earlier and note the current records, **mail included** (SPF, DKIM, DMARC). Losing them sends the company's email to spam.
- Uptime alerts ready for the page and for the form endpoint, and field measurement configured (RUM, or Search Console with CrUX).

## At launch and after

1. Deploy redirects together with the page. Check status, title, canonical, a single host and slash variant and **no `noindex` in production**, and that the crawlers you allow pass the WAF.
2. Submit a real form: it reaches every destination and the conversion appears once.
3. Repeat quickly the speed, keyboard and consent checks: CDN, cache and real scripts change results.
4. Submit the sitemap to Search Console and Bing; inspect the URL, request indexing once and set the generative AI control as decided; run the paste test if the page shows a price.
5. First two weeks: 404s and indexing daily, then weekly; the full flow again at 2-3 days and at one week; traffic and conversions per page against the previous period; platform conversions against the server record.
6. Monthly: field metrics, broken links, certificate and domain expiry, form errors, new scripts and consent. Quarterly: visible dates, figures and prices, the policy against real processing, the volatile legal sources, and a site-wide technical pass with `organic-growth` if installed.

## Iterate

An A/B test needs, per variant at 95% confidence and 80% power, roughly `16 × p × (1 − p) / d²` visitors, where `p` is the base conversion and `d` the absolute improvement to detect. At 3% base: about 52,000 for a 10% relative lift, 13,000 for 20% and 2,000 for 50%. It uses only the base variance, so it falls short for large lifts (about 2,500 for that 50%): use a calculator for the final figure. The sample scales with 1/d², so a 50% lift needs about 1/100 of the sample of a 5% one.

- **If the sample does not arrive in 4-6 weeks, do not test** (working rule): publish the change backed by user sessions or a short survey, and compare before and after with caution.
- If you test: one hypothesis with a primary and a guardrail metric, few variants, at least two full weeks, no stopping early and no changes midway. A non-significant result is inconclusive, not a tie.

## Checks

- **Blocking**: production without `noindex`; form delivered end to end in production; no tracking before consent where it is required or not yet confirmed; form usable by keyboard; very poor mobile performance.
- **High**: metrics within threshold; LCP image early and not lazy; no shift from banner or media; third parties off the critical path; focus visible; errors announced; conversion once on confirmed success; redirects; HTTPS; rollback rehearsed and mail records noted.
- **Medium**: security headers, also on 404; compression and cache; budget enforced; touch targets, contrast and reflow; uptime alert tested.

## Gate

**To publish**: lab metrics within threshold and no regression against the baseline, manual accessibility without blockers, the *Before publishing* list complete with evidence, rollback rehearsed, alerts and field measurement configured. **To call it launched**: production checks passed, field measurement receiving data or its traffic limitation stated, and a named owner for the first two weeks. Field results stay pending until real visits arrive.
