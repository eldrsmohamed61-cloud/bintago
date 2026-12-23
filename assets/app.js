/* bintago course index and drawing exercises for the original seven lessons. */
(function () {
    var strip = document.querySelector('.bt-strip');
    if (!strip || !window.BT_I18N || !window.BT_I18N.strings) return;
    var path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
    var slug = path.split('/').pop();
    var lessons = {
  "basics": {
    "nav": "<nav class=\"bt-course-nav\" aria-label=\"تنقّل بين الفصول\"><a class=\"bt-pill\" href=\".././\">الفهرس</a><a class=\"bt-pill\" href=\"../basics/\" aria-current=\"page\">1. الأساسيات</a><a class=\"bt-pill\" href=\"../constructions.html\">2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\"../projection/\">3. المساقط الأولى والثالثة</a><a class=\"bt-pill\" href=\"../auxiliary.html\">4. المساقط المساعدة</a><a class=\"bt-pill\" href=\"../third-view.html\">5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" href=\"../sections/\">6. القطاعات</a><a class=\"bt-pill\" href=\"../tolerances.html\">7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\"../pictorial.html\">8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\"../descriptive.html\">9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\"../solids.html\">10. مساقط المجسمات</a><a class=\"bt-pill\" href=\"../operations.html\">11. العمليات الهندسية</a><a class=\"bt-pill\" href=\"../fasteners.html\">12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\"../mechanisms.html\">13. التروس والكامات والسيور</a><a class=\"bt-pill\" href=\"../steel.html\">14. رسم المنشآت المعدنية</a><a class=\"bt-pill\" href=\"../assembly.html\">15. رسومات التصنيع والتجميع</a><a class=\"bt-pill\" href=\"../cad.html\">16. مدخل للرسم بالحاسوب CAD</a><a class=\"bt-pill\" href=\"../glossary.html\">17. المسرد</a><a class=\"bt-pill\" href=\"../practice/\">الاختبار</a><a class=\"bt-pill\" href=\"../studio.html\">المشروع</a></nav>",
    "end": "<nav class=\"eng-next bt-course-end\" aria-label=\"السابق والتالي\"><a class=\"bt-pill\" rel=\"next\" href=\"../constructions.html\">التالي: 2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\".././\">الفهرس</a></nav>",
    "exercise": "",
    "strings": {
      "ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.": "Draw on paper or in a drawing program, then open the solution and compare.",
      "تمرين 1": "Exercise 1",
      "ارسم اسكتش لوح فيه قناة مخفية تحت السطح. وضّح بنوع خط مختلف الحدود الظاهرة ومحيط القناة ومحور التناظر.": "Sketch a plate with a concealed channel below the surface. Use distinct lines for the visible outline, hidden channel and symmetry axis.",
      "اظهر الحل": "Reveal solution",
      "الحد الظاهر خط متصل سميك. القناة اللي مش ظاهرة خط متقطع رفيع. محور التناظر سلسلة طويلة وقصيرة ويمتد شوية بعد حدود الرسم. خُد الأبعاد بخط رفيع منفصل.": "Use thick continuous lines for the visible outline, thin dashed lines for hidden edges and a thin long-short chain line for the axis. Extend the axis just beyond the outline and dimension with separate thin lines.",
      "مثال على تلات أوزان وأنماط خط في نفس الرسم.": "Three line types in the same sketch.",
      "تمرين 2": "Exercise 2",
      "ارسم قطعة طولها الحقيقي 80 مم على لوحة 1:2 واكتب البعد الصحيح.": "Draw an 80 mm feature at 1:2 and label it with the right dimension.",
      "خط الإنشاء طوله 40 مم على الورق، لكن فوق خط البعد تكتب 80 مم. المقياس 1:2 مكانه لوحة البيانات.": "The feature is 40 mm on paper but the dimension reads 80 mm. Put the 1:2 scale in the title block.",
      "تطبيق على الورق": "Drawing practice",
      "تمارين رسم": "Drawing exercises",
      "الفصل 1": "Chapter 1",
      "تنقّل بين الفصول": "Chapter navigation",
      "الفهرس": "Contents",
      "1. الأساسيات": "1. Basics",
      "2. الإنشاءات الهندسية": "2. Geometric constructions",
      "3. المساقط الأولى والثالثة": "3. First- and third-angle views",
      "4. المساقط المساعدة": "4. Auxiliary views",
      "5. استنتاج المسقط الثالث": "5. Constructing the missing third view",
      "6. القطاعات": "6. Sections",
      "7. الأبعاد والتفاوتات": "7. Dimensioning and tolerances",
      "8. الأيزومترك والمنظور والظل": "8. Isometric and pictorial views",
      "9. الهندسة الوصفية": "9. Descriptive geometry",
      "10. مساقط المجسمات": "10. Solid projections",
      "11. العمليات الهندسية": "11. Geometric operations",
      "12. القلاووظ والمثبتات": "12. Threads and fasteners",
      "13. التروس والكامات والسيور": "13. Gears, cams and belts",
      "14. رسم المنشآت المعدنية": "14. Steel structures drawing",
      "15. رسومات التصنيع والتجميع": "15. Working and assembly drawings",
      "16. مدخل للرسم بالحاسوب CAD": "16. Introduction to CAD",
      "17. المسرد": "17. Glossary",
      "الاختبار": "Quiz",
      "المشروع": "Capstone",
      "التالي: 2. الإنشاءات الهندسية": "Next: 2. Geometric constructions",
      "السابق والتالي": "Previous and next"
    },
    "label": "الفصل 1"
  },
  "projection": {
    "nav": "<nav class=\"bt-course-nav\" aria-label=\"تنقّل بين الفصول\"><a class=\"bt-pill\" href=\".././\">الفهرس</a><a class=\"bt-pill\" href=\"../basics/\">1. الأساسيات</a><a class=\"bt-pill\" href=\"../constructions.html\">2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\"../projection/\" aria-current=\"page\">3. المساقط الأولى والثالثة</a><a class=\"bt-pill\" href=\"../auxiliary.html\">4. المساقط المساعدة</a><a class=\"bt-pill\" href=\"../third-view.html\">5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" href=\"../sections/\">6. القطاعات</a><a class=\"bt-pill\" href=\"../tolerances.html\">7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\"../pictorial.html\">8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\"../descriptive.html\">9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\"../solids.html\">10. مساقط المجسمات</a><a class=\"bt-pill\" href=\"../operations.html\">11. العمليات الهندسية</a><a class=\"bt-pill\" href=\"../fasteners.html\">12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\"../mechanisms.html\">13. التروس والكامات والسيور</a><a class=\"bt-pill\" href=\"../steel.html\">14. رسم المنشآت المعدنية</a><a class=\"bt-pill\" href=\"../assembly.html\">15. رسومات التصنيع والتجميع</a><a class=\"bt-pill\" href=\"../cad.html\">16. مدخل للرسم بالحاسوب CAD</a><a class=\"bt-pill\" href=\"../glossary.html\">17. المسرد</a><a class=\"bt-pill\" href=\"../practice/\">الاختبار</a><a class=\"bt-pill\" href=\"../studio.html\">المشروع</a></nav>",
    "end": "<nav class=\"eng-next bt-course-end\" aria-label=\"السابق والتالي\"><a class=\"bt-pill\" rel=\"prev\" href=\"../constructions.html\">السابق: 2. الإنشاءات الهندسية</a><a class=\"bt-pill\" rel=\"next\" href=\"../auxiliary.html\">التالي: 4. المساقط المساعدة</a><a class=\"bt-pill\" href=\".././\">الفهرس</a></nav>",
    "exercise": "",
    "strings": {
      "ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.": "Draw on paper or in a drawing program, then open the solution and compare.",
      "تمرين 1": "Exercise 1",
      "أمامي كتلة بدرجة: العرض 60، الارتفاع يسار 40 ويمين 20، والدرجة في نص العرض. العمق ثابت 25 مم. كمّل الفوقي والجانبي من اليمين بنظام الزاوية الأولى.": "A stepped block is 60 mm wide and 25 mm deep. In front view the left half is 40 mm high and the right half 20 mm high. Complete the top and right views in first-angle projection.",
      "اظهر الحل": "Reveal solution",
      "الفوقي تحت الأمامي: مستطيل ⁦60 × 25⁩ مع خط ظاهر عند 30. الجانبي اليمين يتحط شمال الأمامي على الورقة الفعلية: حد ⁦25 × 40⁩ مع خط أفقي عند 20 يبين حافة الدرجة القريبة. الرسوم المرقمة في الحل لتوضيح الشكل فقط، مش ترتيب زاوية أولى.": "Below the front view, draw a 60 × 25 top view with a visible line at 30. Place the right view to the left of the front on the final first-angle sheet: 25 × 40, with a visible horizontal step at 20. The numbered diagrams show the shapes, not first-angle positions.",
      "١ الأمامي، ٢ الفوقي، ٣ الجانب اليمين. رقم ٣ على اليمين هنا للمقارنة فقط.": "1 front, 2 top, 3 right side. Here the third view is placed on the right for comparison only.",
      "تمرين 2": "Exercise 2",
      "انقل المساقط الثلاثة السابقة لترتيب الزاوية الثالثة من غير ما تغيّر شكلها.": "Rearrange the same three views in third-angle projection without changing their shapes.",
      "حط الفوقي فوق الأمامي والجانب اليمين على يمينه. خلّي العرض متطابق بين الأمامي والفوقي، والارتفاع متطابق بين الأمامي والجانبي.": "Put top above front and right view to its right. Align width between front and top, and height between front and side.",
      "تطبيق على الورق": "Drawing practice",
      "تمارين رسم": "Drawing exercises",
      "الفصل 3": "Chapter 3",
      "تنقّل بين الفصول": "Chapter navigation",
      "الفهرس": "Contents",
      "1. الأساسيات": "1. Basics",
      "2. الإنشاءات الهندسية": "2. Geometric constructions",
      "3. المساقط الأولى والثالثة": "3. First- and third-angle views",
      "4. المساقط المساعدة": "4. Auxiliary views",
      "5. استنتاج المسقط الثالث": "5. Constructing the missing third view",
      "6. القطاعات": "6. Sections",
      "7. الأبعاد والتفاوتات": "7. Dimensioning and tolerances",
      "8. الأيزومترك والمنظور والظل": "8. Isometric and pictorial views",
      "9. الهندسة الوصفية": "9. Descriptive geometry",
      "10. مساقط المجسمات": "10. Solid projections",
      "11. العمليات الهندسية": "11. Geometric operations",
      "12. القلاووظ والمثبتات": "12. Threads and fasteners",
      "13. التروس والكامات والسيور": "13. Gears, cams and belts",
      "14. رسم المنشآت المعدنية": "14. Steel structures drawing",
      "15. رسومات التصنيع والتجميع": "15. Working and assembly drawings",
      "16. مدخل للرسم بالحاسوب CAD": "16. Introduction to CAD",
      "17. المسرد": "17. Glossary",
      "الاختبار": "Quiz",
      "المشروع": "Capstone",
      "السابق: 2. الإنشاءات الهندسية": "Previous: 2. Geometric constructions",
      "التالي: 4. المساقط المساعدة": "Next: 4. Auxiliary views",
      "السابق والتالي": "Previous and next"
    },
    "label": "الفصل 3"
  },
  "isometric": {
    "nav": "<nav class=\"bt-course-nav\" aria-label=\"تنقّل بين الفصول\"><a class=\"bt-pill\" href=\".././\">الفهرس</a><a class=\"bt-pill\" href=\"../basics/\">1. الأساسيات</a><a class=\"bt-pill\" href=\"../constructions.html\">2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\"../projection/\">3. المساقط الأولى والثالثة</a><a class=\"bt-pill\" href=\"../auxiliary.html\">4. المساقط المساعدة</a><a class=\"bt-pill\" href=\"../third-view.html\">5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" href=\"../sections/\">6. القطاعات</a><a class=\"bt-pill\" href=\"../tolerances.html\">7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\"../pictorial.html\" aria-current=\"page\">8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\"../descriptive.html\">9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\"../solids.html\">10. مساقط المجسمات</a><a class=\"bt-pill\" href=\"../operations.html\">11. العمليات الهندسية</a><a class=\"bt-pill\" href=\"../fasteners.html\">12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\"../mechanisms.html\">13. التروس والكامات والسيور</a><a class=\"bt-pill\" href=\"../steel.html\">14. رسم المنشآت المعدنية</a><a class=\"bt-pill\" href=\"../assembly.html\">15. رسومات التصنيع والتجميع</a><a class=\"bt-pill\" href=\"../cad.html\">16. مدخل للرسم بالحاسوب CAD</a><a class=\"bt-pill\" href=\"../glossary.html\">17. المسرد</a><a class=\"bt-pill\" href=\"../practice/\">الاختبار</a><a class=\"bt-pill\" href=\"../studio.html\">المشروع</a></nav><p class=\"bt-companion\"><a class=\"bt-pill\" href=\"../pictorial.html\">ارجع للفصل 8: الأوبليك والدايمترك والمنظور والظل</a></p>",
    "end": "<nav class=\"eng-next bt-course-end\" aria-label=\"السابق والتالي\"><a class=\"bt-pill\" rel=\"prev\" href=\"../tolerances.html\">السابق: 7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" rel=\"next\" href=\"../descriptive.html\">التالي: 9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\".././\">الفهرس</a></nav>",
    "exercise": "<section class=\"file-group bt-lesson\" aria-labelledby=\"drawing-exercises\"><p class=\"file-group-label\">تطبيق على الورق</p><h2 class=\"file-group-heading\" id=\"drawing-exercises\">تمارين رسم</h2><p class=\"file-paragraph\">ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.</p><article class=\"bt-draw\"><h3>تمرين 1</h3><p class=\"file-paragraph\">ارسم بلوك ⁦60 × 60 × 40⁩ مم أيزومترك. علّم التلات محاور.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">ارسم المحورين المائلين بزاوية 30° مع الأفقي على الجانبين والثالث رأسي. في رسم أيزومترك بالمقاس المباشر خُد 60 على كل محور مائل و40 على الرأسي. كرر الحواف موازية للاتجاه الأصلي.</p><figure class=\"eng-fig bt-diagram\"><div class=\"eng-sheet\"><svg xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\" aria-hidden=\"true\" viewBox=\"-4 -8 378 215\"><path class=\"f\" d=\"M165 13l83 48-83 48-83-48zM82 61v64l83 48v-64zM165 109l83-48v64l-83 48z\"/><path class=\"c\" d=\"M165 173v15m-83-63-21-12m187 12 21-12\"/><text x=\"86\" y=\"155\">60</text><text x=\"218\" y=\"155\">60</text><text x=\"63\" y=\"96\">40</text></svg></div><figcaption class=\"file-caption\">رسم توضيحي للبلوك؛ الأرقام أبعاد الجسم الحقيقية.</figcaption></figure></details></article><article class=\"bt-draw\"><h3>تمرين 2</h3><p class=\"file-paragraph\">في الإطار ⁦60 × 60⁩ العلوي ارسم تمثيل ثقب دائري قطره 20 في المنتصف.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">ارسم معيّن إنشائي ضلعه 20 على اتجاهات الوجه ومركزه مركز السطح. ارسم إهليلج يلمس أوساط أضلاع المعيّن. الدائرة العادية بالفرجار مش شكلها في الوجه المائل.</p></details></article></section>",
    "strings": {
      "ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.": "Draw on paper or in a drawing program, then open the solution and compare.",
      "تمرين 1": "Exercise 1",
      "ارسم بلوك ⁦60 × 60 × 40⁩ مم أيزومترك. علّم التلات محاور.": "Draw a 60 × 60 × 40 mm block in isometric and mark the three axes.",
      "اظهر الحل": "Reveal solution",
      "ارسم المحورين المائلين بزاوية 30° مع الأفقي على الجانبين والثالث رأسي. في رسم أيزومترك بالمقاس المباشر خُد 60 على كل محور مائل و40 على الرأسي. كرر الحواف موازية للاتجاه الأصلي.": "Draw two axes at 30° to horizontal and one vertical. On a full-scale isometric drawing, set off 60 on each sloping axis and 40 vertically. Draw parallel edges along the same axes.",
      "رسم توضيحي للبلوك؛ الأرقام أبعاد الجسم الحقيقية.": "Block sketch; labels give the real dimensions.",
      "تمرين 2": "Exercise 2",
      "في الإطار ⁦60 × 60⁩ العلوي ارسم تمثيل ثقب دائري قطره 20 في المنتصف.": "Add a centered 20 mm diameter hole on the top 60 × 60 face.",
      "ارسم معيّن إنشائي ضلعه 20 على اتجاهات الوجه ومركزه مركز السطح. ارسم إهليلج يلمس أوساط أضلاع المعيّن. الدائرة العادية بالفرجار مش شكلها في الوجه المائل.": "Construct a 20 mm rhombus along the face axes, centered on the face. Sketch an ellipse tangent at the midpoint of each rhombus side. An ordinary compass circle is not the projected shape.",
      "تطبيق على الورق": "Drawing practice",
      "تمارين رسم": "Drawing exercises",
      "الفصل 8": "Chapter 8",
      "تنقّل بين الفصول": "Chapter navigation",
      "الفهرس": "Contents",
      "1. الأساسيات": "1. Basics",
      "2. الإنشاءات الهندسية": "2. Geometric constructions",
      "3. المساقط الأولى والثالثة": "3. First- and third-angle views",
      "4. المساقط المساعدة": "4. Auxiliary views",
      "5. استنتاج المسقط الثالث": "5. Constructing the missing third view",
      "6. القطاعات": "6. Sections",
      "7. الأبعاد والتفاوتات": "7. Dimensioning and tolerances",
      "8. الأيزومترك والمنظور والظل": "8. Isometric and pictorial views",
      "9. الهندسة الوصفية": "9. Descriptive geometry",
      "10. مساقط المجسمات": "10. Solid projections",
      "11. العمليات الهندسية": "11. Geometric operations",
      "12. القلاووظ والمثبتات": "12. Threads and fasteners",
      "13. التروس والكامات والسيور": "13. Gears, cams and belts",
      "14. رسم المنشآت المعدنية": "14. Steel structures drawing",
      "15. رسومات التصنيع والتجميع": "15. Working and assembly drawings",
      "16. مدخل للرسم بالحاسوب CAD": "16. Introduction to CAD",
      "17. المسرد": "17. Glossary",
      "الاختبار": "Quiz",
      "المشروع": "Capstone",
      "ارجع للفصل 8: الأوبليك والدايمترك والمنظور والظل": "Return to chapter 8: Oblique, dimetric, perspective and shadows",
      "السابق: 7. الأبعاد والتفاوتات": "Previous: 7. Dimensioning and tolerances",
      "التالي: 9. الهندسة الوصفية": "Next: 9. Descriptive geometry",
      "السابق والتالي": "Previous and next"
    },
    "label": "الفصل 8"
  },
  "sections": {
    "nav": "<nav class=\"bt-course-nav\" aria-label=\"تنقّل بين الفصول\"><a class=\"bt-pill\" href=\".././\">الفهرس</a><a class=\"bt-pill\" href=\"../basics/\">1. الأساسيات</a><a class=\"bt-pill\" href=\"../constructions.html\">2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\"../projection/\">3. المساقط الأولى والثالثة</a><a class=\"bt-pill\" href=\"../auxiliary.html\">4. المساقط المساعدة</a><a class=\"bt-pill\" href=\"../third-view.html\">5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" href=\"../sections/\" aria-current=\"page\">6. القطاعات</a><a class=\"bt-pill\" href=\"../tolerances.html\">7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\"../pictorial.html\">8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\"../descriptive.html\">9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\"../solids.html\">10. مساقط المجسمات</a><a class=\"bt-pill\" href=\"../operations.html\">11. العمليات الهندسية</a><a class=\"bt-pill\" href=\"../fasteners.html\">12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\"../mechanisms.html\">13. التروس والكامات والسيور</a><a class=\"bt-pill\" href=\"../steel.html\">14. رسم المنشآت المعدنية</a><a class=\"bt-pill\" href=\"../assembly.html\">15. رسومات التصنيع والتجميع</a><a class=\"bt-pill\" href=\"../cad.html\">16. مدخل للرسم بالحاسوب CAD</a><a class=\"bt-pill\" href=\"../glossary.html\">17. المسرد</a><a class=\"bt-pill\" href=\"../practice/\">الاختبار</a><a class=\"bt-pill\" href=\"../studio.html\">المشروع</a></nav>",
    "end": "<nav class=\"eng-next bt-course-end\" aria-label=\"السابق والتالي\"><a class=\"bt-pill\" rel=\"prev\" href=\"../third-view.html\">السابق: 5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" rel=\"next\" href=\"../tolerances.html\">التالي: 7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\".././\">الفهرس</a></nav>",
    "exercise": "",
    "strings": {
      "ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.": "Draw on paper or in a drawing program, then open the solution and compare.",
      "تمرين 1": "Exercise 1",
      "جلبة طولها 60 مم قطرها الخارجي 40 والداخلي 20. ارسم قطاع كامل طولي في المحور.": "Draw a full axial section of a 60 mm long bushing, Ø40 outside and Ø20 inside.",
      "اظهر الحل": "Reveal solution",
      "خطوط الحدود الخارجية على بعد 20 مم من المحور وحدود الفتحة على بعد 10 مم. ظلّل شريطي المادة فوق وتحت بخطوط متساوية وبنفس الاتجاه؛ الفراغ في النص من غير تهشير.": "Draw the outside 20 mm from the axis and bore walls 10 mm from it. Hatch the material above and below evenly in the same direction; leave the bore blank.",
      "قطاع A–A طولي: التهشير في المادة بس.": "Longitudinal section A–A: hatch only the material.",
      "تمرين 2": "Exercise 2",
      "في قطعة متناظرة محوريًا، اعمل نصف قطاع بدل قطاع كامل. أي خط يفصل النصين؟": "Replace a full section of an axisymmetric part with a half section. Which line separates the halves?",
      "خط المحور الرفيع بيفصل الناحية اللي فيها القطاع عن الناحية اللي فيها المسقط الخارجي. ما تخترعش حافة سميكة مكان خط الفصل.": "Use the thin centerline between the sectioned half and the exterior half. Do not invent a thick edge at the division.",
      "تطبيق على الورق": "Drawing practice",
      "تمارين رسم": "Drawing exercises",
      "الفصل 6": "Chapter 6",
      "تنقّل بين الفصول": "Chapter navigation",
      "الفهرس": "Contents",
      "1. الأساسيات": "1. Basics",
      "2. الإنشاءات الهندسية": "2. Geometric constructions",
      "3. المساقط الأولى والثالثة": "3. First- and third-angle views",
      "4. المساقط المساعدة": "4. Auxiliary views",
      "5. استنتاج المسقط الثالث": "5. Constructing the missing third view",
      "6. القطاعات": "6. Sections",
      "7. الأبعاد والتفاوتات": "7. Dimensioning and tolerances",
      "8. الأيزومترك والمنظور والظل": "8. Isometric and pictorial views",
      "9. الهندسة الوصفية": "9. Descriptive geometry",
      "10. مساقط المجسمات": "10. Solid projections",
      "11. العمليات الهندسية": "11. Geometric operations",
      "12. القلاووظ والمثبتات": "12. Threads and fasteners",
      "13. التروس والكامات والسيور": "13. Gears, cams and belts",
      "14. رسم المنشآت المعدنية": "14. Steel structures drawing",
      "15. رسومات التصنيع والتجميع": "15. Working and assembly drawings",
      "16. مدخل للرسم بالحاسوب CAD": "16. Introduction to CAD",
      "17. المسرد": "17. Glossary",
      "الاختبار": "Quiz",
      "المشروع": "Capstone",
      "السابق: 5. استنتاج المسقط الثالث": "Previous: 5. Constructing the missing third view",
      "التالي: 7. الأبعاد والتفاوتات": "Next: 7. Dimensioning and tolerances",
      "السابق والتالي": "Previous and next"
    },
    "label": "الفصل 6"
  },
  "dimensions": {
    "nav": "<nav class=\"bt-course-nav\" aria-label=\"تنقّل بين الفصول\"><a class=\"bt-pill\" href=\".././\">الفهرس</a><a class=\"bt-pill\" href=\"../basics/\">1. الأساسيات</a><a class=\"bt-pill\" href=\"../constructions.html\">2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\"../projection/\">3. المساقط الأولى والثالثة</a><a class=\"bt-pill\" href=\"../auxiliary.html\">4. المساقط المساعدة</a><a class=\"bt-pill\" href=\"../third-view.html\">5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" href=\"../sections/\">6. القطاعات</a><a class=\"bt-pill\" href=\"../tolerances.html\" aria-current=\"page\">7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\"../pictorial.html\">8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\"../descriptive.html\">9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\"../solids.html\">10. مساقط المجسمات</a><a class=\"bt-pill\" href=\"../operations.html\">11. العمليات الهندسية</a><a class=\"bt-pill\" href=\"../fasteners.html\">12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\"../mechanisms.html\">13. التروس والكامات والسيور</a><a class=\"bt-pill\" href=\"../steel.html\">14. رسم المنشآت المعدنية</a><a class=\"bt-pill\" href=\"../assembly.html\">15. رسومات التصنيع والتجميع</a><a class=\"bt-pill\" href=\"../cad.html\">16. مدخل للرسم بالحاسوب CAD</a><a class=\"bt-pill\" href=\"../glossary.html\">17. المسرد</a><a class=\"bt-pill\" href=\"../practice/\">الاختبار</a><a class=\"bt-pill\" href=\"../studio.html\">المشروع</a></nav><p class=\"bt-companion\"><a class=\"bt-pill\" href=\"../tolerances.html\">ارجع للفصل 7: التفاوتات والتوافق والتشطيب</a></p>",
    "end": "<nav class=\"eng-next bt-course-end\" aria-label=\"السابق والتالي\"><a class=\"bt-pill\" rel=\"prev\" href=\"../sections/\">السابق: 6. القطاعات</a><a class=\"bt-pill\" rel=\"next\" href=\"../pictorial.html\">التالي: 8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\".././\">الفهرس</a></nav>",
    "exercise": "<section class=\"file-group bt-lesson\" aria-labelledby=\"drawing-exercises\"><p class=\"file-group-label\">تطبيق على الورق</p><h2 class=\"file-group-heading\" id=\"drawing-exercises\">تمارين رسم</h2><p class=\"file-paragraph\">ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.</p><article class=\"bt-draw\"><h3>تمرين 1</h3><p class=\"file-paragraph\">ارسم لوح ⁦80 × 32⁩ مم وثقبين Ø10 على محور عرضه عند 20 و60 مم من نفس الطرف. حط أبعاد من مرجع واحد بدل أبعاد سلسلة.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">قِس موقعي الثقبين من الحافة اليسار: 20 و60 مم. حط 16 مم من الحافة الطويلة للمحور المشترك. نداء واحد 2 × Ø10 يحدد الثقوب. أضف مقاس اللوح الكلي ⁦80 × 32⁩، من غير إضافة بُعد متكرر بين المركزين.</p><figure class=\"eng-fig bt-diagram\"><div class=\"eng-sheet\"><svg xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\" aria-hidden=\"true\" viewBox=\"-4 -8 378 161\"><rect class=\"f\" x=\"52\" y=\"32\" width=\"248\" height=\"100\"/><circle class=\"o\" cx=\"114\" cy=\"82\" r=\"14\"/><circle class=\"o\" cx=\"238\" cy=\"82\" r=\"14\"/><path class=\"c\" d=\"M40 82h272m-198-26v48m124-48v48\"/><path class=\"g\" d=\"M52 23V12m62 11V12m124 11V12m-186 5h186m-180-4-6 4 6 4m50-8 6 4-6 4m124-8 6 4-6 4\"/><text x=\"81\" y=\"13\" text-anchor=\"middle\">20</text><text x=\"173\" y=\"13\" text-anchor=\"middle\">60</text><text x=\"172\" y=\"115\" text-anchor=\"middle\">2 × Ø10</text></svg></div><figcaption class=\"file-caption\">اسكتش يبيّن مرجع موحّد للبعد الطولي؛ الأبعاد الكلية والعرضية لسه تتضاف.</figcaption></figure></details></article><article class=\"bt-draw\"><h3>تمرين 2</h3><p class=\"file-paragraph\">شطفة دائرية على ركن اللوح نصف قطرها 4 مم. حدّد إزاي تكتبها من غير خلط مع ثقب قطره 8 مم.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">استخدم سهم متجه للقوس وعلامة R4 على الركن المدور. استخدم Ø8 للثقب الدائري الكامل.</p></details></article></section>",
    "strings": {
      "ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.": "Draw on paper or in a drawing program, then open the solution and compare.",
      "تمرين 1": "Exercise 1",
      "ارسم لوح ⁦80 × 32⁩ مم وثقبين Ø10 على محور عرضه عند 20 و60 مم من نفس الطرف. حط أبعاد من مرجع واحد بدل أبعاد سلسلة.": "Draw an 80 × 32 mm plate with two Ø10 holes on the width centerline at 20 and 60 mm from one end. Use baseline dimensions instead of a chain.",
      "اظهر الحل": "Reveal solution",
      "قِس موقعي الثقبين من الحافة اليسار: 20 و60 مم. حط 16 مم من الحافة الطويلة للمحور المشترك. نداء واحد 2 × Ø10 يحدد الثقوب. أضف مقاس اللوح الكلي ⁦80 × 32⁩، من غير إضافة بُعد متكرر بين المركزين.": "Locate the centers at 20 and 60 mm from the left edge and 16 mm from the long edge. Use one 2 × Ø10 callout. Add 80 × 32 overall, without a redundant distance between centers.",
      "اسكتش يبيّن مرجع موحّد للبعد الطولي؛ الأبعاد الكلية والعرضية لسه تتضاف.": "Sketch showing a shared longitudinal baseline; add the overall and transverse dimensions.",
      "تمرين 2": "Exercise 2",
      "شطفة دائرية على ركن اللوح نصف قطرها 4 مم. حدّد إزاي تكتبها من غير خلط مع ثقب قطره 8 مم.": "Dimension a rounded plate corner with radius 4 mm and distinguish it from an 8 mm diameter hole.",
      "استخدم سهم متجه للقوس وعلامة R4 على الركن المدور. استخدم Ø8 للثقب الدائري الكامل.": "Use a leader to the arc marked R4 for the rounded corner; use Ø8 for the complete circular hole.",
      "تطبيق على الورق": "Drawing practice",
      "تمارين رسم": "Drawing exercises",
      "الفصل 7": "Chapter 7",
      "تنقّل بين الفصول": "Chapter navigation",
      "الفهرس": "Contents",
      "1. الأساسيات": "1. Basics",
      "2. الإنشاءات الهندسية": "2. Geometric constructions",
      "3. المساقط الأولى والثالثة": "3. First- and third-angle views",
      "4. المساقط المساعدة": "4. Auxiliary views",
      "5. استنتاج المسقط الثالث": "5. Constructing the missing third view",
      "6. القطاعات": "6. Sections",
      "7. الأبعاد والتفاوتات": "7. Dimensioning and tolerances",
      "8. الأيزومترك والمنظور والظل": "8. Isometric and pictorial views",
      "9. الهندسة الوصفية": "9. Descriptive geometry",
      "10. مساقط المجسمات": "10. Solid projections",
      "11. العمليات الهندسية": "11. Geometric operations",
      "12. القلاووظ والمثبتات": "12. Threads and fasteners",
      "13. التروس والكامات والسيور": "13. Gears, cams and belts",
      "14. رسم المنشآت المعدنية": "14. Steel structures drawing",
      "15. رسومات التصنيع والتجميع": "15. Working and assembly drawings",
      "16. مدخل للرسم بالحاسوب CAD": "16. Introduction to CAD",
      "17. المسرد": "17. Glossary",
      "الاختبار": "Quiz",
      "المشروع": "Capstone",
      "ارجع للفصل 7: التفاوتات والتوافق والتشطيب": "Return to chapter 7: Limits, fits and surface texture",
      "السابق: 6. القطاعات": "Previous: 6. Sections",
      "التالي: 8. الأيزومترك والمنظور والظل": "Next: 8. Isometric and pictorial views",
      "السابق والتالي": "Previous and next"
    },
    "label": "الفصل 7"
  },
  "intersections": {
    "nav": "<nav class=\"bt-course-nav\" aria-label=\"تنقّل بين الفصول\"><a class=\"bt-pill\" href=\".././\">الفهرس</a><a class=\"bt-pill\" href=\"../basics/\">1. الأساسيات</a><a class=\"bt-pill\" href=\"../constructions.html\">2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\"../projection/\">3. المساقط الأولى والثالثة</a><a class=\"bt-pill\" href=\"../auxiliary.html\">4. المساقط المساعدة</a><a class=\"bt-pill\" href=\"../third-view.html\">5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" href=\"../sections/\">6. القطاعات</a><a class=\"bt-pill\" href=\"../tolerances.html\">7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\"../pictorial.html\">8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\"../descriptive.html\">9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\"../solids.html\">10. مساقط المجسمات</a><a class=\"bt-pill\" href=\"../operations.html\" aria-current=\"page\">11. العمليات الهندسية</a><a class=\"bt-pill\" href=\"../fasteners.html\">12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\"../mechanisms.html\">13. التروس والكامات والسيور</a><a class=\"bt-pill\" href=\"../steel.html\">14. رسم المنشآت المعدنية</a><a class=\"bt-pill\" href=\"../assembly.html\">15. رسومات التصنيع والتجميع</a><a class=\"bt-pill\" href=\"../cad.html\">16. مدخل للرسم بالحاسوب CAD</a><a class=\"bt-pill\" href=\"../glossary.html\">17. المسرد</a><a class=\"bt-pill\" href=\"../practice/\">الاختبار</a><a class=\"bt-pill\" href=\"../studio.html\">المشروع</a></nav><p class=\"bt-companion\"><a class=\"bt-pill\" href=\"../operations.html\">ارجع للفصل 11: عمليات هندسية: تقاطعات وقطاعات وفرش</a></p>",
    "end": "<nav class=\"eng-next bt-course-end\" aria-label=\"السابق والتالي\"><a class=\"bt-pill\" rel=\"prev\" href=\"../solids.html\">السابق: 10. مساقط المجسمات</a><a class=\"bt-pill\" rel=\"next\" href=\"../fasteners.html\">التالي: 12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\".././\">الفهرس</a></nav>",
    "exercise": "<section class=\"file-group bt-lesson\" aria-labelledby=\"drawing-exercises\"><p class=\"file-group-label\">تطبيق على الورق</p><h2 class=\"file-group-heading\" id=\"drawing-exercises\">تمارين رسم</h2><p class=\"file-paragraph\">ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.</p><article class=\"bt-draw\"><h3>تمرين 1</h3><p class=\"file-paragraph\">افرش السطح الجانبي لأسطوانة قائمة Ø40 مم وارتفاع 30 مم. قسّم الفرش 12 جزءًا متساويًا ومن غير سماح لحام.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">مستطيل مقاسه 30 مم × ‏40π مم، حوالي 125.66 مم طولًا. المسافة بين المولدات ⁦125.66 ÷ 12⁩ ≈ 10.47 مم. الجانبين عند بداية ونهاية المستطيل هما نفس خط الوصل بعد اللف.</p><figure class=\"eng-fig bt-diagram\"><div class=\"eng-sheet\"><svg xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\" aria-hidden=\"true\" viewBox=\"-4 -8 378 159\"><rect class=\"o\" x=\"33\" y=\"27\" width=\"303\" height=\"72.34\"/><path class=\"g\" d=\"M58.25 27v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34m25.25-72.34v72.34\"/><path class=\"g\" d=\"M33 134h303m-303-7v13m303-13v13\"/><text x=\"185\" y=\"130\" text-anchor=\"middle\">40π</text><text x=\"342\" y=\"68\">30</text></svg></div><figcaption class=\"file-caption\">فرش 12 جزءًا، مش شامل الأغطية الدائرية.</figcaption></figure></details></article><article class=\"bt-draw\"><h3>تمرين 2</h3><p class=\"file-paragraph\">أسطوانة انقطعت بمستوى مائل. على فرشها، ليه خط القطع مش خط مستقيم؟ واختار نقط تنقلها.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">ارتفاع نقطة القطع بيتغير حسب مكان المولد حوالين المحيط. انقل الارتفاع عند كل مولد من المسقط اللي يبيّن الارتفاع الحقيقي إلى موضعه على الفرش، ووصل النقط بمنحنى. ضيف نقط عند القمة والقاع لو التقسيم مش معدّي بيهم.</p></details></article></section>",
    "strings": {
      "ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.": "Draw on paper or in a drawing program, then open the solution and compare.",
      "تمرين 1": "Exercise 1",
      "افرش السطح الجانبي لأسطوانة قائمة Ø40 مم وارتفاع 30 مم. قسّم الفرش 12 جزءًا متساويًا ومن غير سماح لحام.": "Develop the curved surface of a Ø40 mm right circular cylinder 30 mm high. Divide it into 12 equal parts with no seam allowance.",
      "اظهر الحل": "Reveal solution",
      "مستطيل مقاسه 30 مم × ‏40π مم، حوالي 125.66 مم طولًا. المسافة بين المولدات ⁦125.66 ÷ 12⁩ ≈ 10.47 مم. الجانبين عند بداية ونهاية المستطيل هما نفس خط الوصل بعد اللف.": "Use a 30 mm × 40π mm rectangle, about 125.66 mm long. Space generators at 125.66 ÷ 12 ≈ 10.47 mm. The first and last edges meet at the seam when rolled.",
      "فرش 12 جزءًا، مش شامل الأغطية الدائرية.": "Development in 12 divisions, excluding circular ends.",
      "تمرين 2": "Exercise 2",
      "أسطوانة انقطعت بمستوى مائل. على فرشها، ليه خط القطع مش خط مستقيم؟ واختار نقط تنقلها.": "A cylinder is cut by an oblique plane. Why is its cut edge not straight in the development? Choose points to transfer.",
      "ارتفاع نقطة القطع بيتغير حسب مكان المولد حوالين المحيط. انقل الارتفاع عند كل مولد من المسقط اللي يبيّن الارتفاع الحقيقي إلى موضعه على الفرش، ووصل النقط بمنحنى. ضيف نقط عند القمة والقاع لو التقسيم مش معدّي بيهم.": "The cut height varies around the cylinder. Transfer the true height at each generator from the appropriate view to its developed location, then join the points smoothly. Add points at the high and low locations if the divisions miss them.",
      "تطبيق على الورق": "Drawing practice",
      "تمارين رسم": "Drawing exercises",
      "الفصل 11": "Chapter 11",
      "تنقّل بين الفصول": "Chapter navigation",
      "الفهرس": "Contents",
      "1. الأساسيات": "1. Basics",
      "2. الإنشاءات الهندسية": "2. Geometric constructions",
      "3. المساقط الأولى والثالثة": "3. First- and third-angle views",
      "4. المساقط المساعدة": "4. Auxiliary views",
      "5. استنتاج المسقط الثالث": "5. Constructing the missing third view",
      "6. القطاعات": "6. Sections",
      "7. الأبعاد والتفاوتات": "7. Dimensioning and tolerances",
      "8. الأيزومترك والمنظور والظل": "8. Isometric and pictorial views",
      "9. الهندسة الوصفية": "9. Descriptive geometry",
      "10. مساقط المجسمات": "10. Solid projections",
      "11. العمليات الهندسية": "11. Geometric operations",
      "12. القلاووظ والمثبتات": "12. Threads and fasteners",
      "13. التروس والكامات والسيور": "13. Gears, cams and belts",
      "14. رسم المنشآت المعدنية": "14. Steel structures drawing",
      "15. رسومات التصنيع والتجميع": "15. Working and assembly drawings",
      "16. مدخل للرسم بالحاسوب CAD": "16. Introduction to CAD",
      "17. المسرد": "17. Glossary",
      "الاختبار": "Quiz",
      "المشروع": "Capstone",
      "ارجع للفصل 11: عمليات هندسية: تقاطعات وقطاعات وفرش": "Return to chapter 11: Geometric operations: intersections, sections and developments",
      "السابق: 10. مساقط المجسمات": "Previous: 10. Solid projections",
      "التالي: 12. القلاووظ والمثبتات": "Next: 12. Threads and fasteners",
      "السابق والتالي": "Previous and next"
    },
    "label": "الفصل 11"
  },
  "practice": {
    "nav": "<nav class=\"bt-course-nav\" aria-label=\"تنقّل بين الفصول\"><a class=\"bt-pill\" href=\".././\">الفهرس</a><a class=\"bt-pill\" href=\"../basics/\">1. الأساسيات</a><a class=\"bt-pill\" href=\"../constructions.html\">2. الإنشاءات الهندسية</a><a class=\"bt-pill\" href=\"../projection/\">3. المساقط الأولى والثالثة</a><a class=\"bt-pill\" href=\"../auxiliary.html\">4. المساقط المساعدة</a><a class=\"bt-pill\" href=\"../third-view.html\">5. استنتاج المسقط الثالث</a><a class=\"bt-pill\" href=\"../sections/\">6. القطاعات</a><a class=\"bt-pill\" href=\"../tolerances.html\">7. الأبعاد والتفاوتات</a><a class=\"bt-pill\" href=\"../pictorial.html\">8. الأيزومترك والمنظور والظل</a><a class=\"bt-pill\" href=\"../descriptive.html\">9. الهندسة الوصفية</a><a class=\"bt-pill\" href=\"../solids.html\">10. مساقط المجسمات</a><a class=\"bt-pill\" href=\"../operations.html\">11. العمليات الهندسية</a><a class=\"bt-pill\" href=\"../fasteners.html\">12. القلاووظ والمثبتات</a><a class=\"bt-pill\" href=\"../mechanisms.html\">13. التروس والكامات والسيور</a><a class=\"bt-pill\" href=\"../steel.html\">14. رسم المنشآت المعدنية</a><a class=\"bt-pill\" href=\"../assembly.html\">15. رسومات التصنيع والتجميع</a><a class=\"bt-pill\" href=\"../cad.html\">16. مدخل للرسم بالحاسوب CAD</a><a class=\"bt-pill\" href=\"../glossary.html\">17. المسرد</a><a class=\"bt-pill\" href=\"../practice/\" aria-current=\"page\">الاختبار</a><a class=\"bt-pill\" href=\"../studio.html\">المشروع</a></nav>",
    "end": "<nav class=\"eng-next bt-course-end\" aria-label=\"السابق والتالي\"><a class=\"bt-pill\" rel=\"prev\" href=\"../glossary.html\">السابق: 17. المسرد</a><a class=\"bt-pill\" rel=\"next\" href=\"../studio.html\">التالي: المشروع</a><a class=\"bt-pill\" href=\".././\">الفهرس</a></nav>",
    "exercise": "<section class=\"file-group bt-lesson\" aria-labelledby=\"drawing-exercises\"><p class=\"file-group-label\">تطبيق على الورق</p><h2 class=\"file-group-heading\" id=\"drawing-exercises\">تمارين رسم</h2><p class=\"file-paragraph\">ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.</p><article class=\"bt-draw\"><h3>تمرين 1</h3><p class=\"file-paragraph\">من غير ما ترجع للاختيارات، اسكتش كتلة ⁦80 × 32 × 6⁩ بالثقبين من تمرين الأبعاد. حدّد أي خط مناظر الطرف هتخليه مخفي.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">في منظر الوجه الثقبين دايرتين ظاهرتين. في منظر من حافة طويلة، كل ثقب يظهر كزوج خطوط مخفية بمسافة 10 مم بينهما تخترق عرض السمك في الرسم، مع محور الثقب لو محتاجه.</p></details></article><article class=\"bt-draw\"><h3>تمرين 2</h3><p class=\"file-paragraph\">اختار من المساقط اللي رسمتها واحد تزود فيه قطاع يوضح إن الثقب نافذ. ارسم خط القطع واكتب رمزه.</p><details><summary>اظهر الحل</summary><p class=\"file-paragraph\">ارسم خط قطع يمر بمراكز الثقبين في منظر الوجه واتجاه نظرك بسهمين. سمّيه A–A. القطاع يبيّن القطر المقطوع كفراغ وتهشير اللوح فقط.</p><figure class=\"eng-fig bt-diagram\"><div class=\"eng-sheet\"><svg xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\" aria-hidden=\"true\" viewBox=\"-4 -8 378 200\"><defs><pattern id=\"exh\" width=\"9\" height=\"9\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><path class=\"g\" d=\"M0 0v9\"/></pattern></defs><path class=\"o\" d=\"M47 20h204v34H47zm0 102h204v34H47zM47 54v68m204-68v68\"/><path d=\"M47 20h204v34H47zm0 102h204v34H47z\" fill=\"url(#exh)\"/><path class=\"c\" d=\"M31 88h237\"/><text x=\"147\" y=\"177\" text-anchor=\"middle\">A–A</text></svg></div><figcaption class=\"file-caption\">اتعامل مع الشكل كمرجع للفرق بين المادة والفراغ، مش كحل لأبعاد اللوح.</figcaption></figure></details></article></section>",
    "strings": {
      "ارسم على ورقة أو في برنامج رسم، وبعدها افتح الحل وقارنه برسمك.": "Draw on paper or in a drawing program, then open the solution and compare.",
      "تمرين 1": "Exercise 1",
      "من غير ما ترجع للاختيارات، اسكتش كتلة ⁦80 × 32 × 6⁩ بالثقبين من تمرين الأبعاد. حدّد أي خط مناظر الطرف هتخليه مخفي.": "Without using the quiz choices, sketch the 80 × 32 × 6 plate from the dimensioning exercise. Choose the hidden lines in the edge view.",
      "اظهر الحل": "Reveal solution",
      "في منظر الوجه الثقبين دايرتين ظاهرتين. في منظر من حافة طويلة، كل ثقب يظهر كزوج خطوط مخفية بمسافة 10 مم بينهما تخترق عرض السمك في الرسم، مع محور الثقب لو محتاجه.": "The face view shows two visible circles. In a view from a long edge, each bore gives two hidden lines 10 mm apart across the drawn thickness, plus a centerline if useful.",
      "تمرين 2": "Exercise 2",
      "اختار من المساقط اللي رسمتها واحد تزود فيه قطاع يوضح إن الثقب نافذ. ارسم خط القطع واكتب رمزه.": "Choose a view to show by section that the hole is through. Sketch the cutting plane and label it.",
      "ارسم خط قطع يمر بمراكز الثقبين في منظر الوجه واتجاه نظرك بسهمين. سمّيه A–A. القطاع يبيّن القطر المقطوع كفراغ وتهشير اللوح فقط.": "Run the cutting plane through both hole centers on the face view, add viewing arrows and label it A–A. The section shows the bores as gaps and hatches only the plate.",
      "اتعامل مع الشكل كمرجع للفرق بين المادة والفراغ، مش كحل لأبعاد اللوح.": "Use this as a reference for material versus void, not as the dimensioned plate solution.",
      "تطبيق على الورق": "Drawing practice",
      "تمارين رسم": "Drawing exercises",
      "اختبار المراجعة": "Review quiz",
      "تنقّل بين الفصول": "Chapter navigation",
      "الفهرس": "Contents",
      "1. الأساسيات": "1. Basics",
      "2. الإنشاءات الهندسية": "2. Geometric constructions",
      "3. المساقط الأولى والثالثة": "3. First- and third-angle views",
      "4. المساقط المساعدة": "4. Auxiliary views",
      "5. استنتاج المسقط الثالث": "5. Constructing the missing third view",
      "6. القطاعات": "6. Sections",
      "7. الأبعاد والتفاوتات": "7. Dimensioning and tolerances",
      "8. الأيزومترك والمنظور والظل": "8. Isometric and pictorial views",
      "9. الهندسة الوصفية": "9. Descriptive geometry",
      "10. مساقط المجسمات": "10. Solid projections",
      "11. العمليات الهندسية": "11. Geometric operations",
      "12. القلاووظ والمثبتات": "12. Threads and fasteners",
      "13. التروس والكامات والسيور": "13. Gears, cams and belts",
      "14. رسم المنشآت المعدنية": "14. Steel structures drawing",
      "15. رسومات التصنيع والتجميع": "15. Working and assembly drawings",
      "16. مدخل للرسم بالحاسوب CAD": "16. Introduction to CAD",
      "17. المسرد": "17. Glossary",
      "الاختبار": "Quiz",
      "المشروع": "Capstone",
      "السابق: 17. المسرد": "Previous: 17. Glossary",
      "التالي: المشروع": "Next: Capstone",
      "السابق والتالي": "Previous and next"
    },
    "label": "اختبار المراجعة"
  }
};
    if (!Object.prototype.hasOwnProperty.call(lessons, slug)) return;
    var lesson = lessons[slug];
    Object.assign(window.BT_I18N.strings, lesson.strings);
    var css = document.createElement('style');
    css.textContent = "/* bintago curriculum, shared drawing and exercise styles */\n.bt-lesson{scroll-margin-top:1rem}.bt-lesson .file-paragraph{margin-block:14px; max-width:72ch;}.bt-lesson .file-numbered{display:grid;gap:.75rem;}.bt-course-nav{display:flex;flex-wrap:wrap;gap:.45rem;align-items:start}.bt-course-nav .bt-pill{white-space:normal;min-height:40px;display:inline-flex;align-items:center;line-height:1.5}.bt-course-nav [aria-current=page]{font-weight:700;background:var(--bt-wash);color:var(--bt-accent)}.bt-module-intro .bt-hero-title{margin-block:1rem;}.bt-module-intro .bt-hero-sub{margin-block:0;}.bt-diagram{max-inline-size:550px}.bt-diagram svg{direction:ltr}.bt-diagram svg text{direction:ltr;unicode-bidi:isolate;fill:var(--bt-ink);font-size:14px;}.bt-diagram .o,.bt-diagram .g,.bt-diagram .h,.bt-diagram .c,.bt-diagram .m,.bt-diagram .f{fill:none;stroke:var(--bt-ink);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}.bt-diagram .g{stroke:var(--bt-ink-2);stroke-width:1;}.bt-diagram .h{stroke-width:1.2;stroke-dasharray:5 4}.bt-diagram .c{stroke:var(--bt-accent);stroke-width:1;stroke-dasharray:11 4 2 4}.bt-diagram .m{stroke:var(--bt-accent);stroke-width:2}.bt-diagram .f{fill:var(--bt-wash)}.bt-diagram .warm{fill:var(--bt-brass);fill-opacity:.3;stroke:var(--bt-ink);stroke-width:1.5}.bt-draw{border:1px solid var(--bt-rule);border-radius:14px;padding:1rem;margin-block:1rem;}.bt-draw summary{color:var(--bt-accent);cursor:pointer;font-weight:700;line-height:1.7;min-height:36px}.bt-draw h3{font-size:1.1rem;line-height:1.6;margin:0;}.bt-draw details[open]{border-top:1px solid var(--bt-rule);padding-top:.5rem;}.bt-draw details .file-paragraph{color:var(--bt-ink);}.bt-note{padding:.85rem 1rem;border-inline-start:3px solid var(--bt-brass);background:var(--bt-wash);border-radius:6px;}.bt-course-references{display:grid;gap:.5rem;padding-inline-start:1.25rem;}.bt-course-references a{text-decoration:underline;color:var(--bt-accent);overflow-wrap:anywhere;}.bt-gloss{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:.75rem;margin:0}.bt-gloss div{border:1px solid var(--bt-rule);padding:.75rem;border-radius:10px}.bt-gloss dt{font-weight:700;color:var(--bt-accent)}.bt-gloss dd{margin:0;color:var(--bt-ink-2);overflow-wrap:anywhere}.bt-gloss dd span{display:block}.bt-project-list a{color:var(--bt-accent)}\n.bt-course-nav .bt-pill{font-size:12px;text-decoration:none}.bt-course-nav a:focus-visible,.bt-course-end a:focus-visible,.bt-course-references a:focus-visible{outline:2px solid var(--bt-accent);outline-offset:2px}.bt-course-end .bt-pill{box-sizing:border-box;white-space:normal;text-decoration:none;max-inline-size:100%;overflow-wrap:anywhere;min-inline-size:0}.bt-course-end{align-items:flex-start}.bt-lesson .eng-fig .file-caption{color:var(--bt-ink-2)}.bt-bom{border-collapse:collapse;width:min(100%,530px);background:var(--bt-paper);font-size:clamp(12px,2.9vw,16px)}.bt-bom th,.bt-bom td{border:1px solid var(--bt-rule);padding:.5rem;text-align:start}.bt-bom caption{font-weight:700;text-align:start;margin-block:1rem .5rem}.bt-module-number{color:var(--bt-accent);font-weight:650;font-size:.85rem}.bt-course-nav a{max-inline-size:100%;overflow-wrap:anywhere}.bt-course-nav a[aria-current=page]{border-color:var(--bt-accent)}@media (max-width:600px){.bt-course-nav .bt-pill{min-block-size:36px;padding:.25rem .62rem}.bt-course-nav{gap:.35rem}}\n.bt-companion{margin:0}.bt-companion .bt-pill{display:inline-block;box-sizing:border-box;max-width:100%;white-space:normal;text-decoration:none}.bt-grade{margin-block:1rem;max-inline-size:550px}.bt-grade fieldset{border:1px solid var(--bt-rule);border-radius:14px;display:grid;gap:.7rem;padding:1rem;min-inline-size:0}.bt-grade legend{font-weight:750;padding:.25rem}.bt-grade label{display:grid;gap:.3rem}.bt-grade input{box-sizing:border-box;inline-size:min(120px,100%);border:1px solid var(--bt-rule);border-radius:7px;background:var(--bt-paper);color:var(--bt-ink);font:inherit;padding:.35rem .5rem}.bt-grade input[aria-invalid=false]{border-color:var(--bt-accent);outline:1px solid var(--bt-accent)}.bt-grade input[aria-invalid=true]{border-color:#bb5852;outline:1px solid #bb5852}.bt-grade output{min-block-size:1.3em;color:var(--bt-ink);font-weight:700}.bt-grade button{justify-self:start;color:var(--bt-accent);cursor:pointer}\n";
    document.head.appendChild(css);
    strip.insertAdjacentHTML('afterend', lesson.nav);
    strip.remove();
    var chapterLabel = document.querySelector('.file-group-label');
    if (chapterLabel) chapterLabel.textContent = lesson.label;
    var pager = document.querySelector('.eng-next');
    if (pager) {
        pager.insertAdjacentHTML('beforebegin', lesson.exercise + lesson.end);
        pager.remove();
    }
})();
// bintago app: theme (light/dark) and language (Arabic/English) switching.
// Static, no dependencies, no network. Choice is remembered per device.
(function () {
    var root = document.documentElement;
    var D = window.BT_I18N || { strings: {}, attrs: {}, ui: {} };
    var KEY_THEME = 'bt-theme';
    var KEY_LANG = 'bt-lang';
    var THEME_COLOR = { light: '#faf7f1', dark: '#131211' };

    var textOriginals = new WeakMap();
    var attrOriginals = new WeakMap();
    var titleOriginal = null;
    var themeBtn = null;
    var langBtn = null;

    function read(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, value); } catch (e) {}
    }
    function lang() { return root.getAttribute('data-lang') === 'en' ? 'en' : 'ar'; }
    function theme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

    // UI strings that are not page text (quiz scoring, control labels)
    function ui(key) {
        var entry = D.ui && D.ui[key];
        if (!entry) return '';
        return entry[lang()] || entry.ar || '';
    }

    function lookup(key) {
        if (!key) return undefined;
        if (D.attrs && Object.prototype.hasOwnProperty.call(D.attrs, key)) return D.attrs[key];
        if (D.strings && Object.prototype.hasOwnProperty.call(D.strings, key)) return D.strings[key];
        return undefined;
    }

    function translate(langNow) {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
            var raw = textOriginals.has(node) ? textOriginals.get(node) : node.nodeValue;
            if (!raw) continue;
            var key = raw.trim();
            var en = D.strings && D.strings[key];
            if (en === undefined) continue;
            if (!textOriginals.has(node)) textOriginals.set(node, raw);
            if (langNow === 'en') {
                var lead = raw.match(/^\s*/)[0];
                var trail = raw.match(/\s*$/)[0];
                node.nodeValue = lead + en + trail;
            } else {
                node.nodeValue = raw;
            }
        }

        var elements = document.querySelectorAll('[aria-label], [title], [alt], meta[content]');
        for (var i = 0; i < elements.length; i++) {
            var el = elements[i];
            var store = attrOriginals.get(el);
            for (var a = 0; a < el.attributes.length; a++) {
                var name = el.attributes[a].name;
                if (name !== 'aria-label' && name !== 'title' && name !== 'alt' && name !== 'content') continue;
                var current = el.getAttribute(name);
                var original = store && store[name] !== undefined ? store[name] : current;
                var english = lookup(original ? original.trim() : '');
                if (english === undefined) continue;
                if (!store) { store = {}; attrOriginals.set(el, store); }
                if (store[name] === undefined) store[name] = original;
                el.setAttribute(name, langNow === 'en' ? english : original);
            }
        }

        var titleEl = document.querySelector('title');
        if (titleEl) {
            if (titleOriginal === null) titleOriginal = titleEl.textContent;
            var tEn = D.strings && D.strings[titleOriginal.trim()];
            if (tEn !== undefined) titleEl.textContent = langNow === 'en' ? tEn : titleOriginal;
        }
    }

    function applyLang(langNow, save) {
        root.setAttribute('data-lang', langNow);
        root.setAttribute('lang', langNow);
        root.setAttribute('dir', langNow === 'en' ? 'ltr' : 'rtl');
        var main = document.querySelector('main');
        if (main) {
            main.setAttribute('dir', langNow === 'en' ? 'ltr' : 'rtl');
            main.setAttribute('lang', langNow);
        }
        translate(langNow);
        if (save) write(KEY_LANG, langNow);
        syncControls();
        document.dispatchEvent(new CustomEvent('bt:langchange', { detail: { lang: langNow } }));
    }

    function applyTheme(themeNow, save) {
        root.setAttribute('data-theme', themeNow);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', THEME_COLOR[themeNow] || THEME_COLOR.light);
        if (save) write(KEY_THEME, themeNow);
        syncControls();
    }

    var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
    var ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>';

    function buildControls() {
        var mast = document.querySelector('.bt-mast');
        if (!mast || mast.querySelector('.bt-tools')) return;
        var wrap = document.createElement('div');
        wrap.className = 'bt-tools';

        themeBtn = document.createElement('button');
        themeBtn.type = 'button';
        themeBtn.className = 'bt-tool';
        themeBtn.setAttribute('data-bt-theme', '');
        themeBtn.innerHTML = '<span class="bt-tool-icon" aria-hidden="true"></span><span class="bt-tool-text"></span>';

        langBtn = document.createElement('button');
        langBtn.type = 'button';
        langBtn.className = 'bt-tool';
        langBtn.setAttribute('data-bt-lang', '');
        langBtn.innerHTML = '<span class="bt-tool-text"></span>';

        themeBtn.addEventListener('click', function () {
            applyTheme(theme() === 'dark' ? 'light' : 'dark', true);
        });
        langBtn.addEventListener('click', function () {
            applyLang(lang() === 'en' ? 'ar' : 'en', true);
        });

        wrap.appendChild(themeBtn);
        wrap.appendChild(langBtn);
        mast.appendChild(wrap);
    }

    function syncControls() {
        if (!themeBtn || !langBtn) return;
        var isDark = theme() === 'dark';
        var icon = themeBtn.querySelector('.bt-tool-icon');
        var label = themeBtn.querySelector('.bt-tool-text');
        var themeLabel = ui(isDark ? 'themeToLight' : 'themeToDark');
        if (icon) icon.innerHTML = isDark ? ICON_SUN : ICON_MOON;
        if (label) label.textContent = themeLabel;
        themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        themeBtn.setAttribute('title', themeLabel);
        themeBtn.setAttribute('aria-label', themeLabel);

        var langLabel = ui('langLabel');
        var langText = langBtn.querySelector('.bt-tool-text');
        if (langText) langText.textContent = ui('langSwitch');
        langBtn.setAttribute('title', langLabel);
        langBtn.setAttribute('aria-label', langLabel);
    }

    function init() {
        applyTheme(theme(), false);
        buildControls();
        applyLang(lang(), false);
    }

    // Loaded at the end of <body>: the page content is parsed, so apply before first paint.
    if (document.body) {
        init();
    } else {
        document.addEventListener('DOMContentLoaded', init);
    }
})();

