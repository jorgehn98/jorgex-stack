# Citation check

The output is a **log of what happened**, never a visibility score: models change under the same name, answers vary between runs, and locale shifts them. A score that moves because the model was updated is worse than none.

## What to record

Appearing is not one outcome:

| Level | Meaning | Governed by |
|---|---|---|
| **Read** | Retrieved but not cited. Visible only in server logs or when the engine shows its searches; otherwise leave it unknown | Crawlability, structure |
| **Cited** | A page is a source of the answer | Facts, clarity, freshness |
| **Mentioned** | The brand is named | Entity recognition |
| **Recommended** | On the shortlist | Reviews, press, communities, mostly off the site |
| **Recommended against** | Named as one to avoid | Weak consensus, a real limitation, a stale claim |

Per run: date, exact prompt and set version, engine, model and version if shown, locale, level, tone (favorable, neutral, hedged, negative), competitors named, sources cited, and the **exact sentence** about the brand. Save it as JSONL or a table beside the prompt file, and do not summarize the quote away.

## Prompts

- 10-20 that a buyer would type, never written to smuggle in the brand: category, comparison and problem, in each locale served.
- Two **controls**: the brand name alone must name the brand, and an unrelated category must not. If a control moves, the engine or the set changed, not the site.
- **Version the set** and log every change. Compare periods only on the prompts both share.
- Include one or two **buying conversations** in a single session: an opening question, then shortlist, comparison, complaints and migration. Record the turn where the brand drops off; that is the gap.

## Running

Ask verbatim, in a fresh context and the target locale, **3-5 times per engine**, and report the rate with its sample ("cited in 3 of 5"). One run proves nothing. Read results by topic, not prompt by prompt, and never average engines: they disagree and the blend hides it. Using the user's logged-in accounts or paid APIs needs their permission.

## Interpreting

Separate the causes before writing anything:

- **Technical**: the page cannot be crawled or parsed.
- **Comprehension**: it is read and described vaguely or wrongly. Fix the page that owns the fact.
- **Trust**: it is understood and not chosen. That is external reputation; more content does not fix it.

The sources cited say where to act: owned (fix the page), editorial (earn coverage) or community (profiles, reviews and participation in your own name). Ignore absences that match no real buyer question.

## Wrong answers

Log each wrong claim: the sentence, engine, prompt and date; verdict (accurate but incomplete, ambiguous, stale, false, subjective, unverifiable); severity (critical for price, availability, compatibility and safety); likely source; and the page that should state the truth.

**Fix the source first**: the owning page, plainly and with a date, then the profiles. Ask third parties only to correct a false fact, with evidence, or to add another true one; never to remove fair criticism. Retest the same prompts after 4-8 weeks, and never promise that the answer will change.

Off limits: fabricated corrections, editing your own Wikipedia entry and seeded forum posts.

## LinkedIn and YouTube

Both are read as text, and which one an engine cites changes within months. Treat them as a portfolio around the owned site, measured with this same log.

- Publish on the owned site first, then adapt: LinkedIn sets its own canonical, so a full republish competes with the original.
- The first words of a post become its slug. Avoid Unicode bold and italic.
- LinkedIn can apply `noindex` per crawler, and the author does not see it: request the URL as `Googlebot`, `bingbot` and `OAI-SearchBot` and read the meta tag and `X-Robots-Tag`.
- On YouTube, correct the captions, title chapters as questions and say product and category names out loud; what appears only on a slide may never reach the transcript.

## Automation

Not until a second person needs the data or the history is long enough to show a trend. Then use the APIs the project already has keys for, one JSONL line per run, and no composite score.
