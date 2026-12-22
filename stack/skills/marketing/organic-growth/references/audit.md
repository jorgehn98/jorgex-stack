# Inventory and diagnosis

Read-only: do not fix, translate or publish anything in this step.

## Inventory

Read the generated HTML as well as the source: a page can be right in the repository and broken in the output (metadata overwritten by a layout, schema injected twice, routes generated from data).

- **Families.** For each one: how it is stored, its locales, how alternates are paired, what validates an entry and which script regenerates derived files. Run that generator and inspect its diff in a scratch copy; drift from the committed files is a finding.
- **Coverage matrix.** Count pages per family and locale in a table. A zero is a question, not yet a priority.
- **Reach.** Inbound links from outside the family, the hub, the sitemap, `llms.txt`. A page nobody links to gets no traffic, whatever its quality.
- **Crawlers.** Blocking search crawlers (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `meta-webindexer`) while asking to be cited is a contradiction; blocking training crawlers (`GPTBot`, `ClaudeBot`) is a separate opt-out. A WAF or CDN can block what `robots.txt` allows, so check both.
- **The entity off the site.** LinkedIn, Google Business Profile, directories, review and partner pages state the same segment, category and proposition as the About page. Empty fields read as unknown and old claims get quoted as current. After a repositioning, change the profiles first and the site second. If assistants repeat a "con" from an aggregator, publish the real number or process on the page that owns it. If the con is false, ask the publisher for a correction with evidence; if it is true, ask them to add another that is also true, never to remove it.

### Fact families

Assistants split one question into several searches whose wording does not repeat, so plan by stable facts: what it is and for whom, price and what it includes, integrations, process and timing, limits, data location, cancellation. Each family has **one owning page**, however many questions point to it. Mark the missing ones; two pages claiming the same fact is a defect. A page per derived query is a doorway page.

## Diagnosis

Ordered by how often it is the real problem:

1. **The answer is buried.** The first paragraph does not answer the title. Cheapest fix.
2. **The claim cannot be checked.** Every price, limit, comparison and date needs a source and its condition: "exports on the paid plan", not "exports".
3. **Near-duplicate.** Compare paragraph by paragraph with its two nearest siblings. If only the name changes, it needs a real differentiator.
4. **Nobody can reach it.**
5. **Title and body disagree**: a comparison that never compares.
6. **Schema and content disagree**: questions not on the page, a price that no longer matches, blocks duplicated by layout and page.
7. **The translation is a calque**, or breaks mechanically: frontmatter keys changed, apostrophes that break the parser, interface labels that are not the locale's real strings, links without the locale prefix.
8. **The facts are stale.** Compare with the live pricing page and flag anything older than the last price change.
9. **The data cannot represent reality.** The page comes from a record whose shape cannot express something true: a competitor with modular plans, a price that depends on the billing cycle. Every sibling inherits the distortion and editing the prose leaves it in place. Say so: the fix belongs in the type or the data and is the user's decision. It is the finding most often missed, because it means looking past the page you were asked about.
10. **Striking distance** (requires Search Console). Pages at positions 8-20 with real impressions: compare 28 days of query and page pairs with the previous period, read the three results above for the concrete reason they win, make the smallest change and wait 3-4 weeks. A page at 1-5 with a low CTR has a title or intent problem.

## Site-wide technical pass

Run it when the inventory shows a reach problem, after a migration, or when the user asks for a periodic check; nothing triggers it on its own. By itself it rarely explains flat traffic.

- Crawling, indexation, canonicals, redirects, parameter URLs, `hreflang`, HTTPS and mobile parity.
- Indexed versus expected pages, and the reason for each excluded group, **require Search Console**. Without it, served HTML and headers prove that a page is servable, not that it is indexed: report it as unverified.
- Core Web Vitals judge field data at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. If a low-traffic site has no field data, say so; do not substitute the lab score. To diagnose speed use `web-performance` if installed.

## Output

The coverage table, the drifted or unreachable artifacts, the fact families without an owner, and one line per defect grouped by page, with blocking technical defects first:

> `es/comparisons/rival.ts`: the FAQ quotes $50 while the live pricing page says $49. Evidence: pricing page, checked today. Fix: update the answer and the table row.
