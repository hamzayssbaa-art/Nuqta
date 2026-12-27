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
| `harbor.js` | ميناء الحكايات: الحي والسكان والفصل الأول · Harbor of Tales: district, residents, chapter 1 |
| `story.js` | الحوار والمشاهد والحفظ على الجهاز · dialogue, cutscenes, saving on the device |
| `story-data.js` | نص القصة باللغتين · the story script in both languages |

ملفات الحكايات لا تُحمَّل إلا عند دخول «الحكايات»، فلا تبطئ الصفحة الأولى. العوالم القديمة لا تتغير: `dev/legacy-fingerprint.js` يتحقق من ذلك. · The Tales files load only when Tales is opened, so the first screen stays light. The original worlds never change: `dev/legacy-fingerprint.js` checks this.

نصوص الآيات العربية مطابقة لنص [تنزيل](https://tanzil.net) حرفًا وتشكيلًا (دون علامات الوقف). المعاني الإنجليزية من صياغة الموقع وليست ترجمة معتمدة. · The Arabic verses match the Tanzil text letter for letter, vowels included (pause marks not compared). The English meanings are this site's own wording, not an established translation.
