# Legal and consent

Decides which documents and consent mechanics the site needs and implements them. Everything written here is a draft for a lawyer, never legal advice, and says so.

## Volatile data

Amounts, thresholds, deadlines and effective dates are not copied from here as fact: open the official source, state the date you checked, and if you cannot open it, say so and do not assert it. The notes below are a starting point, not a substitute for that check.

## Ask first

The rule that matters is usually that of the place where the **users** live, not the owner's. If `docs/decisions/` holds a data map (personal data, store, retention, region), read it first; it narrows these questions but does not replace them.

1. Where are the target users?
2. Who is the controller: person or company, country, registration details?
3. Does the site sell or only capture contacts?
4. Which cookies, tags, embeds and remote fonts load?
5. Will there be commercial email or SMS?
6. Are minors' or sensitive data involved?
7. Which processors are used, and do data leave the region?

## Which documents

| Piece | When |
|---|---|
| Privacy policy, plus a short notice next to the form | Any personal data collected |
| Owner details (legal notice, imprint) | Economic activity; content depends on the country |
| Cookie policy and banner | Storage that is not strictly necessary: required in the EU; elsewhere, by default until the local rule is confirmed |
| Separate marketing consent and unsubscribe | Any commercial email or SMS |
| Terms of sale and withdrawal | Only if the site sells (that pure lead capture stays out is an interpretation: confirm) |
| Accessibility statement or duties | E-commerce to consumers in the EU, with exemptions (that pure lead capture stays out is an interpretation: confirm) |
| Anything else the local rule adds | For example, the notice at collection and opt-out link of some US states |

Whatever the market: testimonials and results real, with material connections disclosed; rights exercisable through a visible channel; unsubscribe in every commercial email or SMS; a processor contract with hosting, email, CRM, analytics and form providers, with the transfer mechanism checked; and a basic record of processing plus a procedure for rights requests and breaches, whose formal duty depends on size and country.

## Consent mechanics

- **Inventory first.** List the cookies, storage and third-party requests that really happen (Network and Application tabs). The policy describes that, not what is expected.
- **Real prior blocking.** Non-essential scripts neither load nor run before consent. Hiding the banner, or loading and asking afterwards, does not comply.
- **Reject is as easy as accept**: same level, same effort, nothing preselected, choices per purpose on a second level. Scrolling is not consent, and there is no cookie wall without an alternative. Withdrawing takes one click from the footer. Using this everywhere avoids redoing it per market.
- The banner works by keyboard and does not cover the CTA or push the content.
- **Keep proof**: date and time, exact text, policy version, origin and decision per purpose. Ask again when purposes change.
- "I accept the policy" only proves the person was informed. Consent, when it is the legal basis, is requested separately, per purpose and unchecked.
- With cookieless analytics and no third parties, a simple banner or none may be enough. A certified CMP does not remove the need to check what the scripts load.
- Remote fonts, CDNs, video and maps send the visitor's IP to third parties: self-host fonts and use click-to-load embeds.
- **Minors**: do not target them or collect their data without valid consent; the minimum age depends on the country.
- Honour Global Privacy Control where the law requires it.
- Unknown owner details, registrations and deadlines stay as `[NEED: …]`; never invent them.

## Notes by market

**EU and Spain** (developed here; checked on 2026-10-12)
- Legal notice under LSSI art. 10, also for sole traders; cookies under art. 22.2; commercial email under art. 21, normally with prior express consent. The AEPD announced a review of its cookie guide: check the current version.
- Audience measurement can be exempt from consent only under strict conditions (AEPD and CNIL guides). No authority certifies tools and it depends on the configuration; the CNIL publishes one for Matomo. Even when exempt, disclose it.
- The EU online dispute resolution platform was abolished (Regulation (EU) 2024/3228): do not link it. Complaint forms depend on each Spanish region.
- Transfers to the US: check the provider's Data Privacy Framework certification or standard clauses, and the framework's current status.
- Accessibility duties for consumer e-commerce: Ley 11/2023, with a microenterprise exemption for services. That pure lead capture falls outside it is an interpretation: confirm.

**Any other market**
- Identify the rules in force in the official source of that country, and of the state or region where it legislates, on the same day: privacy and cookies, commercial email and SMS, consumer sales, owner details, accessibility. State the date and the link.
- Until that is confirmed, if non-essential tags load, the default is the banner and real prior blocking described above. Relax it only with the source in hand.

## Official sources

- Spain: [cookie guide](https://www.aepd.es/guias/guia-cookies.pdf), [analytics](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf) and [model notice](https://www.aepd.es/guias/guia-modelo-clausula-informativa.pdf) (AEPD); [LSSI](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758), [LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673), [TRLGDCU](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555), [Ley 11/2023](https://www.boe.es/eli/es/l/2023/05/08/11/con)
- EU: [GDPR](https://www.boe.es/doue/2016/119/L00001-00088.pdf); France: [CNIL audience measurement](https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience)

## Checks

- **Blocking**: with the banner untouched, no non-essential cookie, storage or tracking request where consent is required or not yet confirmed; a full privacy policy linked from the footer and the form.
- **High**: rejecting takes the same clicks as accepting; accept, reject and withdraw change what loads and persist; the policy matches the inventory; short notice next to the form; marketing box separate and unchecked; owner details complete; working unsubscribe; terms and withdrawal if the site sells.
- **Medium**: consent record with date, text and version (submit with and without the box); embeds controlled before interaction; processor contracts; every volatile fact with its source and date.

## Gate

Questions answered, documents decided and drafted with the review warning, banner tested against the inventory, consent recorded, and every volatile fact used verified on the delivery day. List as **unconfirmed** whatever you could not check at an official source, including the interpretations marked above. Legal review of the drafts is pending until phase 6: they do not go live without it.
