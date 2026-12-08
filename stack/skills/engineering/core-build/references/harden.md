# Harden branch: an existing core structure that is eroding

Read this when the app is already organized in cores and boundaries are being crossed again, the guardians are uneven or silently empty, or new code lands without an owner. The work applies the trunk to the guardians and the debt instead of to one core: it plans with step 5 of `SKILL.md` and runs its changes with the rules of step 6.

## Audit before planning

Audit the current main line read-only, by area and in parallel: client code, database and migrations, server functions and API, and the guardians with CI and documentation. Each finding carries a severity (real crossing or risk, gap that lets degradation in, documentation), evidence with file and line, whether it is already listed as debt, and the smallest fix.

Add a retrospective of how the structure was built: what worked and must be kept, which defects escaped and which layer should have caught them, and which decisions or promises were lost. Then get one `second-opinion` on how to guard the structure with the fewest pieces.

Done when every area has its findings with evidence and every escape names the guardian that would have caught its class.

## Order of work

1. **Rescue lost decisions** into the versioned per-core logs of step 2. They are the cheapest thing to save and the first to vanish when work folders are cleaned.
2. **Fix the recent degradation**, the crossings added since the structure was established, so the state frozen next is a clean starting point.
3. **Build the guardians** ([guardians.md](guardians.md)) with the current state frozen in the ratchet and every `retire` entry assigned to a task. From then on nothing new can cross. Before they land, tell the other active sessions what they will check, so work in flight does not turn red on arrival.
4. **Retire the debt** task by task: each change removes its ratchet entries and adds none. An entry becomes `permanent` only when a written rule or decision makes it legitimate.
5. **Document**: the map as the source of ownership, the ratchet as the known debt, how to add a core, and the project instructions that make agents declare owners and fix the class of a crossing.

## Done

The ratchet has no `retire` entries, every `permanent` entry cites a rule or decision, the guardians cover every owner, and the documentation describes exactly what is implemented.