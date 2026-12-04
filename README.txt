RECALL 1.8.1 — MYSTERY COMPANIONS

New in 1.8.1: redesigned pet artwork, stronger visual rarity progression, owned-only collection and removal of the redundant background preset picker. Existing pet IDs, balances, odds and ownership unchanged.

From 1.8: 200 pets (40 species, five color variants), equip one pet beside Recall and on flashcards. All background and card design controls are free in the separate Customize page. Old cosmetic purchases are retired; their net shard spending is automatically refunded, including an unfinished purchase, minus prior resale proceeds. Existing medals, study history and free saved designs are retained. Chest odds, prices, resale and timed-test rewards remain unchanged.

Appearance moved to Shards & collection → Customize. Select unlocked cosmetics by slot, choose a menu theme, or open Advanced customization & saved designs. Settings keeps learning preferences (seconds), reduced motion, and backups. Previous free designs remain saved.

Recall 1.6.4 — semantic vocabulary review
Consolidates transparent variants and excludes redundant grammatical combinations; preserves all raw IDs and historical medals. Start a new test after updating.

Recall 1.6.3 — vocabulary and grammar separation
Standalone grammatical tokens excluded from personal vocabulary practice and tests; raw IDs, records, grammar library and historical achievements retained. Distinct lexical meanings receive clearer prompts. Existing unfinished tests retain their question list; start a new test for the updated curriculum.

Recall 1.6.2 — curriculum deduplication
One active target per French lexical item, earliest level retained; distinct French words stay separate. Historical scores and raw IDs are preserved.

RECALL 1.6.1 — CONSISTENT PRACTICE DEFAULTS

INSTALL
1. Export a backup from Settings on the current site.
2. Extract the ZIP and upload all files inside Recall to the existing repository root, replacing same-named files. Commit to main.
3. Refresh after GitHub Pages deployment. Look for Version 1.6.3.

CHANGES
- English to French is the initial vocabulary practice direction, including one-time migration of previous settings; subsequent explicit choices persist.
- Passing either test direction at 90% or higher completes a level. Direction-specific best scores and mastery are still tracked. Previous passed tests remain valid.
- Accent-only differences are fully correct in vocabulary practice and tests, including personal cards (e.g. the for thé). Grammar and conjugation grading remain unchanged.
- Built-in vocabulary conjugated forms are normalized to infinitives with appropriate English prompts. Fixed phrases, genuine adjective/noun meanings and user-created cards are preserved as such. Infinitives with the same spelling within a level are consolidated for new practice/tests, leaving 45–50 distinct targets in full levels and 20 in the last level. Repeated infinitives in different levels can still occur. All raw entries, IDs, old test attempts and mastery records remain in storage. Stronger equivalent-slot records are carried into representative slots.
- Existing customization, grammar and conjugation libraries remain intact. In-progress tests from 1.5 retain submitted scores; unanswered questions receive corrected prompts. The storage key stays recall-v1.

TESTING
See TEST-REPORT.txt. Actual Chromium UI exercised using inlined release scripts and simulated localStorage; physical iPhone Safari, production hosting and a full linguistic audit of all entries have not been tested.

1.5.3: Vocabulary grading accepts omitted articles, accents, apostrophes, hyphens and spacing differences in tests and adaptive practice. Canonical answers retain correct spelling. Grammar and conjugation grading unchanged.

1.5.3: Typo distance now compares normalized vocabulary forms, so ignored formatting and optional articles do not consume typo tolerance. Minor mistakes retain existing scoring.

1.5.4: Vocabulary typos within selected tolerance now earn full credit and normal mastery gains. Grammar and conjugation grading unchanged. Prior results are not rescored.

1.5.5: Adaptive vocabulary typo tolerance: 1–4 letters exact, 5–12 one edit, 13+ two edits. Length excludes optional leading articles and ignored formatting. Existing positive tolerance settings enable adaptive mode; zero remains exact letters only (formatting still optional). Accepted typos receive full credit. Grammar and conjugation grading unchanged.

1.5.6: Adaptive spelling tolerance also applies to grammar and conjugation. Accents and typing punctuation are optional; grammatical tokens and word order remain required. Conjugation permits the matching subject pronoun, rejects known competing forms, and protects endings and compound auxiliaries. Grammar protects short function words, closed categories, agreement and tense endings. Accepted typos earn full credit. Exact letters only disables typo acceptance across modes. Previous results are not rescored.

