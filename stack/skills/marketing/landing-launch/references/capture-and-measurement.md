# Capture and measurement

## Decide with the user

- One capture channel per goal; a second one stays subordinate.
- Fields: only those the follow-up really uses. Signup and waitlist ask for the email and defer the rest.
- Who receives the lead, where it is stored and what reply time can be promised truthfully.
- Whether there will be marketing follow-up: it needs separate consent.
- Whether there will be paid ads: it decides the analytics tool.
- Popup: not by default. If there is one, trigger it by click, scroll or exit, remember the dismissal, and never let it overlap the cookie banner or cover a mobile screen.

## Form submission

1. **Validate on the server.** A direct POST skips the browser. Limit lengths, reject unexpected fields, restrict CORS and never expose the recipients.
2. **Save before notifying.** Persist the valid request, then send email, alert and CRM with retries. A failed provider or enrichment never loses or rejects a lead.
3. **Idempotency.** A stable submission ID, so a double click, a retry or a repeated webhook creates one record and one alert.
4. **Layered antispam**, all of it checked on the server: honeypot, minimum time, rate limit, and Turnstile or similar verified with `siteverify` before saving, because a bot that POSTs directly never meets the widget. Browser autofill can fill the honeypot and block real people: non-obvious name, `autocomplete="off"`, out of the tab order, and test it with autofill on. Check that the widget's accessible alternative works.
5. **Quarantine suspicious submissions**, never discard them: filters have false positives and those are leads.
6. **Email from your own domain** through a transactional provider, with SPF, DKIM and DMARC aligned; check Google's current sender guidelines. The confirmation says what happens next and when.
7. **Errors keep what was typed**, focus the first failing field, are announced to screen readers and offer another way to make contact.
8. **Success** is a thank-you page with its own URL or an event after server confirmation.
9. Marketing consent is a separate, optional, unchecked box. Store date, exact text and policy version; double opt-in is a way to prove consent, not a GDPR requirement as such.

With a CRM or sales team, write the routing rules before implementing: existing customer, fits with an owner, fits without one, missing data, disqualified with evidence. A personal email is not a disqualifier. Slow work finishes in the background without stealing an assigned lead or duplicating a booking.

## Measurement

If a data point changes no decision, do not measure it.

**Tool.** Default, as a hypothesis: no paid ads and a simple goal, cookieless analytics; Google Ads in the EEA, GA4 with Consent Mode v2 and a certified CMP. Not both just in case.

**"Cookieless" is not "consent-free".** Those claims come from vendors. Verify them in the guide of the country's authority, and name the tool in the privacy policy even when it is exempt.

**Consent Mode** passes the answer on; it does not collect consent. Defaults are denied and set **before** any Google tag loads. Advanced mode sends pings without consent and its legal basis is disputed: decide it with legal advice. Check Google's documentation for the current requirements.

**Event plan.** Few events, documented with name, trigger and properties: primary CTA click with its location, `form_started`, confirmed success, and clicks to phone, WhatsApp or email as approximate conversions. Use the vendor's recommended names where they exist (`generate_lead`, `purchase`) and one convention for the rest: snake_case, object_action.

- **The conversion is confirmed success, never the button click**: clicks that fail validation inflate the figure and misdirect campaigns.
- **The source travels with the lead**: capture UTMs, click IDs, referrer and landing page on the first visit and send them as hidden fields. Storing them on the device is subject to consent where the law requires it. No UTMs on internal links.
- An optional "How did you hear about us?" catches what tracking does not see.
- **The server's record of leads or sales is the source of truth.** Blockers hide visits, and ad platforms each claim the same conversion: do not add them up.
- No personal data in event properties or URLs, and never record what was typed. Set the tool's retention.
- Watch for duplicate events from client-side navigation, re-renders or two containers, and for a reloaded thank-you page.
- In GA4, custom parameters need a custom dimension before they show in reports. Exclude internal and staging traffic.

## Checks

- **Blocking**: a real submission reaches the record, the alert and the user's inbox; invalid direct POSTs are rejected; no secret in client JS or the repo.
- **High**: rejected tests for a filled honeypot, an invalid token and a missing token; lead saved when the email or CRM provider fails; double submission gives one record; SPF, DKIM and DMARC pass in the received headers (test Gmail and another provider); one event per confirmed success and none on a rejected one; test UTM present in the lead; no personal data in payloads or URLs; marketing box separate and unchecked.
- **Medium**: honeypot with autofill; rate limit and quarantine; keyboard and real phone; documented event plan; one tool.

**Pending for legal**, not part of this gate: the notice text, the consent record's wording and the test with the banner untouched, because the banner does not exist yet. Hand over the tool chosen, the fields, the processors and every script that writes or reads storage.
