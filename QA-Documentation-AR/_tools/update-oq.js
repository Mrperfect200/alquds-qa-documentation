// تحديث حالات الأسئلة المفتوحة بعد وصول عقد الـ API v1.0
const fs = require('fs');

const answered = ['OQ-001','OQ-002','OQ-009','OQ-010','OQ-013','OQ-018','OQ-020','OQ-023','OQ-027','OQ-029','OQ-035'];

function update(file, statusText, headerRow, newRows) {
  let txt = fs.readFileSync(file, 'utf8');
  const lines = txt.split(/\r?\n/);
  const out = lines.map(line => {
    const m = line.match(/^\|\s*(OQ-\d{3})\s*\|/);
    if (m && answered.includes(m[1])) {
      // استبدل آخر خلية OPEN
      return line.replace(/\|\s*(OPEN|مفتوح)\s*\|\s*$/, '| ' + statusText + ' |');
    }
    return line;
  });
  txt = out.join('\n');
  txt = txt.replace(/\s*$/, '\n') + '\n' + newRows;
  fs.writeFileSync(file, txt);
  console.log('updated', file);
}

update('QA-Documentation/06-Requirements/Open-Questions.md', 'ANSWERED (contract v1.0)',
'',
`
## New questions raised by API Contract v1.0 (17 Nov 2026)

| ID | Module | Feature | Missing Requirement / Ambiguity | Why It Matters | Related Scenarios | Question for Product Owner / Developer | Status |
|---|---|---|---|---|---|---|---|
| OQ-037 | Auth | OTP | OTP delivery channel (email vs SMS), resend policy, attempt limits and rate-limit thresholds are not specified | Blocks auth test design precision | TS-AUTH-004/006 | Which channel delivers OTP, how many resends, how many failed attempts before lockout, and what are the rate limits? | OPEN |
| OQ-038 | Documents | Upload limit | CONFLICT: UI states 20 MB, contract suggests 15 MB max | Boundary tests and user expectations | TS-DOC-013 | Which limit is authoritative for production? | OPEN |
| OQ-039 | Documents | Status enum | CONFLICT: UI observed مسودة/مقدم, contract defines مسودة/معتمد/مستبدل | Data migration and approval flow | TS-DOC-012 | Which enum ships, and how are existing documents migrated? | OPEN |
| OQ-040 | Documents | Visibility enum | CONFLICT: UI offers داخلي/خاص بالمهمة/قابل للمشاركة مع المالك, contract uses "عام" | Owner sharing rules | TS-DOC-011 | Confirm final visibility values and owner-facing rules. | OPEN |
| OQ-041 | Auth | rememberMe | rememberMe is sent but its effect on token lifetime is undefined | Session security | TS-AUTH-003 | Does rememberMe extend expiresInSec beyond 86400? What is the max? | OPEN |
| OQ-042 | API | Environments | Base URL is a placeholder (api.example.com/v1); versioning and environment strategy undefined | Test environment targeting | All API cases | Provide real base URLs per environment and the versioning policy. | OPEN |
`);

update('QA-Documentation-AR/06-Requirements/Open-Questions-AR.md', 'مُجاب (عقد v1.0)',
'',
`
## أسئلة جديدة أثارها عقد الـ API v1.0 (17 نوفمبر 2026)

| المعرف | الوحدة | الميزة | المتطلب الغائب / الغموض | لماذا يهم | السيناريوهات ذات الصلة | السؤال لمالك المنتج / المطور | الحالة |
|---|---|---|---|---|---|---|---|
| OQ-037 | المصادقة | OTP | قناة إرسال OTP (بريد أم SMS) وسياسة إعادة الإرسال وحدود المحاولات وعتبات المعدل غير محددة | تمنع دقة تصميم اختبارات المصادقة | TS-AUTH-004/006 | أي قناة ترسل OTP، وكم إعادة إرسال، وكم محاولة فاشلة قبل القفل، وما حدود المعدل؟ | مفتوح |
| OQ-038 | المستندات | حد الرفع | تعارض: الواجهة تعلن 20MB والعقد يشير إلى 15MB كحد أقصى | اختبارات الحدود وتوقعات المستخدم | TS-DOC-013 | أي حد هو المرجع في الإنتاج؟ | مفتوح |
| OQ-039 | المستندات | تعداد الحالة | تعارض: الواجهة المرصودة مسودة/مقدم، والعقد يعرّف مسودة/معتمد/مستبدل | ترحيل البيانات وتدفق الاعتماد | TS-DOC-012 | أي تعداد سيُطلق، وكيف تُرحّل المستندات الحالية؟ | مفتوح |
| OQ-040 | المستندات | تعداد الإتاحة | تعارض: الواجهة داخلي/خاص بالمهمة/قابل للمشاركة مع المالك، والعقد يستخدم «عام» | قواعد المشاركة مع المالك | TS-DOC-011 | أكّد قيم الإتاحة النهائية وقواعد ظهورها للمالك. | مفتوح |
| OQ-041 | المصادقة | rememberMe | يُرسل rememberMe لكن أثره على عمر التوكن غير معرّف | أمان الجلسة | TS-AUTH-003 | هل يمدد rememberMe الصلاحية بعد 86400؟ وما الحد الأقصى؟ | مفتوح |
| OQ-042 | الـ API | البيئات | رابط الأساس عنصر نائب (api.example.com/v1)؛ استراتيجية الإصدارات والبيئات غير معرّفة | استهداف بيئة الاختبار | كل حالات الـ API | وفر الروابط الحقيقية لكل بيئة وسياسة الإصدارات. | مفتوح |
`);
