# Consolidation in practice

Detail for the audit, review package and cleanup steps of phase 6.

## Audit

- **Verify what readers report.** With several readers, give each one scope and check every quote they bring against the files before acting on it.
- **Check the decisions log against the stored conversation**, wherever the runtime keeps it, not against memory. If no record is available, say so and mark what could not be checked.
- **Hunt stale states.** A state that is no longer true ("no piece yet", "waiting for approval") is the commonest defect: for each one you correct, search all the brand's records and production skills for other copies.
- **Edit in one safe batch.** When the records are not under version control, copy every file you will edit to a scratch folder first.

## Review package

- One page with reduced copies, each linked to its original and its real size, a done/pending summary at the top and a table of what is pending and whose it is.
- Show the version that will actually be published: read the publishing queue, not the folder.
- Draw character sheets from the character's data, so no expression, outfit or pose is left out.
- Open the page in a real browser and check that every image loads before giving the user the path.

## Cleanup

- **Ask the owner of the files to cross-check the list.** A folder can look uncited by name while another document cites the files inside it.
- **Per item**: who executes it, its real size, whether setting it aside frees space and what is checked before deleting. Do not quote a size for a cache until its owner says whether it rebuilds.
- **Read a general yes item by item**, as each was written (set aside, delete after a check, wait), say that reading in the chat, and keep what was listed to stay.
- **Set aside, check, then delete.** Only an exact duplicate whose surviving copy matches by hash can go at once. Before deleting by a type rule ("every image in this folder"), cross the list with the manifests and paths the remaining files cite, and make the deletion reversible first.
- **After each deletion, re-run the scripts that read neighbouring folders**, and check the owner's report on disk: what had to go is gone and what stays still matches its hashes. Say which checks you saw yourself.
- **Archiving an old document**: move what lives only there to its new owner, retarget every link to it, then move it to the archive under the same name, and search for the old name afterwards.
- End with a record of what moved or was deleted and the space freed.