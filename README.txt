RECALL 1.4 — CUSTOMIZATION UPDATE

INSTALL
1. Download a backup from Settings in your current Recall site.
2. Extract this ZIP. Open the Recall folder and upload its individual files to the root of your existing GitHub repository, replacing same-named files. Commit together to main.
3. Wait for GitHub Pages deployment and refresh the existing website. Look for Version 1.4.

WHAT IS NEW
- Independent flashcard randomizer: mixes all 11 design settings (card and word color, opacity, font, text size, text weight, width, height, layout, corner radius and animation). Randomized combinations are screened for contrast, including translucent cards. The background randomizer remains independent.
- Ten visual card presets; select them instantly, fine-tune them, or save your own. Save backgrounds and flashcards independently. Saved designs can be applied, renamed or deleted. Existing saved full looks remain available.
- Explicit manual colors: the selected text color and card transparency are never silently replaced by the contrast safeguard. Auto chooses contrast-aware text; an optional readability fix is available. A deliberate low-contrast manual choice can still be difficult to read; the preview warns about it.
- Clearer color controls, live practice-card preview including both sides and feedback states, improved compact mobile preview and full-size mobile option. Appearance changes do not alter study progress.
- Keeps the same recall-v1 browser storage key. Backup exports include the independent saved designs. All curriculum data, IDs and practice engines remain the same as 1.3: 3,372 vocabulary entries, 10,024 grammar exercises, 248 verbs and 24,549 conjugation cards.

TESTS AND LIMITATIONS
294 passing browser/functional checks across five suites; includes a matrix of 720 color/opacity cases and 2,000 random designs (each sweep counted as a single check). Tests use Chromium with the real app scripts, real CSS and simulated localStorage. The physical iPhone Safari browser and actual production deployment are not verified. Local browser storage limits still apply. No linguistic curriculum re-audit in this appearance-focused release. See TEST-REPORT.txt for the full results.