/* =========================================================
   Motion layer — reading-first animation for bintago
   Opt-in: nothing happens when the reader prefers reduced motion,
   when the browser lacks IntersectionObserver, or without JS. The
   static page is unchanged in all three cases.
   ========================================================= */
(function () {
    var root = document.documentElement;
    var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (!root || (reduce && reduce.matches)) return;
    if (!('IntersectionObserver' in window) || !window.requestAnimationFrame) return;
    if (!document.body) return;

    var body = document.body;
    root.classList.add('bt-motion');

    /* ---------- reveal blocks on scroll ---------- */
    var BLOCKS = [
        '.file-group-label',
        '.file-group-heading',
        '.bt-lesson h3',
        '.bt-lesson .file-paragraph',
        '.file-group > .file-p',
        '.file-callout',
        '.file-steps',
        '.file-numbered',
        '.file-bullets',
        '.bt-draw',
        '.bt-mcq',
        '.bt-grade',
        '.bt-bom',
        '.bt-gloss > div',
        '.eng-q',
        '.eng-index-link'
    ].join(',');

    var blocks = Array.prototype.slice.call(document.querySelectorAll(BLOCKS));
    var pending = [];

    function reveal(el) {
        if (el.classList.contains('is-shown')) return;
        el.classList.add('is-shown');
        // belt and braces: once the fade has had time to finish, drop the
        // hidden state for good so nothing can stay invisible
        window.setTimeout(function () {
            if (el.hasAttribute('data-bt-in')) el.removeAttribute('data-bt-in');
        }, 1200);
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            revealNow(entry.target);
        });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });

    function revealNow(el, instant) {
        if (instant) el.removeAttribute('data-bt-in');
        reveal(el);
        observer.unobserve(el);
        var at = pending.indexOf(el);
        if (at > -1) pending.splice(at, 1);
    }

    var fold = window.innerHeight * 0.92;
    blocks.forEach(function (el) {
        // Never hide what the reader is already looking at: the first
        // screen is plain, motion starts below the fold.
        var box = el.getBoundingClientRect();
        if (box.top < fold) { el.classList.add('is-shown'); return; }
        if (!el.parentNode) return;
        // stagger siblings inside one section, capped so nothing waits long
        var index = 0;
        var sib = el.previousElementSibling;
        while (sib) {
            if (sib.hasAttribute('data-bt-in')) index += 1;
            sib = sib.previousElementSibling;
        }
        el.style.setProperty('--bt-delay', Math.min(index * 45, 220) + 'ms');
        el.setAttribute('data-bt-in', '');
        pending.push(el);
        observer.observe(el);
    });

    /* ---------- reading progress ---------- */
    var bar = document.createElement('div');
    bar.className = 'bt-progress';
    bar.setAttribute('aria-hidden', 'true');
    var barHost = document.querySelector('.file-card') || body;   // inherits the theme accent
    barHost.appendChild(bar);

    var ticking = false;
    function paintProgress() {
        ticking = false;
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var y = window.pageYOffset || doc.scrollTop || 0;
        var ratio = max > 40 ? Math.min(1, Math.max(0, y / max)) : 0;
        bar.style.transform = 'scaleX(' + ratio + ')';
        if (y > 24 && max > window.innerHeight * 0.7) bar.classList.add('is-live');
        else bar.classList.remove('is-live');
    }
    function requestProgress() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(paintProgress);
    }
    window.addEventListener('scroll', requestProgress, { passive: true });
    window.addEventListener('resize', requestProgress, { passive: true });
    paintProgress();

    /* ---------- figures plot themselves ---------- */
    var PHASE = { f: 0, warm: 0, o: 1, m: 2, c: 3, g: 4, h: 5 };
    var PHASE_START = [0, 90, 380, 520, 620, 700, 780];
    var plotted = [];

    function clearDash(el) {
        el.style.strokeDasharray = '';
        el.style.strokeDashoffset = '';
    }

    function plotFigure(fig) {
        var svg = fig.querySelector('svg');
        if (!svg) { fig.classList.add('is-plotted'); return; }
        if (typeof svg.animate !== 'function') {   // no Web Animations: show it whole
            fig.classList.add('is-plotted');
            return;
        }
        try {
        var nodes = Array.prototype.slice.call(
            svg.querySelectorAll('path,line,polyline,polygon,circle,rect,ellipse,text')
        );
        if (!nodes.length) { fig.classList.add('is-plotted'); return; }
        var scale = nodes.length > 40 ? 0.55 : 1;
        var count = {};
        var longest = 0;

        nodes.forEach(function (el) {
          try {
            var tag = el.tagName.toLowerCase();
            var cls = (el.getAttribute('class') || '').trim();
            var phase = tag === 'text' ? 6 : (PHASE.hasOwnProperty(cls) ? PHASE[cls] : 1);
            count[phase] = (count[phase] || 0) + 1;
            var delay = (PHASE_START[phase] * scale) + Math.min((count[phase] - 1) * 14, 170);
            var dashed = cls === 'h' || cls === 'c';
            var drawable = !dashed && tag !== 'text' && tag !== 'g';
            var length = 0;
            if (drawable) {
                try { length = el.getTotalLength(); } catch (e) { length = 0; }
            }

            if (drawable && length > 6) {
                var dur = Math.min(Math.max(length * 3.2, 220), 700);
                longest = Math.max(longest, delay + dur);
                el.style.strokeDasharray = length + ' ' + length;
                el.style.strokeDashoffset = length;
                plotted.push(el);
                var anim = el.animate(
                    [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
                    { duration: dur, delay: delay, easing: 'ease-in-out', fill: 'backwards' }
                );
                anim.onfinish = function () { clearDash(el); };
            } else {
                var fadeDur = tag === 'text' ? 320 : 260;
                longest = Math.max(longest, delay + fadeDur);
                el.animate(
                    [{ opacity: 0 }, { opacity: 1 }],
                    { duration: fadeDur, delay: delay, easing: 'ease-out', fill: 'backwards' }
                );
            }
          } catch (err) {
            clearDash(el);          // never leave a line half-drawn
            el.style.opacity = '';
          }
        });

        window.setTimeout(function () {
            fig.classList.add('is-plotted');
        }, Math.max(240, longest - 180));
        } catch (e) {
            fig.classList.add('is-plotted');
        }
    }

    var figs = Array.prototype.slice.call(document.querySelectorAll('.eng-fig svg'));
    var figPending = [];
    var figObserver = null;
    if (figs.length) {
        figObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var fig = entry.target.closest ? entry.target.closest('.eng-fig') : null;
                figObserver.unobserve(entry.target);
                if (!fig) return;
                var at = figPending.indexOf(fig);
                if (at > -1) figPending.splice(at, 1);
                plotFigure(fig);
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
        figs.forEach(function (svg) {
            var fig = svg.closest ? svg.closest('.eng-fig') : null;
            if (!fig) return;
            var box = fig.getBoundingClientRect();
            if (box.top < window.innerHeight * 0.94 && box.bottom > 0) {
                plotFigure(fig);   // already on screen: plot at once, no waiting
                return;
            }
            fig.setAttribute('data-bt-plot', '');
            figPending.push(fig);
            figObserver.observe(svg);
        });
    }

    /* ---------- safety net ----------
       A fast flick can carry a block past the viewport between two
       frames, so nothing is left invisible: whatever is at or above
       the fold gets revealed on the next frame of scrolling. */
    var sweepTicking = false;
    function sweep() {
        sweepTicking = false;
        var limit = window.innerHeight * 0.98;
        for (var i = pending.length - 1; i >= 0; i--) {
            var el = pending[i];
            if (!el.isConnected) { pending.splice(i, 1); observer.unobserve(el); continue; }
            var box = el.getBoundingClientRect();
            // already scrolled past: show it at once, no half-played fade
            if (box.top < limit) revealNow(el, box.bottom < 0);
        }
        for (var j = figPending.length - 1; j >= 0; j--) {
            var fig = figPending[j];
            var box = fig.getBoundingClientRect();
            if (box.top >= window.innerHeight) continue;
            figPending.splice(j, 1);
            if (figObserver) figObserver.unobserve(fig.querySelector('svg') || fig);
            if (box.bottom < 0) fig.classList.add('is-plotted');   // scrolled past: show it complete
            else plotFigure(fig);
        }
    }
    function onSweepScroll() {
        if (sweepTicking) return;
        sweepTicking = true;
        window.requestAnimationFrame(sweep);
    }
    window.addEventListener('scroll', onSweepScroll, { passive: true });

    /* ---------- solution panels open smoothly ---------- */
    Array.prototype.slice.call(document.querySelectorAll('details')).forEach(function (d) {
        var summary = d.querySelector('summary');
        if (!summary || summary.parentNode !== d) return;
        d.setAttribute('data-bt-open', '');
        var busy = false;
        summary.addEventListener('click', function (event) {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            if (busy) return;
            busy = true;
            var opening = !d.open;
            var from = d.getBoundingClientRect().height;
            var to;
            if (opening) {
                d.open = true;
                to = d.getBoundingClientRect().height;
            } else {
                d.open = false;
                to = d.getBoundingClientRect().height;   // closed height, measured without painting
                d.open = true;
            }
            var anim = d.animate(
                [{ height: from + 'px' }, { height: to + 'px' }],
                { duration: 300, easing: 'cubic-bezier(.22,.68,.32,1)' }
            );
            function finish() {
                busy = false;
                d.style.height = '';
                if (!opening) d.open = false;
                anim.onfinish = anim.oncancel = null;
            }
            anim.onfinish = finish;
            anim.oncancel = finish;
        });
    });

    /* ---------- reduced motion turned on mid-session ---------- */
    function settle() {
        root.classList.remove('bt-motion');
        bar.remove();
        Array.prototype.forEach.call(document.querySelectorAll('[data-bt-in]'), function (el) {
            el.classList.add('is-shown');
        });
        Array.prototype.forEach.call(document.querySelectorAll('.eng-fig'), function (fig) {
            fig.classList.add('is-plotted');
        });
        plotted.forEach(function (el) {
            try { el.getAnimations().forEach(function (a) { a.cancel(); }); } catch (e) {}
            clearDash(el);
        });
        Array.prototype.forEach.call(document.querySelectorAll('details'), function (d) {
            d.style.height = '';
        });
        if (observer) observer.disconnect();
    }
    if (reduce && reduce.addEventListener) {
        reduce.addEventListener('change', function (event) {
            if (event.matches) settle();
        });
    }
})();

