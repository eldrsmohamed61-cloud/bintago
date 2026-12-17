bintago - Static engineering drawing course
============================================

The site's content is published from the root of main on GitHub Pages.
No build, server, accounts, analytics, CDN or third-party scripts required.
Theme and language preferences are kept locally as bt-theme and bt-lang.
External reference links only open when a reader clicks them.

Pages
  index.html             Numbered course index and course totals
  basics/ through practice/      Original chapters 1-7; practice/ has the quiz
  auxiliary.html          8. Auxiliary views
  tolerances.html         9. Limits, fits and surface texture
  fasteners.html          10. Threads and fasteners
  mechanisms.html         11. Gears, cams and belts
  assembly.html           12. Working and assembly drawings
  pictorial.html          13. Oblique, dimetric, perspective and shadows
  cad.html                14. Introduction to CAD
  glossary.html           Bilingual glossary
  studio.html             Capstone project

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
