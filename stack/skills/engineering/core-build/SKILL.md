---
name: core-build
description: Build or rebuild one domain of an app (billing, bookings, contracts, auth...) as a core that owns its rules and data, which the rest of the app reaches only through narrow channels. Use when the user wants a section redone from scratch or properly restructured instead of patched, wants the app organized as cores that interconnect, or is about to build a domain that several sections will use.
compatibility: Model-invoked. Relies on the `to-spec`, `orchestrator` and `second-opinion` skills; browser QA needs an available, authorized browser.
---

# Core build

A **core** is one domain with its own invariants and its own data: it is the only place where its rules are written and its truth is stored. Other sections reach it only through **channels**: commands that change it and one read model that answers what they need to show. The opposite, a domain built piecemeal wherever it was needed, ends with the same rule copied in several places that drift apart (several totals calculations, several ways to say "paid"); a core exists so each rule lives once.

The method has a common trunk and two branches. **Rebuild** is for a domain that already exists; **new** is for one that does not. Read the branch reference as soon as you know which one applies.

## What is a core and what is not

- A core has rules that must hold everywhere (what may be issued, when a slot is free, what a client may see) and data whose truth matters across sections. Billing, bookings, galleries, contracts and CRM usually qualify.
- Settings pages, marketing pages, a single form or a thin view over another core are not cores. Turning everything into a core multiplies channels and brings back the complexity this removes.
- Dependencies between cores point one way, and that direction is written down. A core may refer to another core's records by id. It never reads or writes another core's tables or internals.

## Steps

### 1. Choose the branch and frame the work

Decide whether the domain exists. If it does, decide **patch or rebuild before auditing anything**: the decision changes what the audit looks for. An audit framed as a list of fixes has to be redone once a rebuild is chosen. The criteria are in [references/rebuild.md](references/rebuild.md#patch-or-rebuild). For a new domain, read [references/new.md](references/new.md).

Done when the branch is chosen and, for an existing domain, the user has agreed to patch or rebuild with the reasons.

### 2. Establish the external truth

Write what the domain must do from sources that do not depend on the current code: law and official regulations, provider documentation, contracts and the owner's product decisions. Write requirements as MUST, MUST NOT or MAY, each with its source. Verify volatile or legal facts in official sources and mark anything unverified as an open question, never as fact. Existing code and old documentation are input material, not truth.

Ask the owner only for product decisions. For each one, present the options, a recommendation and the cost of each, and record the decision with its reason. Prefer the simplest behaviour for the real users. A rare case goes in only when it costs close to nothing.

Done when every requirement has a source or is an open decision, and every product decision is recorded with its reason.

### 3. Map the consumers

List every section that will write to or read from the core, and what each one needs: which commands it calls and which figures or states it shows. In a rebuild this comes out of the inventory. In a new domain, it comes from the sections that will use the core. The channels are designed from this list. A core designed without its consumers gets its internal rules right and its interface wrong.

Done when every consumer is listed with the operations and data it needs.

### 4. Design the ideal core

Design it as if starting from zero, constrained only by the truth (step 2) and the consumers (step 3). Before settling, get one independent design from `second-opinion`, or two when there is a real fork such as where the logic lives, a data model change or rebuilding in place versus in parallel. Give it a neutral brief: problem, truth, consumers and constraints, without your own preference. Weigh what comes back; do not adopt it automatically.

The design document (`work/{name}/architecture/core.md`) holds:

- **Invariants**: each rule with its single home (for example one calculation, one validation and one commit or seal path that every operation goes through), and what the interface may never compute on its own.
- **Entities**: the core's own records, including the ones that used to live as loose fields elsewhere. For example, a payment becomes an entity with history instead of a `paid` flag on a document.
- **Channels**: commands (writes, validated server-side, idempotent where retried) and the read model consumers use. Name the consumer for each channel; a channel without a consumer is removed. Add events only when a consumer really needs asynchronous notice.
- **Dependency direction** relative to the other cores.
- **Definitive names**, with no version suffixes and no names kept only because the old system used them.
- **Reuse**: what already exists and is correct, and is ported instead of rewritten.
- **Discarded options** with the reason, including delegating the domain to a third party.

Done when every requirement maps to an invariant, entity or channel; every channel names its consumer; and the discarded options carry reasons.

### 5. Plan by stages

Use `to-spec` for the PRD and the plan. Order the stages so that each rule is written once:

1. Core foundation: data model and, in a rebuild, the inventory and the repeatable data migration.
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
- **Boundary test from the first stage.** The new core must not import the old module, and consumers must reach the core only through its channels. A test that fails when that happens enforces it.
- **Review depth follows risk.** Use two independent reviews where a mistake is irreversible or touches money, legal records, data migration, security or concurrency. Use one review for the rest.
- **Browser QA at the end of every stage with visible behaviour**, in addition to tests. Walk the stage's flows in the environment the project provides, record them in `work/{name}/qa/stage-NN.md` with what was found, and close no stage with a high-severity bug open. Walk every new or changed screen in each theme the app supports (light and dark) and in at least one language other than the working one, and compare its structure with a sibling page of the design system. A screen that needs a structure of its own is shown to the owner with options before it is built. The final stage repeats the walk end to end with the real-case scenarios defined in step 2.
- **State the delegation in the plan, in one place.** Name the model or level for implementing, reviewing and second opinions, so the user does not have to ask. Keep it in a single file; copies in several prompts drift apart.
- **Keep the coordinator light.** Stage leads write routine progress (merged, checks green) to `work/{name}/<core>/status.md`; messages to the coordinator are for blockers, decisions and merge requests. The coordinator also hands off to a fresh session at milestones, with a restart prompt like the leads'. It does not leave a blocking question to the user open while leads are active: it asks in plain text and keeps answering them.
- **Readable state.** The top of `work/{name}/README.md` holds "Status and owner decisions pending", updated at each milestone, so "how is it going?" is answered by reading it.
- **Parallelism follows CI capacity.** Count how many PRs the CI can run at once and keep the PRs waiting on it (ready for review) within that; agents working on drafts cost little. More leads than the CI can serve turn into queues and timeouts.
- **Effectful actions are authorized where they run.** Merging, cancelling runs or writing to production need the owner's order in the chat of the session that executes them; an order relayed from another session or written in a prompt file is not enough. Plan who holds that order (for example one dedicated merging session) instead of relaying it.

Done for each stage when its criteria are met, its QA is recorded, its carry-over list is empty or moved forward, and the restart prompt for the next stage has been given.

## Finish

The work is done when every success criterion is met and the core is the only home of its rules. In a rebuild, every inventory item is also replaced or deleted, with zero remaining references (see [references/rebuild.md](references/rebuild.md#cutover-and-deletion)). Close with what changed, the consumers connected, what remains for later stages or other cores, and the verification actually run.