/* bintago accounts: the Supabase project behind sign-in and progress.
   The publishable key is meant to sit in the page: it only reaches what the
   database policies allow, and every table is behind row level security. */
window.BT_SUPABASE = {
    url: "https://rfiqqgaefqtrhsxmmvfc.supabase.co",
    key: "sb_publishable_9fDTNF5gi9-62rz8Yo_0Lw_vdbSv-wm"
};

/* bintago accounts: email sign-in, reading progress, quiz attempts and the
   owner's dashboard. Additive: with no config, or without JS, every page stays
   exactly the static page it was. */
(function () {
    'use strict';

    /* the account styles travel with the script, so no page needs a new link */
    (function injectCss() {
        if (document.querySelector('link[data-bt-auth]')) return;
        var tag = document.querySelector('script[src*="assets/app.js"]');
        var base = tag ? tag.src.replace(/assets\/app\.js.*$/, '') : '';
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = base + 'assets/auth.css';
        link.setAttribute('data-bt-auth', '');
        document.head.appendChild(link);
    })();

    var CFG = window.BT_SUPABASE || {};
    var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
    var CHAPTERS = 19;

    var PAGES = [
        { slug: 'basics', dir: true, href: 'basics/', ar: '1. الأساسيات', en: '1. Basics' },
        { slug: 'constructions', href: 'constructions.html', ar: '2. الإنشاءات الهندسية', en: '2. Geometric constructions' },
        { slug: 'projection', dir: true, href: 'projection/', ar: '3. المساقط الأولى والثالثة', en: '3. First- and third-angle views' },
        { slug: 'auxiliary', href: 'auxiliary.html', ar: '4. المساقط المساعدة', en: '4. Auxiliary views' },
        { slug: 'third-view', href: 'third-view.html', ar: '5. استنتاج المسقط الثالث', en: '5. The missing third view' },
        { slug: 'sections', dir: true, href: 'sections/', ar: '6. القطاعات', en: '6. Sections' },
        { slug: 'tolerances', href: 'tolerances.html', ar: '7. الأبعاد والتفاوتات', en: '7. Dimensioning and tolerances' },
        { slug: 'pictorial', href: 'pictorial.html', ar: '8. الأيزومترك والمنظور والظل', en: '8. Isometric and pictorial' },
        { slug: 'descriptive', href: 'descriptive.html', ar: '9. الهندسة الوصفية', en: '9. Descriptive geometry' },
        { slug: 'solids', href: 'solids.html', ar: '10. مساقط المجسمات', en: '10. Solid projections' },
        { slug: 'operations', href: 'operations.html', ar: '11. العمليات الهندسية', en: '11. Geometric operations' },
        { slug: 'fasteners', href: 'fasteners.html', ar: '12. القلاووظ والمثبتات', en: '12. Threads and fasteners' },
        { slug: 'mechanisms', href: 'mechanisms.html', ar: '13. التروس والكامات والسيور', en: '13. Gears, cams and belts' },
        { slug: 'steel', href: 'steel.html', ar: '14. رسم المنشآت المعدنية', en: '14. Steel structures' },
        { slug: 'assembly', href: 'assembly.html', ar: '15. رسومات التصنيع والتجميع', en: '15. Working and assembly drawings' },
        { slug: 'cad', href: 'cad.html', ar: '16. مدخل للرسم بالحاسوب CAD', en: '16. Introduction to CAD' },
        { slug: 'glossary', href: 'glossary.html', ar: '17. المسرد', en: '17. Glossary' },
        { slug: 'practice', dir: true, href: 'practice/', ar: 'الاختبار', en: 'Quiz' },
        { slug: 'studio', href: 'studio.html', ar: 'المشروع', en: 'Capstone' }
    ];

    var client = null;
    var session = null;
    var profile = null;
    var adminFlag = false;
    var libPromise = null;

    /* ---------------- language ---------------- */
    function lang() {
        return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
    }
    function t(ar, en) {
        return lang() === 'en' ? en : ar;
    }
    function locale() {
        return lang() === 'en' ? 'en-GB' : 'ar-EG';
    }
    function pageLabel(slug) {
        for (var i = 0; i < PAGES.length; i++) {
            if (PAGES[i].slug === slug) return lang() === 'en' ? PAGES[i].en : PAGES[i].ar;
        }
        return slug;
    }
    function hrefTo(slug) {
        var here = pageSlug();
        var prefix = '';
        for (var i = 0; i < PAGES.length; i++) {
            if (PAGES[i].slug === here && PAGES[i].dir) { prefix = '../'; break; }
        }
        for (var j = 0; j < PAGES.length; j++) {
            if (PAGES[j].slug === slug) return prefix + PAGES[j].href;
        }
        return prefix;
    }

    function pageSlug() {
        var path = location.pathname.replace(/\/index\.html$/, '/');
        var parts = path.split('/').filter(Boolean);
        if (!parts.length) return 'index';
        var last = parts[parts.length - 1];
        if (/\.html$/.test(last)) return last.replace(/\.html$/, '');
        if (parts.length === 1) {
            for (var i = 0; i < PAGES.length; i++) {
                if (PAGES[i].slug === last && PAGES[i].dir) return last;
            }
            return 'index';
        }
        return last;
    }
    function isContentPage(slug) {
        if (!slug || slug === 'index' || slug === 'account' || slug === 'admin') return false;
        for (var i = 0; i < PAGES.length; i++) if (PAGES[i].slug === slug) return true;
        return true;
    }

    /* ---------------- supabase ---------------- */
    function lib() {
        if (libPromise) return libPromise;
        libPromise = new Promise(function (resolve) {
            if (!CFG.url || !CFG.key) { resolve(null); return; }
            if (window.supabase && window.supabase.createClient) {
                resolve(window.supabase.createClient(CFG.url, CFG.key));
                return;
            }
            var s = document.createElement('script');
            s.src = LIB;
            s.async = true;
            s.onload = function () {
                try { resolve(window.supabase.createClient(CFG.url, CFG.key)); }
                catch (e) { resolve(null); }
            };
            s.onerror = function () { resolve(null); };
            document.head.appendChild(s);
        });
        return libPromise;
    }

    function boot() {
        return lib().then(function (c) {
            client = c;
            if (!c) return null;
            return c.auth.getSession().then(function (res) {
                session = res && res.data ? res.data.session : null;
                c.auth.onAuthStateChange(function (_evt, s) {
                    session = s;
                    refreshProfile().then(function () {
                        paintChip();
                        if (document.getElementById('bt-account')) renderAccount();
                        if (document.getElementById('bt-admin')) renderAdmin();
                    });
                });
                return refreshProfile();
            });
        });
    }

    function refreshProfile() {
        if (!client || !session || !session.user) {
            profile = null;
            adminFlag = false;
            return Promise.resolve(null);
        }
        return client.from('profiles')
            .select('id,email,display_name,role')
            .eq('id', session.user.id)
            .maybeSingle()
            .then(function (res) {
                profile = res && res.data ? res.data : null;
                if (!profile) {
                    profile = {
                        id: session.user.id,
                        email: session.user.email,
                        display_name: (session.user.email || '').split('@')[0],
                        role: 'student'
                    };
                }
                return client.rpc('is_admin');
            })
            .then(function (res) {
                adminFlag = !!(res && res.data === true);
                return profile;
            })
            .catch(function () { return profile; });
    }

    function displayName() {
        if (profile && profile.display_name) return profile.display_name;
        if (session && session.user && session.user.email) return session.user.email.split('@')[0];
        return '';
    }
    function email() {
        if (profile && profile.email) return profile.email;
        return (session && session.user && session.user.email) || '';
    }

    /* ---------------- masthead chip ---------------- */
    function paintChip() {
        var tools = document.querySelector('.bt-tools');
        if (!tools) return;
        var chip = tools.querySelector('.bt-account');
        var here = pageSlug();
        var target = (here === 'account' || here === 'admin' ? '' : '') + 'account.html';
        if (here === 'basics' || here === 'projection' || here === 'sections' ||
            here === 'dimensions' || here === 'intersections' || here === 'isometric' ||
            here === 'practice') {
            target = '../account.html';
        }
        if (!chip) {
            chip = document.createElement('a');
            chip.className = 'bt-tool bt-account';
            tools.appendChild(chip);
        }
        chip.setAttribute('href', target);
        if (session) {
            var name = displayName();
            var initial = (name || '?').trim().charAt(0);
            chip.innerHTML = '';
            var dot = document.createElement('span');
            dot.className = 'bt-account-dot';
            dot.setAttribute('aria-hidden', 'true');
            dot.textContent = initial;
            var label = document.createElement('span');
            label.className = 'bt-tool-text bt-account-name';
            label.textContent = name;
            chip.appendChild(dot);
            chip.appendChild(label);
            chip.setAttribute('title', t('حسابي', 'My account'));
            chip.setAttribute('aria-label', t('حسابي', 'My account'));
        } else {
            chip.innerHTML = '';
            var txt = document.createElement('span');
            txt.className = 'bt-tool-text';
            txt.textContent = t('دخول', 'Sign in');
            chip.appendChild(txt);
            chip.setAttribute('title', t('دخول الطلبة', 'Student sign-in'));
            chip.setAttribute('aria-label', t('دخول الطلبة', 'Student sign-in'));
        }
    }

    /* ---------------- progress + attempts ---------------- */
    function trackReading() {
        var slug = pageSlug();
        if (!client || !session || !isContentPage(slug)) return;

        var half = false;
        var done = false;
        var tall = false;

        function record(percent, completed) {
            client.rpc('record_visit', {
                p_page: slug,
                p_percent: percent,
                p_completed: completed,
                p_count_visit: false
            }).then(function () {}, function () {});
        }

        client.rpc('record_visit', {
            p_page: slug,
            p_percent: 0,
            p_completed: false,
            p_count_visit: true
        }).then(function () {}, function () {});

        function check() {
            var doc = document.documentElement;
            var max = doc.scrollHeight - window.innerHeight;
            if (max < 240) {
                if (tall) return;
                tall = true;
                window.setTimeout(function () {
                    if (!done) { done = true; record(90, true); }
                }, 12000);
                return;
            }
            var pct = Math.round((window.scrollY / max) * 100);
            if (!half && pct >= 45) { half = true; record(45, false); }
            if (!done && pct >= 88) { done = true; record(90, true); }
        }

        var ticking = false;
        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(function () { ticking = false; check(); });
        }, { passive: true });
        check();
    }

    document.addEventListener('bt:grade', function (ev) {
        if (!client || !session) return;
        var d = ev.detail || {};
        var slug = pageSlug();
        if (!isContentPage(slug)) return;
        client.rpc('record_attempt', {
            p_page: slug,
            p_kind: String(d.kind || 'item'),
            p_item: String(d.item || ''),
            p_correct: !!d.correct,
            p_score: d.score === undefined || d.score === null ? null : d.score,
            p_total: d.total === undefined || d.total === null ? null : d.total
        }).then(function () {}, function () {});
    });

    /* ---------------- helpers ---------------- */
    function esc(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
    function fmtDate(iso) {
        if (!iso) return '—';
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '—';
        return d.toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' });
    }
    function fmtWhen(iso) {
        if (!iso) return '—';
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '—';
        var diff = (Date.now() - d.getTime()) / 1000;
        if (diff < 60) return t('دلوقتي', 'just now');
        if (diff < 3600) {
            var m = Math.round(diff / 60);
            return t('من ' + m + ' دقيقة', m + ' min ago');
        }
        if (diff < 86400) {
            var h = Math.round(diff / 3600);
            return t('من ' + h + ' ساعة', h + ' h ago');
        }
        if (diff < 86400 * 7) {
            var dd = Math.round(diff / 86400);
            return t('من ' + dd + ' يوم', dd + ' d ago');
        }
        return fmtDate(iso);
    }
    function pct(part, whole) {
        if (!whole) return 0;
        return Math.round((part / whole) * 100);
    }
    function errorText(err) {
        var m = (err && (err.message || err.error_description || err.msg)) || '';
        var low = m.toLowerCase();
        if (low.indexOf('invalid login credentials') > -1) return t('الإيميل أو الباسورد غلط.', 'Wrong email or password.');
        if (low.indexOf('email not confirmed') > -1) return t('الإيميل مش متأكد.', 'This email is not confirmed.');
        if (low.indexOf('already registered') > -1 || low.indexOf('already been registered') > -1) return t('الإيميل ده معمول له حساب قبل كده. جرّب تدخل.', 'That email already has an account. Try signing in.');
        if (low.indexOf('at least 6 characters') > -1) return t('الباسورد لازم ٦ حروف على الأقل.', 'The password needs at least 6 characters.');
        if (low.indexOf('invalid format') > -1 || low.indexOf('unable to validate email') > -1) return t('شكل الإيميل مش صح.', 'That email address looks wrong.');
        if (low.indexOf('rate limit') > -1 || low.indexOf('after') > -1 && low.indexOf('seconds') > -1) return t('محاولات كتير في وقت قصير. استنى دقيقة وجرّب تاني.', 'Too many tries in a short time. Wait a minute and try again.');
        if (low.indexOf('signups not allowed') > -1) return t('التسجيل مقفول دلوقتي.', 'Sign-ups are closed right now.');
        return m || t('حصلت مشكلة. جرّب تاني.', 'Something went wrong. Try again.');
    }

    /* ---------------- account page ---------------- */
    function renderAccount() {
        var root = document.getElementById('bt-account');
        if (!root) return;
        if (!CFG.url || !CFG.key) {
            root.innerHTML = '<div class="bt-auth-card is-narrow"><p>' +
                esc(t('الحساب لسه مش متفعّل على الموقع.', 'Accounts are not switched on yet.')) + '</p></div>';
            return;
        }
        if (!client) {
            root.innerHTML = '<p class="bt-loading">' + esc(t('بيحمّل…', 'Loading…')) + '</p>';
            return;
        }
        if (!session) { renderSignIn(root); return; }
        renderStudent(root);
    }

    function renderSignIn(root) {
        var mode = root.getAttribute('data-mode') === 'signup' ? 'signup' : 'signin';
        var isUp = mode === 'signup';
        root.innerHTML =
            '<div class="bt-auth-wrap">' +
              '<div class="bt-auth-card is-narrow">' +
                '<div class="bt-auth-tabs" role="tablist">' +
                  '<button type="button" class="bt-auth-tab" role="tab" data-mode="signin" aria-selected="' + (!isUp) + '">' + esc(t('دخول', 'Sign in')) + '</button>' +
                  '<button type="button" class="bt-auth-tab" role="tab" data-mode="signup" aria-selected="' + isUp + '">' + esc(t('حساب جديد', 'Create account')) + '</button>' +
                '</div>' +
                '<form class="bt-auth-form" novalidate>' +
                  (isUp ? '<div class="bt-field"><label for="bt-name">' + esc(t('اسمك', 'Your name')) + '</label><input id="bt-name" name="name" type="text" autocomplete="name" required></div>' : '') +
                  '<div class="bt-field"><label for="bt-email">' + esc(t('الإيميل', 'Email')) + '</label><input id="bt-email" name="email" type="email" autocomplete="email" inputmode="email" required></div>' +
                  '<div class="bt-field"><label for="bt-pass">' + esc(t('الباسورد', 'Password')) + '</label><input id="bt-pass" name="password" type="password" autocomplete="' + (isUp ? 'new-password' : 'current-password') + '" minlength="6" required></div>' +
                  '<button type="submit" class="bt-auth-submit">' + esc(isUp ? t('اعمل الحساب', 'Create account') : t('دخول', 'Sign in')) + '</button>' +
                '</form>' +
                '<p class="bt-auth-msg" role="status" aria-live="polite"></p>' +
                '<p class="bt-auth-note">' + esc(isUp
                    ? t('الحساب بيحفظ تقدّمك في كل فصل ونتايج تمارينك، وبس. مفيش إيميلات تانية هتوصلك.', 'Your account keeps your progress in every chapter and your exercise results, nothing else. No other email is sent.')
                    : t('سجّل دخولك عشان تكمّل من المكان اللي وقفت فيه وتشوف تقدّمك.', 'Sign in to pick up where you stopped and see your progress.')) + '</p>' +
              '</div>' +
            '</div>';

        var tabs = root.querySelectorAll('.bt-auth-tab');
        Array.prototype.forEach.call(tabs, function (b) {
            b.addEventListener('click', function () {
                root.setAttribute('data-mode', b.getAttribute('data-mode'));
                renderSignIn(root);
            });
        });

        var form = root.querySelector('form');
        var msg = root.querySelector('.bt-auth-msg');
        form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            var mail = (form.email.value || '').trim();
            var pass = form.password.value || '';
            var name = isUp && form.name ? (form.name.value || '').trim() : '';
            if (!mail || mail.indexOf('@') < 1) {
                msg.setAttribute('data-tone', 'bad');
                msg.textContent = t('اكتب إيميل صح.', 'Enter a valid email.');
                return;
            }
            if (pass.length < 6) {
                msg.setAttribute('data-tone', 'bad');
                msg.textContent = t('الباسورد لازم ٦ حروف على الأقل.', 'The password needs at least 6 characters.');
                return;
            }
            var btn = form.querySelector('button[type=submit]');
            btn.disabled = true;
            msg.removeAttribute('data-tone');
            msg.textContent = t('لحظة…', 'One moment…');

            var work = isUp
                ? client.auth.signUp({ email: mail, password: pass, options: { data: { display_name: name || mail.split('@')[0] } } })
                : client.auth.signInWithPassword({ email: mail, password: pass });

            work.then(function (res) {
                if (res.error) throw res.error;
                if (isUp && res.data && !res.data.session) {
                    msg.setAttribute('data-tone', 'good');
                    msg.textContent = t('الحساب اتعمل. سجّل دخولك.', 'Account created. Sign in now.');
                    root.setAttribute('data-mode', 'signin');
                    renderSignIn(root);
                    return;
                }
                return boot().then(function () {
                    if (document.getElementById('bt-admin')) renderAdmin();
                    if (document.getElementById('bt-account')) renderAccount();
                });
            }).catch(function (err) {
                btn.disabled = false;
                msg.setAttribute('data-tone', 'bad');
                msg.textContent = errorText(err);
            });
        });
    }

    function renderStudent(root) {
        root.innerHTML = '<div class="bt-auth-wrap"><p class="bt-loading">' + esc(t('بيحمّل تقدّمك…', 'Loading your progress…')) + '</p></div>';

        Promise.all([
            client.from('progress').select('page,percent,completed,visits,last_seen').eq('user_id', session.user.id).limit(500),
            client.from('attempts').select('page,kind,item,correct,created_at').eq('user_id', session.user.id).order('created_at', { ascending: false }).limit(1000)
        ]).then(function (out) {
            var rows = (out[0] && out[0].data) || [];
            var tries = (out[1] && out[1].data) || [];
            var byPage = {};
            rows.forEach(function (r) { byPage[r.page] = r; });

            var completed = 0;
            PAGES.forEach(function (p) { if (byPage[p.slug] && byPage[p.slug].completed) completed += 1; });
            var right = tries.filter(function (a) { return a.correct; }).length;
            var accuracy = tries.length ? pct(right, tries.length) : 0;
            var lastSeen = rows.reduce(function (acc, r) {
                return !acc || (r.last_seen && r.last_seen > acc) ? r.last_seen : acc;
            }, null);

            var html = '<div class="bt-auth-wrap">';
            html += '<div class="bt-auth-card">' +
                '<h2>' + esc(t('أهلاً، ', 'Hello, ') + displayName()) + '</h2>' +
                '<p>' + esc(email()) + '</p>' +
                '<div class="bt-auth-actions" style="display:flex;gap:10px;flex-wrap:wrap">' +
                  (adminFlag ? '<a class="bt-auth-submit" style="display:inline-flex;align-items:center;justify-content:center;text-decoration:none" href="admin.html">' + esc(t('لوحة المتابعة', 'Dashboard')) + '</a>' : '') +
                  '<button type="button" class="bt-auth-tab" data-signout style="border:1px solid var(--bt-rule)">' + esc(t('خروج', 'Sign out')) + '</button>' +
                '</div>' +
            '</div>';

            html += '<div class="bt-stats">' +
                stat('<span dir="ltr">' + completed + ' / ' + CHAPTERS + '</span>', t('فصول خلّصتها', 'Chapters finished'), true) +
                stat(tries.length ? accuracy + '%' : '—', t('دقة إجاباتك', 'Answer accuracy')) +
                stat(String(tries.length), t('محاولات', 'Answers graded')) +
                stat(lastSeen ? fmtWhen(lastSeen) : '—', t('آخر نشاط', 'Last activity')) +
            '</div>';

            html += '<div class="bt-auth-card">' +
                '<h2>' + esc(t('تقدّمك فصل فصل', 'Progress chapter by chapter')) + '</h2>' +
                '<div class="bt-progress-list">';
            PAGES.forEach(function (p) {
                var row = byPage[p.slug];
                var pageTries = tries.filter(function (a) { return a.page === p.slug; });
                var pageRight = pageTries.filter(function (a) { return a.correct; }).length;
                var state = row && row.completed ? 'done' : (row ? 'started' : '');
                var badge = state === 'done' ? t('خلصته', 'Finished')
                    : state === 'started' ? t('بدأته', 'Started')
                    : t('لسه', 'Not yet');
                var score = pageTries.length
                    ? pct(pageRight, pageTries.length) + '%'
                    : '—';
                html += '<div class="bt-progress-row">' +
                    '<a href="' + esc(hrefTo(p.slug)) + '">' + esc(lang() === 'en' ? p.en : p.ar) + '</a>' +
                    '<span class="bt-badge" data-state="' + state + '">' + esc(badge) + '</span>' +
                    '<span class="bt-progress-score">' + esc(score) + '</span>' +
                '</div>';
            });
            html += '</div></div></div>';

            root.innerHTML = html;
            var out = root.querySelector('[data-signout]');
            if (out) {
                out.addEventListener('click', function () {
                    out.disabled = true;
                    client.auth.signOut().then(function () {
                        session = null; profile = null; adminFlag = false;
                        paintChip();
                        renderAccount();
                    });
                });
            }
        }).catch(function () {
            root.innerHTML = '<div class="bt-auth-card is-narrow"><p>' +
                esc(t('مش قادر أجيب تقدّمك دلوقتي. حدّث الصفحة وجرّب تاني.', 'Could not load your progress. Refresh and try again.')) + '</p></div>';
        });
    }

    function stat(value, label, raw) {
        var v = raw ? value : esc(value);
        return '<div class="bt-stat"><span class="bt-stat-value">' + v + '</span><span class="bt-stat-label">' + esc(label) + '</span></div>';
    }

    /* ---------------- admin dashboard ---------------- */
    function paintQuestions(root, rows) {
        var card = document.createElement('div');
        card.className = 'bt-auth-card';
        var html = '<h2>' + esc(t('أسئلة المساعد', 'What people asked the assistant')) + '</h2>';
        if (!rows.length) {
            html += '<p class="bt-empty">' + esc(t('لسه محدش سأل حاجة.', 'Nobody has asked anything yet.')) + '</p>';
        } else {
            html += '<div class="bt-table-wrap"><table class="bt-table"><thead><tr>' +
                '<th>' + esc(t('السؤال', 'Question')) + '</th>' +
                '<th>' + esc(t('مين', 'Who')) + '</th>' +
                '<th>' + esc(t('من المنهج', 'From the curriculum')) + '</th>' +
                '<th>' + esc(t('الوقت', 'When')) + '</th>' +
                '</tr></thead><tbody>';
            rows.forEach(function (q) {
                html += '<tr>' +
                    '<td>' + esc(q.question) + '</td>' +
                    '<td>' + esc(q.asker === 'student' ? t('طالب', 'Student') : t('زائر', 'Visitor')) + '</td>' +
                    '<td>' + esc(q.answered ? t('أيوه', 'Yes') : t('لأ', 'No')) + '</td>' +
                    '<td class="is-num">' + esc(fmtWhen(q.created_at)) + '</td>' +
                '</tr>';
            });
            html += '</tbody></table></div>';
        }
        card.innerHTML = html;
        root.appendChild(card);
    }

    function renderAdmin() {
        var root = document.getElementById('bt-admin');
        if (!root) return;
        if (!CFG.url || !CFG.key || !client) {
            root.innerHTML = '<p class="bt-loading">' + esc(t('بيحمّل…', 'Loading…')) + '</p>';
            return;
        }
        if (!session) {
            root.innerHTML = '<div class="bt-auth-card is-narrow"><h2>' + esc(t('الصفحة دي للمالك', 'Owner only')) + '</h2>' +
                '<p>' + esc(t('سجّل دخولك بحساب المالك عشان تشوف متابعة الطلبة.', 'Sign in with the owner account to see student activity.')) + '</p>' +
                '<p><a class="bt-auth-submit" style="display:inline-flex;align-items:center;justify-content:center;text-decoration:none" href="account.html">' + esc(t('دخول', 'Sign in')) + '</a></p></div>';
            return;
        }
        if (!adminFlag) {
            root.innerHTML = '<div class="bt-auth-card is-narrow"><h2>' + esc(t('الصفحة دي للمالك', 'Owner only')) + '</h2>' +
                '<p>' + esc(t('الحساب اللي داخل مش حساب مالك.', 'This account is not the owner.')) + '</p></div>';
            return;
        }
        root.innerHTML = '<p class="bt-loading">' + esc(t('بيجمع الأرقام…', 'Gathering the numbers…')) + '</p>';

        Promise.all([
            client.from('profiles').select('id,email,display_name,created_at,last_seen_at,role').limit(1000),
            client.from('progress').select('user_id,page,percent,completed,last_seen').limit(5000),
            client.from('attempts').select('user_id,page,kind,item,correct,created_at').order('created_at', { ascending: false }).limit(5000),
            client.from('assistant_questions').select('question,asker,answered,created_at').order('created_at', { ascending: false }).limit(200)
        ]).then(function (out) {
            var profs = (out[0] && out[0].data) || [];
            var prog = (out[1] && out[1].data) || [];
            var tries = (out[2] && out[2].data) || [];
            paintAdmin(root, profs, prog, tries);
            paintQuestions(root, (out[3] && out[3].data) || []);
        }).catch(function () {
            root.innerHTML = '<div class="bt-auth-card is-narrow"><p>' +
                esc(t('مش قادر أجيب البيانات دلوقتي. حدّث الصفحة وجرّب تاني.', 'Could not load the data. Refresh and try again.')) + '</p></div>';
        });
    }

    function paintAdmin(root, profs, prog, tries) {
        var weekAgo = Date.now() - 7 * 86400000;
        var students = profs.filter(function (p) { return p.role !== 'admin'; });
        var active = students.filter(function (p) {
            return p.last_seen_at && new Date(p.last_seen_at).getTime() > weekAgo;
        }).length;
        var right = tries.filter(function (a) { return a.correct; }).length;
        var accuracy = tries.length ? pct(right, tries.length) : 0;
        var completions = prog.filter(function (p) { return p.completed; }).length;

        var byUser = {};
        prog.forEach(function (p) {
            byUser[p.user_id] = byUser[p.user_id] || { done: 0, pages: {} };
            byUser[p.user_id].pages[p.page] = p;
            if (p.completed) byUser[p.user_id].done += 1;
        });
        var triesByUser = {};
        tries.forEach(function (a) {
            triesByUser[a.user_id] = triesByUser[a.user_id] || { total: 0, right: 0 };
            triesByUser[a.user_id].total += 1;
            if (a.correct) triesByUser[a.user_id].right += 1;
        });

        var html = '<div class="bt-auth-wrap">';
        html += '<div class="bt-stats">' +
            stat(String(students.length), t('طالب مسجّل', 'Students')) +
            stat(String(active), t('نشطوا آخر ٧ أيام', 'Active in 7 days')) +
            stat(String(tries.length), t('إجابة متصححة', 'Answers graded')) +
            stat(tries.length ? accuracy + '%' : '—', t('متوسط الدقة', 'Average accuracy')) +
            stat(String(completions), t('فصل مكتمل', 'Chapter completions')) +
        '</div>';

        html += '<div class="bt-auth-card"><h2>' + esc(t('الطلبة', 'Students')) + '</h2>';
        if (!students.length) {
            html += '<p class="bt-empty">' + esc(t('لسه مفيش طلبة سجّلوا.', 'No students yet.')) + '</p>';
        } else {
            var sorted = students.slice().sort(function (a, b) {
                return String(b.last_seen_at || '').localeCompare(String(a.last_seen_at || ''));
            });
            html += '<div class="bt-table-wrap"><table class="bt-table"><thead><tr>' +
                '<th>' + esc(t('الطالب', 'Student')) + '</th>' +
                '<th>' + esc(t('اتسجل', 'Joined')) + '</th>' +
                '<th>' + esc(t('آخر نشاط', 'Last seen')) + '</th>' +
                '<th>' + esc(t('فصول', 'Chapters')) + '</th>' +
                '<th>' + esc(t('دقة', 'Accuracy')) + '</th>' +
                '<th>' + esc(t('إجابات', 'Answers')) + '</th>' +
            '</tr></thead><tbody>';
            sorted.forEach(function (p, i) {
                var u = byUser[p.id] || { done: 0, pages: {} };
                var a = triesByUser[p.id] || { total: 0, right: 0 };
                var acc = a.total ? pct(a.right, a.total) : null;
                html += '<tr data-student="' + i + '">' +
                    '<td><strong>' + esc(p.display_name || (p.email || '').split('@')[0]) + '</strong><br><span style="color:var(--bt-ink-3);font-size:12px">' + esc(p.email || '') + '</span></td>' +
                    '<td class="is-num">' + esc(fmtDate(p.created_at)) + '</td>' +
                    '<td class="is-num">' + esc(fmtWhen(p.last_seen_at)) + '</td>' +
                    '<td class="is-num"><span dir="ltr">' + esc(u.done + ' / ' + CHAPTERS) + '</span></td>' +
                    '<td class="is-num">' + esc(acc === null ? '—' : acc + '%') + '</td>' +
                    '<td class="is-num">' + esc(String(a.total)) + '</td>' +
                '</tr>';
                html += '<tr class="bt-detail" data-detail="' + i + '" hidden><td colspan="6"><div class="bt-detail-inner">';
                var any = false;
                PAGES.forEach(function (page) {
                    var row = u.pages[page.slug];
                    if (!row) return;
                    any = true;
                    html += '<span class="bt-chip" data-state="' + (row.completed ? 'done' : '') + '">' +
                        esc(lang() === 'en' ? page.en : page.ar) + (row.completed ? ' ✓' : '') + '</span>';
                });
                if (!any) html += '<span class="bt-empty">' + esc(t('لسه فتحش حاجة.', 'Has not opened anything yet.')) + '</span>';
                html += '</div></td></tr>';
            });
            html += '</tbody></table></div>';
        }
        html += '</div>';

        html += '<div class="bt-auth-card"><h2>' + esc(t('كل فصل', 'Chapter by chapter')) + '</h2>' +
            '<div class="bt-table-wrap"><table class="bt-table"><thead><tr>' +
            '<th>' + esc(t('الفصل', 'Chapter')) + '</th>' +
            '<th>' + esc(t('خلّصوه', 'Finished by')) + '</th>' +
            '<th>' + esc(t('فتحوه', 'Opened by')) + '</th>' +
            '<th>' + esc(t('إجابات', 'Answers')) + '</th>' +
            '<th>' + esc(t('دقة', 'Accuracy')) + '</th>' +
            '</tr></thead><tbody>';
        PAGES.forEach(function (page) {
            var rows = prog.filter(function (p) { return p.page === page.slug; });
            var done = rows.filter(function (p) { return p.completed; }).length;
            var pageTries = tries.filter(function (a) { return a.page === page.slug; });
            var pageRight = pageTries.filter(function (a) { return a.correct; }).length;
            var acc = pageTries.length ? pct(pageRight, pageTries.length) : null;
            html += '<tr>' +
                '<td>' + esc(lang() === 'en' ? page.en : page.ar) + '</td>' +
                '<td class="is-num">' + done + '</td>' +
                '<td class="is-num">' + rows.length + '</td>' +
                '<td class="is-num">' + pageTries.length + '</td>' +
                '<td class="is-num">' + (acc === null ? '—' : acc + '%') + '</td>' +
            '</tr>';
        });
        html += '</tbody></table></div></div>';

        html += '<div class="bt-auth-card"><h2>' + esc(t('آخر الإجابات', 'Latest answers')) + '</h2>';
        if (!tries.length) {
            html += '<p class="bt-empty">' + esc(t('لسه مفيش إجابات.', 'No answers yet.')) + '</p>';
        } else {
            var nameById = {};
            profs.forEach(function (p) { nameById[p.id] = p.display_name || (p.email || '').split('@')[0]; });
            html += '<div class="bt-table-wrap"><table class="bt-table"><thead><tr>' +
                '<th>' + esc(t('الطالب', 'Student')) + '</th>' +
                '<th>' + esc(t('الفصل', 'Chapter')) + '</th>' +
                '<th>' + esc(t('السؤال', 'Item')) + '</th>' +
                '<th>' + esc(t('النتيجة', 'Result')) + '</th>' +
                '<th>' + esc(t('الوقت', 'When')) + '</th>' +
                '</tr></thead><tbody>';
            tries.slice(0, 40).forEach(function (a) {
                html += '<tr>' +
                    '<td>' + esc(nameById[a.user_id] || '—') + '</td>' +
                    '<td>' + esc(pageLabel(a.page)) + '</td>' +
                    '<td>' + esc(a.item || '') + '</td>' +
                    '<td>' + esc(a.correct ? t('صح', 'Right') : t('غلط', 'Wrong')) + '</td>' +
                    '<td class="is-num">' + esc(fmtWhen(a.created_at)) + '</td>' +
                '</tr>';
            });
            html += '</tbody></table></div>';
        }
        html += '</div></div>';

        root.innerHTML = html;

        Array.prototype.forEach.call(root.querySelectorAll('tr[data-student]'), function (tr) {
            tr.addEventListener('click', function () {
                var detail = root.querySelector('tr[data-detail="' + tr.getAttribute('data-student') + '"]');
                if (detail) detail.hidden = !detail.hidden;
            });
        });
    }

    /* ---------------- static text on the two account pages ---------------- */
    function translateStatic() {
        Array.prototype.forEach.call(document.querySelectorAll('[data-en]'), function (el) {
            if (!el.hasAttribute('data-ar')) el.setAttribute('data-ar', el.textContent);
            el.textContent = lang() === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
        });
        var body = document.body;
        if (body && body.getAttribute('data-title-' + lang())) {
            document.title = body.getAttribute('data-title-' + lang());
        }
    }

    /* ---------------- start ---------------- */
    function start() {
        paintChip();
        translateStatic();
        document.addEventListener('bt:langchange', function () {
            paintChip();
            translateStatic();
            if (document.getElementById('bt-account')) renderAccount();
            if (document.getElementById('bt-admin')) renderAdmin();
        });
        if (!CFG.url || !CFG.key) return;
        boot().then(function () {
            paintChip();
            if (document.getElementById('bt-account')) renderAccount();
            if (document.getElementById('bt-admin')) renderAdmin();
            trackReading();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }

    window.BT_AUTH = {
        signOut: function () { return client && client.auth.signOut(); },
        session: function () { return session; },
        isAdmin: function () { return adminFlag; }
    };
})();

