---
name: core-build
description: Build or rebuild one domain of an app (billing, bookings, auth...) as a core that owns its rules and data, or harden eroding boundaries between cores. Use when a section should be redone instead of patched, several sections will share a new domain, or cores cross each other's boundaries.
compatibility: Relies on the `to-spec`, `orchestrator` and `second-opinion` skills. Browser QA needs an available, authorized browser.
---

# Core build

A **core** is one domain with its own invariants and its own data: the only place where its rules are written and its truth is stored. Other sections reach it only through **channels**: commands that change it and read models that answer what they need to show.

One trunk and three branches: **rebuild** for a domain that already exists, **new** for one that does not, **harden** for an app already organized in cores whose boundaries are eroding.

## What is a core and what is not

- A core has rules that must hold everywhere (what may be issued, when a slot is free, what a client may see) and data whose truth matters across sections.
- Settings pages, marketing pages, a single form or a thin view over another core are not cores. They are **cross-cutting** (they use cores through channels and own only their own data), **platform** (utilities several cores share, kept out of any one core so using them creates no dependency on it) or **composition** (the routing layer that assembles screens). Turning everything into a core multiplies channels and brings back the complexity this removes.
- Every folder, module, server function, stored object and migration file has exactly one owner. Something new without one is a design decision (new core, existing core, cross-cutting, platform or composition), not a detail for review.
- Dependencies between cores point one way, by levels, and that order is written down. When two cores need a link, the upper one stores the lower one's id; the lower one never stores or reads the upper one's state. No core reads or writes another core's tables or internals.

## Steps

### 1. Choose the branch and frame the work

