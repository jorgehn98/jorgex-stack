# Guardians: one system that keeps the boundaries

Read this when the project has no guardians yet, when you change what they check, or when hardening. A new core in a project that already has them only needs its entry in the owner map.

## The owner map

One machine-readable manifest, the only source of who owns what; prose documentation links to it instead of repeating it. For every owner it declares:

- **Kind**: core (with its level), final reader (a read-only consumer above every core), cross-cutting, platform, composition, or frozen legacy (an old module in a rebuild, until the cutover deletes it).
- **What it owns**: source folders and modules, server functions, the name patterns of its stored objects (tables, views, functions, triggers, types) and of its migration files.
- **Relations**: sibling cores that may not use each other, a core's public surface when consumers may use only part of it, and named exceptions where a name's prefix does not say its owner.

## Generic tests

- **Imports**, read from the syntax tree with path aliases resolved, covering static, dynamic and type-only imports and re-exports in client code, server code and server functions. They fail when anything imports an upper core, a sibling or the composition layer, when platform code imports anything above it, and on any cycle between owners. Pattern matching on text misses aliases and type imports, which is how whole folders escape.
- **Data access** in application code: reading or writing another owner's stored objects directly, or calling an upper core's function or read model. A name built at runtime that cannot be resolved has to be listed.
- **Migrations**, where the project has them, each file belonging to the owner its name declares: only the owner creates, redefines or drops its objects; no file reads, writes or alters another owner's tables or attaches triggers or policies to them; no file grants write access on a core's storage to roles that clients use directly.
- **The live database**, where there is one, in the integration suite, because file scans miss dynamic code and definitions applied long ago: which functions and views read or write each table, which triggers hang from it, which roles hold which privileges, and objects without an owner.

Rules only one core has (only this function may seal a document) stay as small tests of that core; the generic tests replace the repeated mechanics, not those rules. Each generic test has fixtures that make every one of its rules fire, so a test that stops detecting fails its own suite.

## Meta-test and coverage

- Every folder, pattern and exception in the map and in the ratchet matches at least one live item. A rename or deletion that empties a rule fails at once instead of switching the rule off.
- Every top-level source folder, module, server function, stored object and migration file has exactly one owner. Anything new without one fails, which forces the decision in `SKILL.md` ("What is a core and what is not") at the moment the code is written.

## The ratchet

One list of known exceptions (one logical list, which may be split into files by layer; see "Cost"). Each entry holds the rule, the two sides, a reason and a status:

- `permanent`: legitimate because a written rule or decision says so, cited in the reason.
- `retire`: debt, with the task that removes it.

The test fails when a new case appears and also when a listed entry no longer happens, so the list can only shrink. The documentation's "known debt" links to the ratchet; a hand-kept list drifts from the code within days.

## Cost

File-scanning tests take seconds, so they run on every change: an import added anywhere can cross a boundary. Check that the CI's test selection cannot skip them. Database tests run with the database suites; keep their inputs (the database part of the map and of the ratchet) in files of their own, so a client-only change does not trigger the database suite.