/* bintago assistant: the site's study assistant. It answers from the chapters
   and exercises on this site, through a Supabase edge function that holds the
   model key. Nothing secret ships in this file. */
(function () {
    'use strict';

    var CFG = window.BT_SUPABASE || {};
    if (!CFG.url || !CFG.key) return;
    if (window.__btAiBooted) return;
    window.__btAiBooted = true;

    var ENDPOINT = String(CFG.url).replace(/\/+$/, '') + '/functions/v1/assistant';
    var MAX_TURNS = 8;

    var TEXT = {
        ar: {
            fab: 'مساعد بنتاجو',
            title: 'مساعد بنتاجو',
            sub: 'من فصول الموقع وتمارينه',
            intro: 'أهلاً، أنا مساعد بنتاجو. اسألني في الرسم الهندسي اللي على الموقع، وأجاوبك من الفصول والتمارين نفسها. ولو السؤال برّه محتوى الموقع هقولك.',
            placeholder: 'اكتب سؤالك هنا',
            send: 'ابعت',
            thinking: 'بفكر',
            close: 'اقفل',
            errNet: 'مش قادر أوصل للسيرفر. اتأكد من النت وجرّب تاني.',
            errLimit: 'وصلت لحد الأسئلة المسموح بيها النهاردة. جرّب تاني بكرة.',
            errBusy: 'المساعد مشغول شوية. جرّب تاني بعد دقيقة.',
            errEmpty: 'اكتب سؤالك الأول.',
            src: 'من الفصل',
            note: 'الإجابة من محتوى الموقع. راجعها بنفسك قبل ما تعتمد عليها. المساعد بيتحسّن من الأسئلة اللي بتتسأل.',
            chips: ['الفرق بين المسقط الأول والتالت؟', 'إزاي أستنتج المسقط التالت الناقص؟', 'إمتى أستخدم القطاع الكامل؟'],
            you: 'إنت'
        },
        en: {
            fab: 'bintago assistant',
            title: 'bintago assistant',
            sub: 'from this site\u2019s chapters and practice',
            intro: 'Hi, I am the bintago assistant. Ask me about engineering drawing and I will answer from the chapters and exercises on this site. If a question is outside the site\u2019s material, I will say so.',
            placeholder: 'Type your question',
            send: 'Send',
            thinking: 'Thinking',
            close: 'Close',
            errNet: 'I could not reach the server. Check your connection and try again.',
            errLimit: 'You have reached today\u2019s question limit. Try again tomorrow.',
            errBusy: 'The assistant is busy right now. Try again in a minute.',
            errEmpty: 'Type your question first.',
            src: 'from',
            note: 'Answered from this site\u2019s content. Check it before you rely on it. The assistant improves from the questions asked.',
            chips: ['First vs third angle views?', 'How do I find the missing third view?', 'When do I use a full section?'],
            you: 'You'
        }
    };

    var CSS = [
        '.bt-ai-fab{position:fixed;inset-inline-end:20px;bottom:20px;z-index:900;display:inline-flex;align-items:center;gap:8px;',
        'padding:11px 16px;border-radius:999px;border:1px solid var(--bt-rule,rgba(0,0,0,.14));',
        'background:var(--bt-paper,#faf7f1);color:var(--bt-ink,#12433c);font:600 14px/1 var(--bt-display,inherit);',
        'box-shadow:0 10px 26px rgba(18,67,60,.16);cursor:pointer}',
        '.bt-ai-fab:hover{background:var(--bt-wash,rgba(18,67,60,.06))}',
        '.bt-ai-fab svg{width:18px;height:18px;flex:none}',
        '.bt-ai-panel{position:fixed;inset-inline-end:20px;bottom:76px;z-index:901;width:min(390px,calc(100vw - 32px));',
        'max-height:min(74vh,620px);display:flex;flex-direction:column;overflow:hidden;border-radius:16px;',
        'border:1px solid var(--bt-rule,rgba(0,0,0,.14));background:var(--bt-paper,#faf7f1);color:var(--bt-text,#2c3a37);',
        'box-shadow:0 18px 50px rgba(18,67,60,.24)}',
        '.bt-ai-panel[hidden]{display:none}',
        '.bt-ai-head{display:flex;align-items:flex-start;gap:10px;padding:14px 14px 12px;border-bottom:1px solid var(--bt-rule,rgba(0,0,0,.1))}',
        '.bt-ai-head b{display:block;font:700 15px/1.3 var(--bt-display,inherit);color:var(--bt-ink,#12433c)}',
        '.bt-ai-head span{display:block;font-size:12px;color:var(--bt-ink-3,rgba(0,0,0,.5));margin-top:2px}',
        '.bt-ai-close{margin-inline-start:auto;border:0;background:transparent;color:var(--bt-ink-3,rgba(0,0,0,.5));',
        'font-size:20px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:8px}',
        '.bt-ai-close:hover{background:var(--bt-wash,rgba(0,0,0,.05));color:var(--bt-ink,#12433c)}',
        '.bt-ai-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.65}',
        '.bt-ai-msg{max-width:92%;padding:10px 12px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word}',
        '.bt-ai-msg.me{align-self:flex-start;background:var(--bt-ink,#12433c);color:var(--bt-paper,#faf7f1);white-space:pre-wrap}',
        '.bt-ai-msg.bot{align-self:flex-end;background:var(--bt-wash,rgba(18,67,60,.06));border:1px solid var(--bt-rule,rgba(0,0,0,.08))}',
        '.bt-ai-msg.bot p{margin:0 0 8px}.bt-ai-msg.bot p:last-child{margin:0}',
        '.bt-ai-msg.bot ul,.bt-ai-msg.bot ol{margin:6px 0;padding-inline-start:20px}',
        '.bt-ai-msg.bot li{margin:3px 0}',
        '.bt-ai-msg.bot strong{color:var(--bt-ink,#12433c)}',
        '.bt-ai-msg.bot pre{background:var(--bt-paper,#fff);border:1px solid var(--bt-rule,rgba(0,0,0,.1));',
        'padding:8px;border-radius:8px;overflow-x:auto;font-size:12px;margin:6px 0}',
        '.bt-ai-src{margin-top:8px;padding-top:6px;border-top:1px dashed var(--bt-rule,rgba(0,0,0,.14));',
        'font-size:11.5px;color:var(--bt-ink-3,rgba(0,0,0,.5))}',
        '.bt-ai-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}',
        '.bt-ai-chip{border:1px solid var(--bt-rule,rgba(0,0,0,.14));background:transparent;color:var(--bt-ink,#12433c);',
        'border-radius:999px;padding:6px 10px;font-size:12px;cursor:pointer;text-align:start}',
        '.bt-ai-chip:hover{background:var(--bt-wash,rgba(18,67,60,.06))}',
        '.bt-ai-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--bt-rule,rgba(0,0,0,.1))}',
        '.bt-ai-form textarea{flex:1;resize:none;min-height:42px;max-height:110px;padding:10px 12px;border-radius:10px;',
        'border:1px solid var(--bt-rule,rgba(0,0,0,.16));background:var(--bt-bg,#fff);color:inherit;font:inherit;font-size:14px}',
        '.bt-ai-form button{border:0;border-radius:10px;padding:0 16px;background:var(--bt-ink,#12433c);',
        'color:var(--bt-paper,#faf7f1);font-weight:600;font-size:14px;cursor:pointer}',
        '.bt-ai-form button[disabled]{opacity:.5;cursor:default}',
        '.bt-ai-note{padding:0 14px 10px;font-size:11px;color:var(--bt-ink-3,rgba(0,0,0,.45))}',
        '.bt-ai-dots{display:inline-block;width:14px;text-align:start}',
        '@media (max-width:520px){.bt-ai-fab{inset-inline-end:14px;bottom:14px;padding:10px 14px}',
        '.bt-ai-panel{inset-inline-end:8px;inset-inline-start:8px;bottom:70px;width:auto;max-height:78vh}}'
    ].join('');

    function lang() {
        return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
    }
    function t(key) {
        var pack = TEXT[lang()] || TEXT.ar;
        return pack[key];
    }
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    /* tiny markdown: bold, inline code, bullets, numbered steps, paragraphs */
    function fmt(src) {
        var text = esc(src).replace(/\r\n/g, '\n');
        var blocks = text.split(/\n{2,}/);
        var out = [];
        for (var b = 0; b < blocks.length; b++) {
            var lines = blocks[b].split('\n');
            var html = '', list = null;
            for (var i = 0; i < lines.length; i++) {
                var line = lines[i];
                var mBullet = line.match(/^\s*[-*\u2022]\s+(.*)$/);
                var mNum = line.match(/^\s*(\d+)[.)]\s+(.*)$/);
                if (mBullet || mNum) {
                    var kind = mBullet ? 'ul' : 'ol';
                    if (list !== kind) {
                        if (list) html += '</' + list + '>';
                        html += '<' + kind + '>';
                        list = kind;
                    }
                    html += '<li>' + inline(mBullet ? mBullet[1] : mNum[2]) + '</li>';
                    continue;
                }
                if (list) { html += '</' + list + '>'; list = null; }
                if (!line.trim()) continue;
                html += '<p>' + inline(line) + '</p>';
            }
            if (list) html += '</' + list + '>';
            if (html) out.push(html);
        }
        return out.join('');
    }
    function inline(s) {
        return s
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    }

    function pageSlug() {
        var path = location.pathname.replace(/index\.html$/, '').replace(/\/+$/, '');
        var seg = path.split('/').filter(Boolean);
        var last = seg.length ? seg[seg.length - 1] : '';
        if (!last || last === 'bintago') return 'index';
        return last.replace(/\.html$/, '');
    }

    function token() {
        try {
            if (window.BT_AUTH && typeof window.BT_AUTH.session === 'function') {
                var s = window.BT_AUTH.session();
                if (s && s.access_token) return s.access_token;
            }
        } catch (e) { /* signed out */ }
        return CFG.key;
    }

    var history = [];
    var busy = false;
    var els = null;

    function build() {
        if (document.querySelector('.bt-ai-fab')) return;
        var style = document.createElement('style');
        style.setAttribute('data-bt-ai', '');
        style.appendChild(document.createTextNode(CSS));
        document.head.appendChild(style);

        var fab = document.createElement('button');
        fab.type = 'button';
        fab.className = 'bt-ai-fab';
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-controls', 'bt-ai-panel');
        fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.9 9.9 0 0 1-2.8-.4L4 21l1.6-3.9A8.2 8.2 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/></svg>' +
            '<span class="bt-ai-fab-label"></span>';

        var panel = document.createElement('section');
        panel.className = 'bt-ai-panel';
        panel.id = 'bt-ai-panel';
        panel.hidden = true;
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-modal', 'false');
        panel.innerHTML =
            '<div class="bt-ai-head"><div><b class="bt-ai-title"></b><span class="bt-ai-sub"></span></div>' +
            '<button type="button" class="bt-ai-close" aria-label="close">\u00d7</button></div>' +
            '<div class="bt-ai-log" role="log" aria-live="polite"></div>' +
            '<div class="bt-ai-chips"></div>' +
            '<form class="bt-ai-form"><textarea rows="1" class="bt-ai-input" aria-label="question"></textarea>' +
            '<button type="submit" class="bt-ai-send"></button></form>' +
            '<div class="bt-ai-note"></div>';

        document.body.appendChild(fab);
        document.body.appendChild(panel);

        els = {
            fab: fab, panel: panel,
            log: panel.querySelector('.bt-ai-log'),
            chips: panel.querySelector('.bt-ai-chips'),
            form: panel.querySelector('.bt-ai-form'),
            input: panel.querySelector('.bt-ai-input'),
            send: panel.querySelector('.bt-ai-send'),
            note: panel.querySelector('.bt-ai-note')
        };

        fab.addEventListener('click', function () { toggle(panel.hidden); });
        panel.querySelector('.bt-ai-close').addEventListener('click', function () { toggle(false); fab.focus(); });
        panel.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape') { toggle(false); fab.focus(); }
        });
        els.form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            ask(els.input.value);
        });
        els.input.addEventListener('input', function () {
            els.input.style.height = 'auto';
            els.input.style.height = Math.min(els.input.scrollHeight, 110) + 'px';
        });
        els.input.addEventListener('keydown', function (ev) {
            if (ev.key === 'Enter' && !ev.shiftKey) {
                ev.preventDefault();
                ask(els.input.value);
            }
        });

        paint();
        if (!history.length) {
            addBot(t('intro'), true);
        }
    }

    function paint() {
        if (!els) return;
        els.fab.querySelector('.bt-ai-fab-label').textContent = t('fab');
        els.fab.setAttribute('aria-label', t('fab'));
        els.panel.querySelector('.bt-ai-title').textContent = t('title');
        els.panel.querySelector('.bt-ai-sub').textContent = t('sub');
        els.input.setAttribute('placeholder', t('placeholder'));
        els.input.setAttribute('aria-label', t('placeholder'));
        els.send.textContent = t('send');
        els.note.textContent = t('note');
        els.chips.innerHTML = '';
        var chips = t('chips') || [];
        for (var i = 0; i < chips.length; i++) {
            (function (q) {
                var b = document.createElement('button');
                b.type = 'button';
                b.className = 'bt-ai-chip';
                b.textContent = q;
                b.addEventListener('click', function () { ask(q); });
                els.chips.appendChild(b);
            })(chips[i]);
        }
        if (history.length) {
            if (history[0] && history[0].intro) history[0].content = t('intro');
            els.log.innerHTML = '';
            for (var h = 0; h < history.length; h++) render(history[h].role, history[h].content);
        }
    }

    function toggle(open) {
        els.panel.hidden = !open;
        els.fab.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
            setTimeout(function () { els.input.focus(); }, 30);
        }
    }

    function render(role, content) {
        var div = document.createElement('div');
        div.className = 'bt-ai-msg ' + (role === 'user' ? 'me' : 'bot');
        if (role === 'user') div.textContent = content;
        else div.innerHTML = fmt(content);
        els.log.appendChild(div);
        els.log.scrollTop = els.log.scrollHeight;
        return div;
    }

    function addBot(content, isIntro) {
        history.push({ role: 'assistant', content: content, intro: !!isIntro });
        trim();
        return render('assistant', content);
    }

    function trim() {
        while (history.length > MAX_TURNS) history.shift();
    }

    function pending() {
        var div = document.createElement('div');
        div.className = 'bt-ai-msg bot';
        div.innerHTML = '<span class="bt-ai-dots">\u2022\u2022\u2022</span> ' + esc(t('thinking'));
        els.log.appendChild(div);
        els.log.scrollTop = els.log.scrollHeight;
        return div;
    }

    var logClient = null;
    function logQuestion(text, answered) {
        try {
            if (!window.supabase || !window.supabase.createClient) return;
            if (!logClient) logClient = window.supabase.createClient(CFG.url, CFG.key);
            var signed = false;
            try { signed = !!(window.BT_AUTH && window.BT_AUTH.session()); } catch (e) { signed = false; }
            logClient.from('assistant_questions').insert({
                question: String(text).slice(0, 1200),
                asker: signed ? 'student' : 'visitor',
                answered: !!answered
            }).then(function () { }, function () { });
        } catch (e) { /* the log never breaks the assistant */ }
    }

    function ask(text) {
        var q = String(text || '').trim();
        if (!q) { els.input.focus(); return; }
        if (busy) return;
        busy = true;
        els.send.disabled = true;
        els.input.value = '';
        els.input.style.height = 'auto';

        history.push({ role: 'user', content: q });
        trim();
        render('user', q);
        var wait = pending();

        var payload = { messages: [], lang: lang(), page: pageSlug() };
        for (var i = 0; i < history.length; i++) {
            payload.messages.push({ role: history[i].role, content: history[i].content });
        }

        fetch(ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': CFG.key,
                'Authorization': 'Bearer ' + token()
            },
            body: JSON.stringify(payload)
        }).then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (body) {
                return { ok: res.ok, status: res.status, body: body };
            });
        }).then(function (out) {
            if (wait.parentNode) wait.parentNode.removeChild(wait);
            if (out.ok && out.body && out.body.answer) {
                var node = addBot(out.body.answer);
                logQuestion(q, !!(out.body.sources && out.body.sources.length));
                if (out.body.sources && out.body.sources.length) {
                    var src = document.createElement('div');
                    src.className = 'bt-ai-src';
                    var names = [];
                    for (var s = 0; s < out.body.sources.length && s < 3; s++) {
                        var item = out.body.sources[s];
                        names.push(lang() === 'en' ? (item.title_en || item.title) : (item.title || item.title_en));
                    }
                    src.textContent = t('src') + ': ' + names.join(' \u00b7 ');
                    node.appendChild(src);
                }
            } else if (out.status === 429 || (out.body && out.body.error === 'rate_limited')) {
                addBot(t('errLimit'));
            } else if (out.status === 503 || (out.body && out.body.error === 'busy')) {
                addBot(t('errBusy'));
            } else {
                addBot(t('errNet'));
            }
        }).catch(function () {
            if (wait.parentNode) wait.parentNode.removeChild(wait);
            addBot(t('errNet'));
        }).then(function () {
            busy = false;
            els.send.disabled = false;
            els.input.focus();
        });
    }

    function start() {
        if (!document.body) return;
        build();
        document.addEventListener('bt:langchange', paint);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();

/* bintago announcements: one link to the notice board in every chapter nav */
(function () {
    'use strict';
    function add() {
        var navs = document.querySelectorAll('nav.bt-course-nav');
        for (var i = 0; i < navs.length; i++) {
            var nav = navs[i];
            if (nav.querySelector('a[href$="announcements.html"]')) continue;
            var first = nav.querySelector('a[href]');
            var prefix = '';
            if (first && String(first.getAttribute('href')).indexOf('../') === 0) prefix = '../';
            var a = document.createElement('a');
            a.className = 'bt-pill';
            a.href = prefix + 'announcements.html';
            a.setAttribute('data-en', 'Announcements');
            a.textContent = document.documentElement.getAttribute('data-lang') === 'en' ? 'Announcements' : 'الإعلانات';
            nav.appendChild(a);
        }
    }
    function relabel() {
        var lang = document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
        var links = document.querySelectorAll('nav.bt-course-nav a[href$="announcements.html"]');
        for (var i = 0; i < links.length; i++) {
            links[i].textContent = lang === 'en' ? 'Announcements' : 'الإعلانات';
        }
    }
    function start() { add(); relabel(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
    try {
        new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
    } catch (e) { /* older browsers keep the first label */ }
})();

/* bintago drawing review: the review UI is loaded only on pages that carry
   exercises (article.bt-draw), so the button never shows where there is
   nothing to review. review.js decides the rest. */
(function () {
    'use strict';
    if (window.__btReviewLoader) return;
    window.__btReviewLoader = true;
    function load() {
        if (window.__btReviewBooted) return;
        if (!document.querySelector('article.bt-draw')) return;
        var tag = document.querySelector('script[src*="assets/app.js"]');
        var base = tag ? tag.src.replace(/assets\/app\.js.*$/, '') : '';
        var s = document.createElement('script');
        s.src = base + 'assets/review.js';
        s.defer = true;
        document.head.appendChild(s);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
    else load();
})();
