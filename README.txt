RECALL 1.1 — LOCAL FRENCH WORKSPACE

INSTALL / UPDATE YOUR EXISTING GITHUB PAGES WEBSITE
1. In your current Recall 1.0 website, open Settings and download a backup. Keep it safe.
2. Extract this ZIP. Open the Recall folder inside it.
3. In your existing GitHub repository, choose Add file > Upload files. Upload the contents of the Recall folder, not the folder itself. Replace files of the same name and add expansion.js and completion.js. Commit to the existing Pages branch (normally main).
4. Wait for GitHub Pages to deploy. Open your existing URL and refresh. The same origin and storage key are used, so existing local data should migrate automatically. If needed, restore your backup from Settings.
5. You can also open index.html directly for a local test. Browser storage behavior for file:// pages varies; use the hosted URL for your real data.

NEW IN 1.1
10,000 contextual grammar exercises across 25 categories, 299 selectable targets, 147 concept identifiers, estimated A1–C1 levels, and independent exercise/form/concept mastery. Expand a category to select concepts and forms. The level filter changes which exercises are eligible; form and concept selections apply across levels. Flag/edit a grammar card to correct its answers or exclude it; restore original cards from the grammar menu.
248 built-in verbs, 24,549 conjugation exercises across 17 tense/mood/construction groups, including optional literary tenses. Search by French or English, use quick presets, sort by usefulness/family/alphabet, select subjects and tenses, and open reference tables. Custom verb tables can be entered with a form or imported as JSON. Custom answers are supplied by the user, not guessed by the app.
Vocabulary IDs survive deletion and reimport when the normalized French prompt and at least one normalized accepted translation overlap. Disjoint translations are separate senses unless you explicitly merge or replace them. Existing card IDs and direction-specific mastery migrate; previously deleted 1.0 cards cannot be recovered if their identity was never saved.
Backups contain the full local state, including settings, wallpapers, custom verbs, overrides, selections, mastery, history, and saved sessions. Restore replaces the existing local state. No accounts, cloud sync, or external service dependencies.

IMPORTANT LIMITATIONS
The 10,000 grammar exercises are deterministic rule-based variants, not 10,000 independent rules. They are not a complete French curriculum, and the CEFR labels are estimates. The C1 pool is smaller than the beginner/intermediate pools. French content was checked structurally, selected forms were spot-checked, and selected rules were cross-checked with OQLF references, but there has been no exhaustive independent linguistic review. Some prompts or accepted-answer lists may need correction. Use Flag / edit when necessary.
Browser interactions were tested in Chromium with desktop and mobile viewport sizes, using the actual scripts and CSS in an in-memory document and a simulated localStorage implementation because local HTTP navigation was blocked by the environment. Real GitHub Pages deployment, actual browser storage persistence across reloads, Safari/iPhone hardware, and production data were not verified. Back up before upgrading. Local storage has a browser-specific quota; export backups periodically, particularly if using a large wallpaper or long history.

See TEST-REPORT.txt for the checks and reference links. The live site has not been changed by creating this archive.