If the domain exists, decide **patch or rebuild before auditing anything**, with the criteria in [references/rebuild.md](references/rebuild.md#patch-or-rebuild): the decision changes what the audit looks for, and an audit framed as a list of fixes has to be redone once a rebuild is chosen. If it does not exist, follow "New branch" below. If the cores exist and the problem is erosion across their boundaries rather than one domain, read [references/harden.md](references/harden.md), which starts with its own audit.

Done when the branch is chosen and, for an existing domain, the user has agreed to patch or rebuild with the reasons.

### 2. Establish the external truth

Write what the domain must do from sources that do not depend on the current code: law and official regulations, provider documentation, contracts and the owner's product decisions. Requirements are MUST, MUST NOT or MAY, each with its source. Verify volatile or legal facts in official sources and mark anything unverified as an open question. Existing code and old documentation are input material, not truth.

Ask the owner only for product decisions, each with options, a recommendation and the cost. Prefer the simplest behaviour for the real users; a rare case goes in only when it costs close to nothing.

Record decisions from the first day in the project's versioned documentation, one log per core, numbered with the core's prefix (`BIL-D12`, not `D12`): work folders are deleted when the work ends and plain numbers repeat across cores, which leaves the code's citations dead or ambiguous.

Done when every requirement has a source or is an open decision, and every product decision is in the versioned log with its reason.

### 3. Map the consumers

List every section and surface that will write to or read from the core (screens, public API, integrations, AI-agent tools, exports), the commands each one calls and the figures or states it shows. In a rebuild this comes out of the inventory. A core designed without its consumers gets its internal rules right and its interface wrong.

Done when every consumer is listed with the operations and data it needs.

### 4. Design the ideal core

Design it as if starting from zero, constrained only by the truth (step 2) and the consumers (step 3). Before settling, get one independent design from `second-opinion`, or two when there is a real fork such as where the logic lives, a data model change or rebuilding in place versus in parallel. Give it a neutral brief, without your own preference, and weigh what comes back.

The design document (`work/{name}/architecture/core.md`) holds:

- **Invariants**: each rule with its single home (one calculation, one validation, one commit or seal path that every operation goes through), and what the interface may never compute on its own.
- **Visibility on every read path**: restricted records and other users' or tenants' records are also excluded from cursor keys, totals, counts, aggregates and error messages (a cursor computed over hidden records lets a caller infer them by comparing pages). Every id a caller sends is checked again against what it may see, and an id it may not see gets the same answer as a missing one.
- **Entities**: the core's own records, including the ones that used to live as loose fields elsewhere: a payment becomes an entity with history instead of a `paid` flag on a document.
- **Channels**: commands (validated server-side, idempotent where retried) and read models. Lists offer search, filters, deterministic order, a cursor and a total in the core; no consumer filters on the client what the core can filter, because that gives the API and agents nothing to reuse and stops showing every record once data grows. Screens, API, integrations and agent tools use the same channels. Each channel names its consumer; one without a consumer is removed, and one whose consumer is planned but not built is designed and left unbuilt until that stage. Add events only when a consumer really needs asynchronous notice.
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

Specify tasks only for the first stage; later stages stay as roadmap rows that get designed when they start. The plan holds stages, success criteria and status, and is the only board. A finding that belongs to a later stage goes to that stage's carry-over list (`work/{name}/carry/NN.md`), which holds findings, never status; the stage design consumes it and empties it.

Done when the plan has every stage with its criteria, the first stage is specified, and every requirement and consumer maps to a stage.

### 6. Execute stage by stage

Run each stage with `orchestrator`, which owns state, delegation, verification, merge order and merge turn. Add these rules:

- **Design the stage when it starts** (`work/{name}/architecture/stage-NN.md`), reading the plan, the core design and the stage's carry-over list. Then specify its tasks.
- **One session per stage.** At the end of a stage, update the plan and the carry-over lists, and give the user, in the chat, a restart prompt and goal for the next stage: the files to read first and the stage to design. Stop there unless the user has asked to chain stages. This keeps the coordinator's context small instead of compacting mid-stage.
- **Guardians from the first stage.** One system guards every core: an owner map, a few generic tests that read it, and one ratchet of known exceptions. Hand-written tests per core do not count: they drift apart, and a rename leaves a rule matching nothing while CI stays green. Read [references/guardians.md](references/guardians.md) when the project has no such system yet or you change what it checks. Apart from the initial freeze of existing debt, an exception enters the ratchet only through a recorded decision, never to make a change pass; the change uses the owner's channel instead. Otherwise the ratchet only shrinks.
- **Fix the class, not the case.** A crossing fix also adds or tightens the guardian for its whole class; crossings fixed one at a time stay open as a class.
- **Replacing a path deletes it.** When a new channel replaces a path, the same change or the next moves every caller and deletes the old path: functions, services, tests and dead code (in a parallel-core rebuild, at the cutover). A live old path gets new callers and keeps a second copy of the rule. A public contract (a versioned API) is marked deprecated instead and removed in a major version.
- **Every surface follows the channel.** A change to a channel or to a core's behaviour updates the public API, integrations and agent tools in the same change, or says why one does not need it.
- **Review depth follows risk.** `xreview` owns how reviews run. Ask for its cross-model review where a mistake is irreversible or touches money, legal records, personal data, permissions, data migration, security or concurrency, even if its own list of risks does not name the case; one review for the rest. Without two usable providers, do what `xreview` says and declare it in the stage's report. A redefined function, query or schema object is compared with the version in force, not with an older baseline that may have been replaced.
- **Browser QA at the end of every stage with visible behaviour**, in addition to tests, recorded in `work/{name}/qa/stage-NN.md` with what was found. No stage closes with a high-severity bug open or an error seen in the walk unexplained (URL, method, cause): it may be this stage's regression. Walk every new or changed screen in each theme the app supports and in at least one language other than the working one, and compare its structure with a sibling page of the design system. A screen that needs a structure of its own is shown to the owner with options before it is built. The final stage repeats the walk end to end with the real-case scenarios defined in step 2.
- **State the delegation in the plan, in one place**: the model or level for implementing, reviewing and second opinions, so the user does not have to ask.
- **Keep the coordinator light.** Stage leads record routine progress (merged, checks green) in their own rows of the plan; messages to the coordinator are for blockers, decisions and merge requests. The coordinator also moves to a fresh session at milestones, with a restart prompt like the leads'. It does not leave a blocking question to the user open while leads are active: it asks in plain text and keeps answering them.
- **Readable state.** The top of the plan holds "Status and owner decisions pending", updated at each milestone, so "how is it going?" is answered by reading it.
- **Parallelism follows CI capacity.** Count how many PRs the CI can run at once and keep the PRs waiting on it within that; agents working on drafts cost little. More leads than the CI can serve turn into queues and timeouts.
- **Shared or generated artifacts** (owner map, ratchet, cores documentation, generated schemas, types or API docs) conflict without a textual conflict: two changes green alone can turn the main line red. The repository's own rule resolves them (a regenerator, or regenerating them at the merge turn). If it has none, propose one to the user as an issue in the project, and meanwhile each change resolves them when it integrates the main line at its merge turn.
- **Effectful actions are authorized where they run.** Merging, cancelling runs or writing to production need the owner's order in the chat of the session that executes them; an order relayed from another session or written in a prompt file is not enough. Plan who holds that order (for example one dedicated merging session) instead of relaying it.

Done for each stage when its criteria are met, the guardians pass, its QA is recorded if it has visible behaviour, in a rebuild its parity check against production is recorded (see [references/rebuild.md](references/rebuild.md#while-building)), its carry-over list is empty or moved forward, and the restart prompt for the next stage has been given.

## New branch

Building the whole core before any section uses it means designing the channels blind and writing rules nobody needs yet. Order the stages of step 5 like this, without inventory, migration or cutover:

1. **Thin core**: data model, the single calculation, validation and commit path, and only the commands, read model and rules the first consumer needs. Names are already the definitive ones.
2. **First vertical slice**: one real consumer connected end to end, the one that exercises the most important invariant, walked in the browser. If the channel does not fit, fix it now, while it has one user.
3. **Expand**: the remaining rules, each in its single home, then the other consumers one at a time.

In an existing app the new core usually replaces something, such as the queries a section wrote for itself or a first channel the slice outgrew: "Replacing a path deletes it" applies.

## Finish

In the harden branch, the done criterion of [references/harden.md](references/harden.md) replaces this section. Otherwise, the work is done when every success criterion is met, the core is the only home of its rules, its owned items are in the owner map with the guardians passing and no `retire` entry left for it, and its decisions are in the versioned log. In a rebuild, every inventory item is also replaced or deleted, with zero remaining references (see [references/rebuild.md](references/rebuild.md#cutover-and-deletion)). Close with what changed, the consumers connected, what remains for later stages or other cores, and the verification actually run.
