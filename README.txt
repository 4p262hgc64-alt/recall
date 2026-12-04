RECALL 1.5 — PERSONAL VOCABULARY LEVELS AND TESTS

INSTALL
1. Export a backup from Settings on the current site.
2. Extract the ZIP and upload all files inside Recall to the root of the existing GitHub repository, replacing same-named files. Commit to main.
3. Refresh after GitHub Pages deployment. Look for Version 1.5.

CHANGES
- 1,520 distinct personal vocabulary entries in observed Duolingo learning order, using the supplied list already reconciled in 1.3. Three repeated rows share earlier entries. Levels 1–30 have 50 words each; Level 31 has 20.
- 1,852 other vocabulary entries remain available under optional Extra vocabulary. They do not count toward level completion. All prior IDs and translations are retained.
- Level previews, searchable expandable word lists, collapsible groups, range selection, continue learning, and separate mastery and test progress.
- Adaptive practice is unchanged. Test mode asks each word once in a random order, separately for each direction. No hints, audio, undo, or feedback until the result. Minor spelling/accents do not count as correct. At least 90% correct passes: 45/50 or 18/20. Both directions must pass for full completion. Retakes retain best scores. Tests update lifetime mastery normally; they do not grant instant mastery.
- Test results show mistakes and allow practice of missed words. Unfinished tests resume through Study. Ending early does not record a test score, but answered words retain mastery changes.
- A level that gains new entries will require a new test for the expanded set; old attempts are retained in local data. Existing level IDs and word IDs should be kept stable when appending new source words in future releases.
- Storage key remains recall-v1. Old level selections are mapped to overlapping personal levels; optional Extra vocabulary must be selected explicitly. Existing mastery, personal cards, saved appearance settings and backups remain supported.

TESTING
See TEST-REPORT.txt. Actual Chromium UI tested with locally inlined release scripts/CSS and simulated localStorage. Browser security policy blocked normal file/HTTP navigation in this environment; production hosting and physical Safari were not tested. This release does not re-audit all translations.
