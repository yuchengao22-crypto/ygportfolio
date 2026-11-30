ASSETS — what's here and what to add.

ALREADY WIRED IN
  portrait.jpg                     ← your studio headshot (About section). Done.
  work/clarins/slides/             ← 33 slides rendered from your Clarins PDF
  work/lifestyle/slides/           ← 23 slides from the Lifestyle Aesthetics PDF
  work/loewe-qi/slides/            ← 16 slides from the LOEWE 棲 Qī (Futures & Innovation E2) PDF
  work/on-beyond-the-run/slides/   ← 12 slides from the Beyond the Run (On × football) PDF
  work/<slug>/cover.jpg            ← each project's first slide, used as the work-grid cover

  The decks are viewable directly in each project's pop-up (an in-page slide viewer:
  ‹ › buttons, arrow keys, slide counter). Originals were 60–90 MB each; these
  web-optimised slide images total ~20 MB so the site stays fast and deploys by drag-and-drop.

CV (updated Nov 2026)
  Yuchen-Gao-CV-EN.pdf             ← English CV — served by "Download CV" on the EN page
  Yuchen-Gao-CV-ZH.pdf             ← Chinese CV (高语辰_简历) — served on the 中 page
  To update: replace the file(s) with the same name AND bump CV_VERSION in script.js (plus the
  ?v= on the three Download CV links in index.html) — /assets/ is cached for a year. If the CV content changes, also update
  EXPERIENCE / about.* / skills.* in script.js and api/knowledge.js (the AI assistant).

NOTES
  • Landor has NO deck on purpose — it's client-confidential (UnionPay). The pop-up shows a
    short "available on request" note instead. If you get cleared to show visuals, drop a
    work/landor/slides/ folder (slide-01.jpg, slide-02.jpg, …) and set  slides: <count>  on the
    landor entry in script.js (and remove  confidential: true ).
  • To refresh or replace a deck: re-export the source to PDF, then re-render the slides
    (slide-01.jpg, slide-02.jpg, …, 1500 px wide, JPEG ~80) into work/<slug>/slides/ and update
    the  slides:  count for that project in script.js.
  • ⚠ Never use the national ID-card scans from your Downloads (IMG_1545 / IMG_9341) anywhere —
    they show your ID number and home address.