1.5.7: One medal per vocabulary level, based on its best valid test in either direction. Bronze >=90%, Silver >=95%, Gold exactly 100%. Higher medals replace lower ones; lower retakes never remove a medal. Previous valid tests automatically qualify. Missed answers appear immediately; expand Review all answers for every original response and standard answer. Existing grading and storage format unchanged.

1.5.8: Corrected context-specific personal vocabulary senses and selected verb forms. Personal reverse answers no longer inherit entries from the optional extra library. Existing IDs, source ranks, level assignments, mastery records and historical test medals are retained; resumed tests refresh unanswered questions. Contextual decisions are inferred from the export and neighboring vocabulary, not a verified Duolingo lesson history.

1.5.9: Green level bars show best valid test percentage across either direction; no mastery counts on level cards. Underlying mastery remains in Statistics and adaptive practice. Mobile live study uses the visual viewport and a persistent answer input, with compact controls and an expandable tools section. Menu returns to Overview without deleting the session. Oversized content can scroll inside the study surface.

1.5.10: Durable best scores per level signature and direction, merged on save and backup restore. Practice feedback uses green/red/amber card colors, with defaults 2000/3500/3000 ms; previous default values migrate, other custom timings remain. Level tests still reveal answers at the end.

1.5.11: Two feedback outcomes; defaults 1500/2500 ms. Historical minor events remain intact.

1.5.13: Lifetime mastery defaults on in general, grammar and conjugation practice; existing explicit choices preserved. Curriculum already defaults on.

1.5.14: Clearer navigation, practice controls, progress explanations, appearance settings and backup instructions. No intended changes to learning or achievement behavior.

1.6: New users start with no vocabulary levels selected. Existing selections remain. Removed obsolete version-specific grammar filter. Clearer empty-selection instructions.

1.6.1: One-time migration clears selected vocabulary levels and grammar forms and enables learning from past practice in all practice modes. Later selections and preferences are remembered. Existing progress, medals, custom cards and designs are not reset.

1.6.5: Finite smart review replaces repetitive practice. First correct answers clear immediately; missed items are interleaved with other cards, with shorter retry gaps after repeated errors and a longer confirmation gap after recovery. When insufficient other cards remain, gaps are shortened rather than forcing repetitions of known items. Review weak or due items only uses timestamped answer history and intervals of 1, 3, 7, 14, 30, and 60 days; early correct answers do not postpone scheduled reviews. The previous skip-known checkbox now enables this option. Keep going reviews only missed items from the completed session. Level tests, medals and vocabulary are unchanged.

1.6.6: Removed pronunciation controls and speech synthesis from practice and appearance previews; removed obsolete audio-button lookup in level tests. All learning and storage logic is unchanged.

RECALL 1.7 — SHARDS & COLLECTION
Export a backup from your current Recall app, extract this ZIP, and upload all files inside Recall to the repository root. Refresh after deployment and check Version 1.7. Shards are derived from your highest earned medal per level: Bronze 50, Silver 100, Gold 175. Chest odds are fixed and displayed before opening. No payment or learning feature locks. All 200 cosmetics are local CSS/SVG designs. An opening is saved before the animation; a duplicate must be sold, and a new item can be equipped or added to your collection. Collection and receipt history are included in backups and independently saved locally. A compatible backup can extend the receipt history; incompatible spending histories from different devices are not merged. Export backups regularly. This is a local-only economy, not a secure server-controlled inventory. Physical iPhone Safari and simultaneous cross-tab spending have not been tested.

RECALL 1.7.1 — TIMED LEVEL TESTS
New tests default to a shared 6-second allowance per question in both directions. The time limit runs across navigation and refresh; unanswered items count as incorrect on expiry, but do not alter practice mastery records. Untimed accessibility mode is selectable before a test and retains normal medals and shards. Previous unfinished tests stay untimed. Practice is unchanged. Timer is based on device wall-clock time and is not server-enforced.

RECALL 1.7.2 — THREE-SECOND CHALLENGE
New tests share 3 seconds per word in either direction. Untimed rewards are exactly half (25 / 50 / 87.5). Highest reward per level, independent of medal, pays only the difference. Historical results and unfinished pre-update tests retain full entitlement. Reward credits are merged monotonically with achievement backups. Existing purchases and shard balances are preserved. Practice is unchanged.
