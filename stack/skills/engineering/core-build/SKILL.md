---
name: core-build
description: Build or rebuild one domain of an app (billing, bookings, contracts, auth...) as a core that owns its rules and data, which the rest of the app reaches only through narrow channels, or harden the boundaries between existing cores. Use when the user wants a section redone from scratch or properly restructured instead of patched, wants the app organized as cores that interconnect, is about to build a domain that several sections will use, or has cores whose boundaries are eroding and need guarding.
compatibility: Model-invoked. Relies on the `to-spec`, `orchestrator` and `second-opinion` skills; browser QA needs an available, authorized browser.
---

# Core build

A **core** is one domain with its own invariants and its own data: it is the only place where its rules are written and its truth is stored. Other sections reach it only through **channels**: commands that change it and read models that answer what they need to show. The opposite, a domain built piecemeal wherever it was needed, ends with the same rule copied in several places that drift apart (several totals calculations, several ways to say "paid"); a core exists so each rule lives once.

The method has a common trunk and three branches. **Rebuild** is for a domain that already exists; **new** is for one that does not; **harden** is for an app already organized in cores whose boundaries are eroding. Read the branch reference as soon as you know which one applies.

## What is a core and what is not

- A core has rules that must hold everywhere (what may be issued, when a slot is free, what a client may see) and data whose truth matters across sections. Billing, bookings, galleries, contracts and CRM usually qualify.
- Settings pages, marketing pages, a single form or a thin view over another core are not cores. They are **cross-cutting** (they use cores through channels and own only their own data), **platform** (utilities several cores share, such as a natural-sort rule or a search-escaping helper, kept out of any one core so using them creates no dependency on it) or **composition** (the routing layer that assembles screens). Turning everything into a core multiplies channels and brings back the complexity this removes.
- Every folder, module, server function, stored object and migration file has exactly one owner. Something new without one is a design decision (new core, existing core, cross-cutting, platform or composition), not a detail for review.
- Dependencies between cores point one way, by levels, and that order is written down. When two cores need a link, the upper one stores the lower one's id; the lower one never stores or reads the upper one's state. No core reads or writes another core's tables or internals.

## Steps

### 1. Choose the branch and frame the work

