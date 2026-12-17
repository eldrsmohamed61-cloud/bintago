bintago - Static engineering drawing course
============================================

The site's content is published from the root of main on GitHub Pages.
No build, server, accounts, analytics, CDN or third-party scripts required.
Theme and language preferences are kept locally as bt-theme and bt-lang.
External reference links only open when a reader clicks them.

Pages
  index.html             Numbered 17-topic course index and verified totals
  basics/, projection/, sections/       Original numbered topics retained
  dimensions/, isometric/, intersections/         Companion lessons retained
  practice/              The independent 12-question review quiz
  *.html                 Later numbered topics, glossary, and capstone
  studio.html            Capstone project

Editing
  New lessons are plain HTML with inline SVG diagrams. At the bottom of each
  new page, the script after assets/i18n.js supplies that page's English text.
  Keep the Arabic text key and the English translation paired when editing.
  assets/app.js contains the original seven pages' extra exercises and course
  navigation, above the language and theme controls. assets/i18n.js contains the
  original seven pages' English text. curriculum.css styles the new pages, and
  assets/style.css and assets/app.css are the shared site styles. All fonts are
  bundled locally under assets/fonts with their license texts in assets/licenses.

Preview locally from the repository root with a static server, such as
  python -m http.server 8000
  then open http://localhost:8000/ in a browser.
