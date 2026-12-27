# النقطة والواحد · The Point and the One

رحلة تفاعلية من الذرة إلى النور، وعوالم مولّدة تستكشفها كما في غوغل إيرث، ومقال في التوحيد. بالعربية والإنجليزية.

An interactive journey from the atom to the light, generated worlds to explore, and an essay on how the idea of many gods leads to one. In Arabic and English.

## التشغيل · Run

افتح `index.html` في أي متصفح حديث. لا يحتاج إلى بناء أو تثبيت.
Open `index.html` in any modern browser. There is nothing to build or install.

- `?lang=ar` / `?lang=en` لاختيار اللغة · sets the language
- `#worlds`, `#essay`, `#world-7`, `#harbor` روابط مباشرة · direct links

## النشر · Publish with GitHub Pages

Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
مع الخطة المجانية يجب أن يكون المستودع عامًا · on GitHub's free plan the repository must be public.

## الملفات · Files

| File | المحتوى · Contents |
|---|---|
| `index.html` | الصفحة والتصميم والمقال باللغتين · page, styles, essay in both languages |
| `data.js` | مراحل الرحلة والعوالم والأسئلة بالعربية · stages, worlds, questions (Arabic) |
| `lang.js` | النص الإنجليزي ونصوص الواجهة · English text and interface strings |
| `engine.js` | محرك WebGL والتضاريس · WebGL engine, terrain, scenery |
| `creatures.js` | بناء المخلوقات · creature builder |
| `app.js` | الرحلة والتفاعل · journey and interaction |
| `toon.js` | أسلوب الأنمي: تظليل بدرجات، وخط خارجي، وسماء مرسومة، ومطر · anime style: banded light, outlines, painted sky, rain |
| `hero.js` | المسافر وأهل الميناء · the traveler and harbor folk |
| `tales.js` | محرك الحكايات: المشي والطيران والسكان والكاميرا وخريطة البحر والسفر والحفظ · tales engine: walking, flight, residents, camera, sea map, travel, saving |
| `w-harbor.js` | ميناء الحكايات والقصة الكبرى · Harbor of Tales and the grand story |
| `w-giants.js`, `story-giants.js` | مدن العمالقة النائمين · Cities of the Sleeping Giants |
| `w-tower.js`, `story-tower.js` | برج المرايا: سبعة طوابق بألغاز مرايا · Tower of Mirrors: seven floors of mirror puzzles |
| `w-isles.js`, `story-isles.js` | أرخبيل الرحّالة: لوحات بمصادرها ووسوم «تاريخ» و«أدب» و«خيال» · Travelers' Archipelago: sourced plaques tagged history, literature or fiction |
| `story.js` | الحوار والمشاهد والحفظ على الجهاز · dialogue, cutscenes, saving on the device |
| `story-data.js` | نص القصة باللغتين · the story script in both languages |

ملفات الحكايات لا تُحمَّل إلا عند دخول «الحكايات»، وكل عالم جديد لا يُحمَّل إلا عند الإبحار إليه، فلا تبطئ الصفحة الأولى. تظليل الأنمي في العوالم القديمة يغيّر الرسم فقط، لا توليد العوالم. العوالم القديمة لا تتغير: `dev/legacy-fingerprint.js` يتحقق من ذلك. · The Tales files load only when Tales is opened, and each new world loads only when you sail to it, so the first screen stays light. The anime shading on the original worlds changes drawing only, never world generation. The original worlds never change: `dev/legacy-fingerprint.js` checks this.

نصوص الآيات العربية مطابقة لنص [تنزيل](https://tanzil.net) حرفًا وتشكيلًا (دون علامات الوقف). المعاني الإنجليزية من صياغة الموقع وليست ترجمة معتمدة. · The Arabic verses match the Tanzil text letter for letter, vowels included (pause marks not compared). The English meanings are this site's own wording, not an established translation.