Decide whether the domain exists. If it does, decide **patch or rebuild before auditing anything**: the decision changes what the audit looks for. An audit framed as a list of fixes has to be redone once a rebuild is chosen. The criteria are in [references/rebuild.md](references/rebuild.md#patch-or-rebuild). For a new domain, read [references/new.md](references/new.md). When the cores already exist and the problem is erosion across their boundaries rather than one domain, read [references/harden.md](references/harden.md); that branch starts with its own audit instead of the patch-or-rebuild decision.

Done when the branch is chosen and, for an existing domain, the user has agreed to patch or rebuild with the reasons.

### 2. Establish the external truth

Write what the domain must do from sources that do not depend on the current code: law and official regulations, provider documentation, contracts and the owner's product decisions. Write requirements as MUST, MUST NOT or MAY, each with its source. Verify volatile or legal facts in official sources and mark anything unverified as an open question, never as fact. Existing code and old documentation are input material, not truth.

Ask the owner only for product decisions. For each one, present the options, a recommendation and the cost of each, and record the decision with its reason. Prefer the simplest behaviour for the real users. A rare case goes in only when it costs close to nothing.

Record decisions from the first day in the project's versioned documentation, one log per core, numbered with the core's prefix (`BIL-D12`, not `D12`): work folders are deleted when the work ends and plain numbers repeat across cores, which leaves the code's citations dead or ambiguous.

Done when every requirement has a source or is an open decision, and every product decision is in the versioned log with its reason.

### 3. Map the consumers

List every section and surface that will write to or read from the core (screens, public API, integrations, AI-agent tools, exports) and what each one needs: which commands it calls and which figures or states it shows. In a rebuild this comes out of the inventory. In a new domain, it comes from the sections that will use the core. The channels are designed from this list. A core designed without its consumers gets its internal rules right and its interface wrong.

Done when every consumer is listed with the operations and data it needs.

### 4. Design the ideal core

Design it as if starting from zero, constrained only by the truth (step 2) and the consumers (step 3). Before settling, get one independent design from `second-opinion`, or two when there is a real fork such as where the logic lives, a data model change or rebuilding in place versus in parallel. Give it a neutral brief: problem, truth, consumers and constraints, without your own preference. Weigh what comes back; do not adopt it automatically.

The design document (`work/{name}/architecture/core.md`) holds:

- **Invariants**: each rule with its single home (for example one calculation, one validation and one commit or seal path that every operation goes through), and what the interface may never compute on its own. Visibility holds on every read path: restricted records and other users' or tenants' records are also excluded from cursor keys, totals, counts, aggregates and error messages (a cursor computed over hidden records lets a caller infer them by comparing pages). Every id a caller sends is checked again against what it may see, and an id it may not see gets the same answer as a missing one.
- **Entities**: the core's own records, including the ones that used to live as loose fields elsewhere. For example, a payment becomes an entity with history instead of a `paid` flag on a document.
- **Channels**: commands (writes, validated server-side, idempotent where retried) and the read models consumers use. When consumers list records, the read model offers search and filters, list and detail in the core, with deterministic order, a cursor and a total; no consumer filters on the client what the core can filter, because that gives the API and agents nothing to reuse and stops showing every record once data grows. Screens, API, integrations and agent tools use the same channels. Name the consumer for each channel; a channel without a consumer is removed. Add events only when a consumer really needs asynchronous notice.
- **Dependency direction**: the core's level, and how each need across levels is met without depending upward:
  - upper-core content on a lower core's screen comes through a slot the upper core publishes and the composition layer fills;
  - an upper core reacts to a lower core's changes with a trigger or handler on its own side; a cross-cutting area may too, if it writes only its own data and never changes or vetoes the core's record;
  - a filter on a lower core's list that needs upper-core data is exposed by the upper core or composed by the presentation layer, never read by the lower core;
  - a stored field holding keys of two owners (preferences with the account's language and billing's currency) names each key's owner, and writes go through it;
  - operations that cross every core (deletability, merging records, anonymizing, exporting a person's data, retention) are directed by one core, which calls a same-named function each affected core publishes; a new core holding such data publishes its own.
- **Owned items**: folders, modules, server functions and the name patterns of its stored objects and migration files, for the owner map (step 6).
- **Definitive names**, with no version suffixes and no names kept only because the old system used them.
- **Reuse**: what already exists and is correct, and is ported instead of rewritten.
- **Discarded options** with the reason, including delegating the domain to a third party.

Done when every requirement maps to an invariant, entity or channel; every channel names its consumer; every owned item is declared; and the discarded options carry reasons.

### 5. Plan by stages

Use `to-spec` for the PRD and the plan. Order the stages so that each rule is written once:

1. Core foundation: data model, the core's entry in the owner map (before any consumer exists to break it) and, in a rebuild, the inventory and the repeatable data migration.
2. Core logic: the single calculation, validation and commit path, with the commands and the read model.
3. Domain rules on top of that path, each in one place.
4. Satellite entities (payments, modes, attachments...) that depend on the core logic.
5. Consumers switched to the channels, one section at a time.
6. Outputs: exports, reports, sending, public texts.
7. In a rebuild, cutover and deletion against the inventory.

Specify tasks only for the first stage; later stages stay as roadmap rows that get designed when they start. Keep the plan to stages, success criteria and status. A finding that belongs to a later stage goes to that stage's carry-over list (`work/{name}/carry/NN.md`), not into the plan. The stage design consumes the list and empties it.

Done when the plan has every stage with its criteria, the first stage is specified, and every requirement and consumer maps to a stage.

### 6. Execute stage by stage

Run each stage with `orchestrator`, adding these rules:

- **Design the stage when it starts** (`work/{name}/architecture/stage-NN.md`), reading the plan, the core design and the stage's carry-over list. Then specify its tasks.
- **One session per stage.** At the end of a stage, update the plan and the carry-over lists, and hand the user a restart prompt and goal for the next stage: the files to read first and the stage to design. Stop at the end of the stage unless the user has asked to chain stages. This keeps the coordinator's context small instead of compacting mid-stage.
- **Guardians from the first stage.** One system guards every core: an owner map, a few generic tests that read it, and one ratchet of known exceptions. Hand-written tests per core do not count: they drift apart, and a rename leaves a rule matching nothing while CI stays green. Read [references/guardians.md](references/guardians.md) when the project has no such system yet or you change what it checks. Apart from the initial freeze of existing debt, an exception enters the ratchet only through a recorded decision, never to make a change pass; the change uses the owner's channel instead. Otherwise the ratchet only shrinks.
- **Fix the class, not the case.** A crossing fix also adds or tightens the guardian for its whole class; crossings fixed one at a time stay open as a class.
- **Replacing a path deletes it.** When a new channel replaces a path, the same change or the next moves every caller and deletes the old path: functions, services, tests and dead code (in a parallel-core rebuild, at the cutover). A live old path gets new callers and keeps a second copy of the rule. A public contract (a versioned API) is marked deprecated instead and removed in a major version.
- **Every surface follows the channel.** With a public API, integrations or agent tools besides the screens, a change to a channel or to a core's behaviour updates every surface in the same change, or says why one does not need it.
- **Review depth follows risk.** Use two independent reviews where a mistake is irreversible or touches money, legal records, personal data, permissions, data migration, security or concurrency. Use one review for the rest. A redefined function, query or schema object is compared with the version in force, not with an older baseline that may have been replaced.
- **Browser QA at the end of every stage with visible behaviour**, in addition to tests. Walk the stage's flows in the environment the project provides, record them in `work/{name}/qa/stage-NN.md` with what was found, and close no stage with a high-severity bug open. Identify every error seen in the walk (URL, method, cause) before closing: an unexplained error may be this stage's regression. Walk every new or changed screen in each theme the app supports (light and dark) and in at least one language other than the working one, and compare its structure with a sibling page of the design system. A screen that needs a structure of its own is shown to the owner with options before it is built. The final stage repeats the walk end to end with the real-case scenarios defined in step 2.
- **State the delegation in the plan, in one place.** Name the model or level for implementing, reviewing and second opinions, so the user does not have to ask. Keep it in a single file; copies in several prompts drift apart.
- **Keep the coordinator light.** Stage leads write routine progress (merged, checks green) to `work/{name}/<core>/status.md`; messages to the coordinator are for blockers, decisions and merge requests. The coordinator also hands off to a fresh session at milestones, with a restart prompt like the leads'. It does not leave a blocking question to the user open while leads are active: it asks in plain text and keeps answering them.
- **Readable state.** The top of `work/{name}/README.md` holds "Status and owner decisions pending", updated at each milestone, so "how is it going?" is answered by reading it.
- **Parallelism follows CI capacity.** Count how many PRs the CI can run at once and keep the PRs waiting on it (ready for review) within that; agents working on drafts cost little. More leads than the CI can serve turn into queues and timeouts. Changes touching the same shared or generated artifacts (owner map, ratchet, cores documentation, generated schemas, types or API docs) conflict without a textual conflict: two changes green alone can turn the main line red or bounce in the merge queue. The repository's own rule for these artifacts resolves them (a regenerator, or the merging session regenerating them at its turn); if it has none, propose one to the user as an issue in the project, and meanwhile each change resolves them when it integrates the main line at its merge turn. Do not serialize delivery with a queue of your own.
- **Effectful actions are authorized where they run.** Merging, cancelling runs or writing to production need the owner's order in the chat of the session that executes them; an order relayed from another session or written in a prompt file is not enough. Plan who holds that order (for example one dedicated merging session) instead of relaying it.

Done for each stage when its criteria are met, the guardians pass, its QA is recorded if it has visible behaviour, in a rebuild its parity check against production is recorded (see [references/rebuild.md](references/rebuild.md#while-building)), its carry-over list is empty or moved forward, and the restart prompt for the next stage has been given.

## Finish

In the harden branch, its own done criterion in [references/harden.md](references/harden.md) replaces this section. Otherwise, the work is done when every success criterion is met, the core is the only home of its rules, its owned items are in the owner map with the guardians passing and no `retire` entry left for it, and its decisions are in the versioned log. In a rebuild, every inventory item is also replaced or deleted, with zero remaining references (see [references/rebuild.md](references/rebuild.md#cutover-and-deletion)). Close with what changed, the consumers connected, what remains for later stages or other cores, and the verification actually run.
