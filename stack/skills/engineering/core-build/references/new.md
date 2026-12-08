# New branch: a domain that does not exist yet

Read this when the domain is being built for the first time, in a new project or as a new section of an existing app.

There is no inventory, no migration and no cutover. The risk changes too: building the whole core with every rule before any section uses it means designing the channels blind and building rules nobody needs yet.

## Thin core, then a first slice

1. **Thin core.** Build the core's data model, its single calculation, validation and commit path, and the commands and read model the first consumer needs. Include only the rules that first consumer needs. Still give everything its definitive name; renaming later costs more than getting it right now.
2. **First vertical slice.** Connect one real consumer end to end through the channels, for example a booking that creates its deposit and shows it as paid. Pick the consumer that exercises the most important invariant. Walk it in the browser. If the channel does not fit what the consumer needs, fix the channel now, while it has one user.
3. **Expand.** Add the remaining rules, each in its single home, and then connect the other consumers one at a time. These are the stages of step 5 in `SKILL.md`, minus inventory, migration and cutover.

## Consumers that do not exist yet

When a consumer is planned but not yet built, define the channel it will use in the core design and leave it unbuilt. Build it in the stage where that consumer appears. A channel with no consumer is not built yet.

## Boundary from day one

The rule that consumers reach the core only through its channels is easiest to keep when it holds from the first commit. Declare the core in the owner map with the thin core, so the guardians cover it before any consumer exists to break it. In a project without guardians, the first core is the moment to create them ([guardians.md](guardians.md)).

In an existing app, a new core usually replaces something: the queries a section wrote for itself before the core existed, or a first channel the slice outgrew. The rule "Replacing a path deletes it" in step 6 of `SKILL.md` applies to it: the change that switches a consumer, or the next one, deletes the old path.
