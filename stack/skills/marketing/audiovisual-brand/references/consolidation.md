# Consolidation in practice

Detail for the audit, review package and cleanup steps of the consolidation phase.

## Audit

- **Verify what readers report.** With several readers, run every line they quote through a script against the files and drop what is not literal. A count that does not match the table it describes is a question to check, not an error.
- **Check the decisions log against the stored conversation**, wherever the runtime keeps it, not against memory. Messages that carry no decision, such as questions, are not gaps.
- **Hunt stale states.** A state that is no longer true ("no piece yet", "still needs the user's yes") is the commonest defect: for each phrase you correct, search all the brand's records and the production skills for other copies.
- **Edit in one safe batch.** When the records are not under version control, copy every file you will edit to a timestamped scratch folder first, and write the edits only after every replacement has matched exactly once.

## Review package

- One page (HTML works well) with reduced copies, each linked to its original, the real size measured from the file, a done/pending summary at the top and a closing table of what is pending and whose it is. Reduce pixel pieces to one pixel per cell so the real grid shows.
- Show the version that will actually be published: read the publishing queue, not the folder, because the newest file in a folder is not always the scheduled one. Per piece, show only the chosen cover.
- Draw character sheets from the character data with the generator's own compose logic, read-only, so every expression, outfit and pose appears with its label; a sheet made by hand can silently leave some out.
- Before showing it, open the page in a real browser at desktop width with lazy loading off (`loading="eager"`; lazy images read as broken until scrolled) and check that every image loads. When capturing it with a headless browser, capture one section at a time, since a command-line screenshot does not scroll to a URL fragment. Give the user the path and a couple of captures.

## Cleanup list

- Ask the owner of the files to cross-check the list instead of trusting your own search: a folder can look uncited when you search its name while another document cites the files inside it by name or hash. Search by the names of the files inside, not only the folder's.
- Per item: who executes it, its real size, whether setting it aside frees space (a move within the same disk does not) and what is checked before deleting. Keep one unit throughout; MiB and MB differ.