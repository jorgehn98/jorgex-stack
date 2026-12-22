# Search and agents

Prepares one page, and the site files at first launch, to be indexed, read and quoted. Measuring whether assistants name the brand, and auditing the whole site, belong to `organic-growth` if installed.

## Decide with the user

- **Indexing.** Pages duplicated per ad segment get `noindex` or a canonical to the main page.
- **AI training crawlers**: allow or block. It is the publisher's decision and separate from being cited.
- **Google's AI features**: stay in or out of AI Overviews and AI Mode. It is set site-wide in Search Console, not in `robots.txt`.
- **`llms.txt` and `/pricing.md`**: optional, only if someone will keep them current; a stale price file is worse than none.

## Page

- Headline, price, CTA and FAQ are in the served HTML: most agents do not run JS. A fact that exists only in JSON-LD or a hydration payload is invisible to most of them, so repeat it as visible text.
- Real status codes: an app that answers 200 for every path makes dead URLs look live.
- Title, H1, description and slug agree with each other and with the intent chosen in phase 2. Look at the current results before writing the title.
- Self-referencing canonical and one host, protocol and slash variant. Link to a new page from at least three relevant pages of the site.
- Multilanguage: reciprocal `hreflang`, a canonical per language (never across languages), and no redirects by IP or `Accept-Language`.
- Every key claim stands on its own, because models extract passages. Define the product in its first sentence with the words of its category; give figures a source and date; never change the date without changing the content.
- After launch, request indexing once. If it is still missing after a few weeks, diagnose instead of resubmitting.

## Structured data

Mark up only what is real and visible, reviews and ratings above all. Before adding a type, check [Google's gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery): valid in schema.org does not mean eligible for a rich result. Google stopped showing FAQ rich results in May 2026 ([changelog](https://developers.google.com/search/updates), checked 2026-12-22); what matters is the visible FAQ, and `FAQPage` markup is optional and promises nothing. `curl` does not show JSON-LD injected by JS: check the rendered DOM too.

## AI search: what to claim

Google asks for no special markup, AI text files, chunking or rewriting for AI Overviews and AI Mode, and Search ignores `llms.txt`; other agents may use it ([guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), checked 2026-12-22). Appearing there requires a page that is indexed and eligible for a snippet, so `nosnippet` keeps it out, and a site not excluded by the **Search generative AI control** in Search Console. Do not promise rankings or visibility percentages from AEO/GEO tools, and do not create a page per query variant: doing it to manipulate results breaches Google's scaled-content policy.

If `llms.txt` exists, link it from a visible page or a `<link>` in the head; agents mostly arrive through links, not guessed paths.

## Crawler policy (site-level)

- Start from `User-agent: *` with `Allow: /`. An allowlist of named agents silently excludes everyone nobody listed.
- Add a named group only for a deliberate exception. A named group **replaces** the `*` rules for that bot, so re-read the existing group before touching it.
- Search and citation: `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `meta-webindexer`. Blocking these does cost citations.
- Training: `GPTBot`, `ClaudeBot`, `meta-externalagent`. Blocking these is not blocking citations.
- `Google-Extended` covers Gemini training **and** grounding outside Search, so blocking it can cost links in the Gemini app. It does not affect Google Search, AI Overviews or AI Mode ([controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), checked 2026-12-22).
- Fetches on user request (`ChatGPT-User`, `Claude-User`, `Perplexity-User`) may ignore `robots.txt`.
- Keep `facebookexternalhit`: it builds the preview when someone shares the URL.
- **The WAF or CDN is a separate gate.** It can block a crawler that `robots.txt` allows, often by default and without anyone having decided it. Apply the same policy there, and throttle with 429 and `Retry-After`, not a challenge page.
- Names change: verify them in each provider's documentation before writing and record the date.

## Checks

On staging the deliberate `noindex` or password is expected: check that it comes from the environment and will not ship.

- **Blocking**: 200 and no `noindex` in the production configuration (unless deliberate), not blocked by `robots.txt`; correct canonical; key content in the served HTML.
- **High**: title, H1 and description aligned; sitemap lists only canonical indexable URLs and `robots.txt` references it; crawler policy deliberate.
- **Medium**: schema valid and matching the visible page; missing paths return 404; three internal links; crawler names dated; sharing preview.

**Pending until phase 6**, not part of this gate:

- Core Web Vitals (field p75 LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1).
- On the public URL: a single host, protocol and slash variant; allowed crawlers get 200 without a challenge (`curl -A` with each user agent, plus a look at the WAF rule, since real bots are also checked by IP); Search Console inspection and its generative AI control matching the decision; Bing Webmaster Tools.
- The **paste test**: give the public URL to an assistant that browses and ask what plans and prices it has; if it fails, agents cannot read the price.
