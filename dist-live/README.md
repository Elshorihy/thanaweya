# نسخة الموقع الحيّة — ٢٢ ديسمبر ٢٠٢٦

المجلد ده فيه **نُسخ بالحرف** من الملفات اللي بتتقدّم على البرودكشن:

- الموقع: https://thanaweya.sheenomatp.workers.dev
- Worker: `thanaweya` (نسخة ١٥١٦، اتنشرت ٢٢ ديسمبر ٢٠٢٦)
- تاريخ السحب: ٢٢ ديسمبر ٢٠٢٦

## اللي جوه

| ملف | الحجم (بايت) | مصدره |
| --- | --- | --- |
| `index.html` | 4,824 | `/` |
| `app.js` | 770,820 | `/assets/app.js` |
| `index.css` | 192,312 | `/assets/index.css` |
| `manifest.webmanifest` | 641 | `/manifest.webmanifest` |
| `sw.js` | 2,562 | `/sw.js` |
| `logo-fix.css` | 973 | `/logo-fix.css` |
| `admin.html` | 49,465 | `/admin` |
| `join.js` | 4,616 | `/join.js` (بيتقدّم من الـWorker نفسه) |
| `js/owner-shortcut.js` | 370 | `/js/owner-shortcut.js` |
| `icons/thanaweya-palestine-192.jpg` | 9,696 | `/icons/thanaweya-palestine-192.jpg` |
| `robots.txt` | 86 | `/robots.txt` |
| `sitemap.xml` | 465 | `/sitemap.xml` |

سكربت السيرفر الحيّ (الـWorker) موجود في `../live-worker/index.js` — وده **مش مضغوط**، مقروء كما هو منشور.


### ملفات /assets/ الإضافية (chunks)

`app.js` بيحمّل ملفات تانية بشكل ديناميكي من نفس مجلد `/assets/`، ولازم تكون معاه:

| ملف | الحجم (بايت) |
| --- | --- |
| `assets/jspdf.es.min.js` | 397,509 |
| `assets/html2canvas.js` | 199,209 |
| `assets/index.es.js` | 151,436 |
| `assets/purify.es.js` | 30,468 |

لو أي واحد منهم ناقص، تصدير PDF أو مشاركة صورة الإحصائيات بتفشل.

## مهم

- **سورس الواجهة الحقيقي مش موجود في الريبو.** اللي في `src/` هو حالة ٢٢ نوفمبر ٢٠٢٦، والموقع الحيّ متقدّم عليه بحوالي شهر (غرف المذاكرة بالصوت والكاميرا، المتصدرين والعملات، الريديزاين، ريل السشن، تسجيل جوجل، إشعارات...).
- `app.js` هو ناتج بناء Vite/React **مضغوط بدون source maps**، فمفيش طريقة تسترجع منه السورس الأصلي بالحرف.
- الهدف من النسخة دي: يبقى فيه مرجع موثّق للي شغّال فعلاً، وأي تغيير مستقبلي يتعمل على سورس حقيقي ثم ينشر.
