bintago - static export
=====================

A plain static site: no build step, no server code, no external requests.

Structure
  index.html                 home (chapter index, plan, kit)
  basics/index.html          chapter 1
  projection/index.html      chapter 2
  isometric/index.html       chapter 3
  sections/index.html        chapter 4
  dimensions/index.html      chapter 5
  intersections/index.html   chapter 6
  practice/index.html        chapter 7 (interactive quiz)
  assets/style.css           all CSS (design tokens, layout, page design layer)
  assets/quiz.js             quiz answering and scoring (vanilla JS, no framework)
  assets/fonts/*.woff2       Inter + Fraunces (Latin), Noto Kufi Arabic + Noto Sans Arabic
  assets/licenses/           SIL Open Font License text for every bundled font, plus FONTS.txt

Deploying
  Upload the contents of this archive, keeping index.html at the root. Every path is relative,
  so it works at a domain root or in any subfolder. Links point at directories (basics/,
  projection/ ...), so the host must serve index.html for a directory - the default on Netlify,
  Vercel, GitHub Pages, nginx and Apache. Opening index.html straight from disk also works.

Notes
  - Every drawing is inline SVG inside the HTML; there are no image files.
  - The page is RTL Arabic with Latin technical terms; the SVG diagrams are pinned LTR.
  - No accounts, no forms, no analytics, no cookies, no third-party scripts or fonts.
