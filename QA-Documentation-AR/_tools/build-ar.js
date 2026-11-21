// مولّد حالات الاختبار بالعربية — CSV + Markdown + مصفوفة التتبع + ملخص التغطية
const fs = require('fs');
const path = require('path');
const base = path.join(__dirname, '..');

const T = [
  ...require('./tc-ar-1.js'),
  ...require('./tc-ar-2.js'),
  ...require('./tc-ar-3.js'),
  ...require('./tc-ar-4.js'),
];

function ensure(p){ fs.mkdirSync(path.dirname(p), { recursive: true }); }
const headers = ['معرف الحالة','قصة المستخدم','معيار القبول','الوحدة','الميزة','معرف السيناريو','عنوان الحالة','الشروط المسبقة','بيانات الاختبار','خطوات التنفيذ','النتيجة المتوقعة','الأولوية','نوع الاختبار','حالة التنفيذ','الدليل','ملاحظات'];
function csv(rows){ return '\uFEFF' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g,'""') + '"').join(',')).join('\r\n'); }
const rows = T.map(t => [t.id,t.us,t.ac,t.module,t.feature,t.ts,t.title,t.pre,t.data,t.steps.join(' | '),t.expected,t.priority,t.type,'لم تُنفَّذ NOT RUN',t.evidence,t.notes]);
const csvPath = path.join(base,'04-Test-Cases','Detailed-Test-Cases-AR.csv');
ensure(csvPath);
fs.writeFileSync(csvPath, csv([headers,...rows]));

// نسخة Markdown
let md = '# حالات الاختبار التفصيلية — تطبيق القدس لإدارة المشاريع\n\nالإجمالي: **' + T.length + '** حالة اختبار. جميع الحالات: **لم تُنفَّذ NOT RUN**. الأدلة: ملاحظ / مُستنتج / غير معروف.\n\n';
const mods = {};
T.forEach(t => { (mods[t.module] = mods[t.module] || []).push(t); });
for (const m of Object.keys(mods)) {
  md += '\n## ' + m + ' (' + mods[m].length + ' حالة)\n\n';
  mods[m].forEach(t => {
    md += '### ' + t.id + ' — ' + t.title + '\n\n' +
      '| الحقل | القيمة |\n|---|---|\n' +
      '| قصة المستخدم | ' + t.us + ' |\n' +
      '| معيار القبول | ' + t.ac + ' |\n' +
      '| الوحدة / الميزة | ' + t.module + ' / ' + t.feature + ' |\n' +
      '| معرف السيناريو | ' + t.ts + ' |\n' +
      '| الشروط المسبقة | ' + t.pre + ' |\n' +
      '| بيانات الاختبار | ' + t.data + ' |\n' +
      '| خطوات التنفيذ | ' + t.steps.map((s,i)=>(i+1)+'. '+s).join(' ') + ' |\n' +
      '| النتيجة المتوقعة | ' + t.expected + ' |\n' +
      '| الأولوية | ' + t.priority + ' |\n' +
      '| نوع الاختبار | ' + t.type + ' |\n' +
      '| حالة التنفيذ | لم تُنفَّذ NOT RUN |\n' +
      '| الدليل | ' + t.evidence + ' |\n' +
      '| ملاحظات | ' + (t.notes || '—') + ' |\n\n';
  });
}
fs.writeFileSync(path.join(base,'04-Test-Cases','Detailed-Test-Cases-AR.md'), md);

/* ===================== مصفوفة التتبع ===================== */
const rtm = [];
T.forEach(t => rtm.push([t.module,t.feature,t.us,t.ac,t.ts,t.id,t.type,t.priority]));
const rHeaders = ['الوحدة','الميزة','معرف قصة المستخدم','معيار القبول','معرف السيناريو','معرف حالة الاختبار','نوع الاختبار','الأولوية'];
const rPath = path.join(base,'05-Traceability','مصفوفة-التتبع.csv');
ensure(rPath);
fs.writeFileSync(rPath, csv([rHeaders,...rtm]));

// ملخص التغطية لكل ميزة
const feat = {};
T.forEach(t => {
  const k = t.module + ' / ' + t.feature;
  const f = feat[k] = feat[k] || {us:new Set(),ac:new Set(),ts:new Set(),tc:0,types:{}};
  f.us.add(t.us); f.ac.add(t.ac); f.ts.add(t.ts); f.tc++;
  t.type.split('/').forEach(x => f.types[x] = (f.types[x]||0)+1);
});
let cov = '# ملخص تغطية مصفوفة التتبع (مشتق من حالات الاختبار)\n\n| الوحدة / الميزة | قصص المستخدم | معايير القبول | السيناريوهات | حالات الاختبار | الأنواع |\n|---|---|---|---|---|---|\n';
Object.keys(feat).forEach(k => {
  const f = feat[k];
  cov += '| ' + k + ' | ' + [...f.us].join(', ') + ' | ' + f.ac.size + ' | ' + f.ts.size + ' | ' + f.tc + ' | ' + Object.entries(f.types).map(([a,b])=>a+'×'+b).join(', ') + ' |\n';
});
cov += '\n## ملخّص أنواع الاختبار (إجمالي)\n\n';
const allTypes = {};
T.forEach(t => t.type.split('/').forEach(x => allTypes[x] = (allTypes[x]||0)+1));
cov += Object.entries(allTypes).map(([a,b])=>'- ' + a + ': ' + b).join('\n');
cov += '\n';
fs.writeFileSync(path.join(base,'05-Traceability','ملخص-التغطية-AR.md'), cov);

console.log('حالات الاختبار:', T.length, '| صفوف التتبع:', rtm.length);
