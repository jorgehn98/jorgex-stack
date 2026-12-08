# Rebuild branch: a domain that already exists

Read this when the domain already has code and data. It covers the patch-or-rebuild decision, the inventory, the route to the new core and the cutover.

## Contents

- Patch or rebuild
- Inventory first
- Route: parallel core or gradual replacement
- Data migration
- While building
- Cutover and deletion

## Patch or rebuild

Rebuild when several of these hold, and say which ones in the decision:

- The same rule lives in more than one place and the copies already disagree.
- There are several write paths that should be one, each validating differently.
- A concept the domain needs is missing as an entity and is faked with loose fields (a flag, a note, a scalar), so history, partial states or corrections are impossible.
- Required behaviour cannot be added without another patch on top of patches.
- Data needed later (legal, audit, integration) is being lost and cannot be reconstructed.

Patch when the model is sound and the defects are local: a wrong condition, a missing check, a missing field on an entity that is otherwise right. A rebuild costs more raw work, and that cost is only justified when the model itself is the problem.

## Inventory first

Before writing any new table or module, catalogue everything the domain has today from the real system, not from documentation:

- **Data layer**: tables, columns, functions, triggers, policies, grants, scheduled jobs, queues and views. Extract them from a local database built from the project's migrations.
- **Code**: modules, components, server functions, tests, translations, help content and every consumer outside the domain.

Give every item a destination: **keep**, **port** or **discard**, plus the stage that replaces it. A **discard** that removes something a user can do or see today is a product decision: it goes to the owner in step 2 with its replacement or the accepted loss, never decided by a stage lead. Write a small script that rebuilds the candidate set (everything whose name or body mentions the domain) and subtracts what the inventory lists. It must report zero unclassified items. The inventory is a living list: each task that replaces an item marks it with its replacement, and the cutover deletes against it. An unclassified item blocks the cutover.

Also record, from the inventory, the behaviours that already work and must not regress, each with the test that will protect it in the new core.

## Route: parallel core or gradual replacement

| | Parallel core, single cutover | Gradual replacement behind the boundary |
|---|---|---|
| How | New tables and modules built alongside the frozen old ones on one integration branch; one final merge switches and deletes | Consumers moved to the new core one at a time in normal releases; the old path shrinks with each one |
| Pick it when | The domain handles money, legal records or data that must not exist in two versions in production at once | The domain tolerates a period where some sections use the new core and others the old |
| Costs | Long-lived branch that needs resyncing with the main line; value arrives late | Bridges between old and new during the transition, which have to be removed later |

With a parallel core, freeze the old module: it gets urgent fixes only. A fix that changes behaviour is noted as a resync point and ported. At the start of each stage, resync the integration branch with the main line and port what changed in the domain. New interface screens hang from routes that are not linked from the menu until the cutover swaps them.

If preview environments are seeded with a fixture that runs from the main line, decide in the first stage how the fixture writes the new shape: the PR that drops or changes a table the fixture writes ships the fixture's writer for the new shape in the same PR. Otherwise every schema cut breaks the previews and gets patched later on the main line.

## Data migration

- Copy existing records into the new model with their identifiers preserved, so stored files, links and external references stay valid. Keep whatever is needed to re-verify old integrity data (for example the exact payload of an old hash).
- Write the migration as an idempotent function that can run again. Production keeps writing through the old system until the cutover, so the counts will move.
- Rehearse the migration against rows shaped like the old schema, and check it read-only against production before the cutover, with the expected counts recorded.
- Leave every case the migration cannot resolve on its own in a log with its reason, so the owner can decide on each one.

## While building

- The new core is in the owner map from the first stage, and the guardians check that it imports nothing from the old module.
- New tests are written for the new core. Old tests stay untouched until the cutover deletes them with their code, after the regression cases they covered exist in the new suite.
- Consumers are switched in their own stage, not as a side effect of building the core.
- Close each stage with a parity check against production for the behaviour it replaced: what a user can do and see today, and whether the new core still allows it or the owner accepted the loss. Record it in the stage's QA file. Losses first found at the cutover arrive all at once, after months on a long-lived branch, when they are expensive to restore and there is no time left to decide.

## Cutover and deletion

Before the cutover PR, two checks are part of the method, not extras:

- **Parity review against production, by domain.** For each domain, list what a user can do and see today in production and confirm the new core still allows it, screen by screen, or that the owner accepted the loss. Start from the per-stage checks and cover what changed in production since. Record the result with blockers and accepted losses.
- **Release rehearsal on a restored copy of production.** Restore a recent production dump in an isolated database, apply the whole release, and compare data before and after (row counts and per-column fingerprints) plus targeted checks. Repeat it on the frozen candidate commit. Keep the rehearsal scripts in the repository, not in a temporary work folder, so the next cutover reuses them.

Then:

1. Resync with the main line one last time and port the pending resync points.
2. Run the final migration in strict mode, check zero differences, and only then delete the old structures, in a single transaction where the platform allows it. Plan a window with no writes through the old path if writes from both paths could deadlock or diverge.
3. Swap the provisional routes for the old ones.
4. Delete every inventory item marked discard: data structures, server functions, front-end modules, tests, translations, help and dead code. Grep the inventory names: there should be zero references left.
5. Move out anything in the old module that is not part of the domain before deleting the folder.
6. Update the domain documentation to describe the final design.
7. Walk the full end-to-end acceptance scenarios in the preview environment. Notify the affected users of any visible change (for example migrated records that now appear in a new place).
