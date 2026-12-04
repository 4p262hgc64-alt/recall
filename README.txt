RECALL 1.5.1 — VOCABULARY CORRECTION

INSTALL
1. Export a backup from Settings on the current site.
2. Extract the ZIP and upload all files inside Recall to the existing repository root, replacing same-named files. Commit to main.
3. Refresh after GitHub Pages deployment. Look for Version 1.5.1.

CHANGES
- English to French is the initial vocabulary practice direction, including one-time migration of previous settings; subsequent explicit choices persist.
- Passing either test direction at 90% or higher completes a level. Direction-specific best scores and mastery are still tracked. Previous passed tests remain valid.
- Accent-only differences are fully correct in vocabulary practice and tests, including personal cards (e.g. the for thé). Grammar and conjugation grading remain unchanged.
- Built-in vocabulary conjugated forms are normalized to infinitives with appropriate English prompts. Fixed phrases, genuine adjective/noun meanings and user-created cards are preserved as such. Infinitives with the same spelling within a level are consolidated for new practice/tests, leaving 45–50 distinct targets in full levels and 20 in the last level. Repeated infinitives in different levels can still occur. All raw entries, IDs, old test attempts and mastery records remain in storage. Stronger equivalent-slot records are carried into representative slots.
- Existing customization, grammar and conjugation libraries remain intact. In-progress tests from 1.5 retain submitted scores; unanswered questions receive corrected prompts. The storage key stays recall-v1.

TESTING
See TEST-REPORT.txt. Actual Chromium UI exercised using inlined release scripts and simulated localStorage; physical iPhone Safari, production hosting and a full linguistic audit of all entries have not been tested.
