// Remove answered OQs (API Contract v1.0) and narrow the partially answered ones.
const fs = require('fs');
const path = require('path');
const base = 'D:/qdus.everon';

const DELETE = ['OQ-002', 'OQ-010', 'OQ-013', 'OQ-018', 'OQ-027', 'OQ-029', 'OQ-035'];

const NARROW = {
  'QA-Documentation/06-Requirements/Open-Questions.md': {
    'OQ-001': '| OQ-001 | Authentication | Password policy | Password complexity / length / expiry policy is not defined (login flow, reset and session lifetime are now answered by contract v1.0) | Password validation tests | TS-UI-007, TS-AUTH-003 | What password complexity/length rules apply, and does the password expire? | OPEN |',
    'OQ-009': '| OQ-009 | Tasks | Status | Contract fixes pause-reason, engineer completion and the inspection gate, but the full transition matrix is still undefined (can مكتملة reopen? can ملغاة → قيد التنفيذ?) | Core workflow rule | TS-TSK-013 | Provide the remaining allowed transitions and who may apply them. | OPEN |',
    'OQ-020': '| OQ-020 | Financial | Reversal | Contract fixes the mandatory reason and status معكوس, but cascades to linked owner claims/allocations on reversal are still undefined | Financial integrity | TS-FIN-012/013 | On reversal, which owner claims/allocations are released and in what order? | OPEN |',
    'OQ-023': '| OQ-023 | Owner Account | Receipts | Contract defines reverse (reversed=true) and refund, but allocation details stay vague ("allocation adjustments") | Cascade correctness | TS-OWN-011 | On refund/reversal, which claims are un-allocated and how does the advance balance change? | OPEN |',
  },
  'QA-Documentation-AR/06-Requirements/Open-Questions-AR.md': {
    'OQ-001': '| OQ-001 | المصادقة | سياسة كلمة المرور | سياسة تعقيد/طول/انتهاء كلمة المرور غير معرّفة (تدفق الدخول وإعادة التعيين وعمر الجلسة أصبحت مُجابة بعقد v1.0) | اختبارات تحقق كلمة المرور | TS-UI-007، TS-AUTH-003 | ما قواعد تعقيد/طول كلمة المرور، وهل تنتهي صلاحيتها؟ | مفتوح |',
    'OQ-009': '| OQ-009 | المهام | الحالة | العقد يثبّت سبب التوقف ومنع إكمال المهندس وبوابة الفحص، لكن مصفوفة الانتقالات الكاملة ما زالت غير معرّفة (هل تُفتح مكتملة؟ هل ملغاة ← قيد التنفيذ؟) | قاعدة سير العمل الأساسية | TS-TSK-013 | وفّر الانتقالات المسموحة المتبقية ومن ينفذها. | مفتوح |',
    'OQ-020': '| OQ-020 | المالية | العكس | العقد يثبّت السبب الإلزامي والحالة معكوس، لكن تعاقبات العكس على مطالبات/تخصيصات المالك ما زالت غير معرّفة | سلامة مالية | TS-FIN-012/013 | عند العكس، أي مطالبات/تخصيصات مالك تُحرَّر وبأي ترتيب؟ | مفتوح |',
    'OQ-023': '| OQ-023 | حساب المالك | الإيصالات | العقد يعرّف العكس (reversed=true) والرد، لكن تفاصيل التخصيص تبقى غامضة («تعديلات التخصيص») | صحة التعاقبات | TS-OWN-011 | عند الرد/العكس، أي مطالبات تُلغى تخصيصاتها وكيف يتغير رصيد المقدم؟ | مفتوح |',
  },
};

function pruneOq(file) {
  const lines = fs.readFileSync(path.join(base, file), 'utf8').split(/\r?\n/);
  const out = [];
  let removed = 0, narrowed = 0;
  for (const line of lines) {
    const m = line.match(/^\|\s*(OQ-\d{3})\s*\|/);
    if (m && DELETE.includes(m[1])) { removed++; continue; }
    if (m && NARROW[file] && NARROW[file][m[1]]) { out.push(NARROW[file][m[1]]); narrowed++; continue; }
    out.push(line);
  }
  fs.writeFileSync(path.join(base, file), out.join('\n'));
  console.log(`${file}: removed ${removed}, narrowed ${narrowed}`);
}

function rep(file, from, to, expected = 1) {
  const p = path.join(base, file);
  let txt = fs.readFileSync(p, 'utf8');
  const count = txt.split(from).length - 1;
  if (count !== expected) throw new Error(`[${file}] expected ${expected} match(es), found ${count} for: ${from.slice(0, 80)}`);
  txt = txt.split(from).join(to);
  fs.writeFileSync(p, txt);
}

pruneOq('QA-Documentation/06-Requirements/Open-Questions.md');
pruneOq('QA-Documentation-AR/06-Requirements/Open-Questions-AR.md');

/* ---------- OQ file intros ---------- */
rep('QA-Documentation/06-Requirements/Open-Questions.md',
  'Status values: OPEN / ANSWERED. Every item blocks or de-risks specific test scenarios.',
  'Status values: OPEN only — questions answered by API Contract v1.0 were removed from this register. Every item blocks or de-risks specific test scenarios.');
rep('QA-Documentation-AR/06-Requirements/Open-Questions-AR.md',
  'قيم الحالة: مفتوح OPEN / مُجاب. كل بند يمنع أو يخفّض مخاطر سيناريوهات اختبار محددة.',
  'قيم الحالة: مفتوح OPEN فقط — أُزيلت الأسئلة المُجابة بعقد الـ API v1.0 من هذا السجل. كل بند يمنع أو يخفّض مخاطر سيناريوهات اختبار محددة.');

/* ---------- Test-case source (regenerated afterwards) ---------- */
const enCases = 'QA-Documentation/_tools/cases-api.js';
rep(enCases, "notes:'Closes OQ-029 logout gap'", "notes:'Contract §4 defines POST /auth/logout'");
rep(enCases, "notes:'Closes OQ-002 for the documented matrix'", "notes:'Matches contract §2 matrix'");
rep(enCases, "notes:'Closes OQ-013 for creation'", "notes:'Per contract §11'");
rep(enCases, "notes:'Closes OQ-013 round lifecycle'", "notes:'Per contract §11 lifecycle'");
rep(enCases, "notes:'Closes OQ-010'", "notes:'Per contract §10 rule'");
rep(enCases, "notes:'Closes OQ-027 partially'", "notes:'Per contract §5'");
rep(enCases, "notes:'Closes OQ-020 partially'", "notes:'Reason rule fixed; cascades still open (OQ-020)'");
rep(enCases, "notes:'Confirms OQ-004 date rule'", "notes:'Date rule documented; length limits still open (OQ-004)'");

const arCases = 'QA-Documentation-AR/_tools/tc-ar-4.js';
rep(arCases, "notes:'يسد فجوة تسجيل الخروج (OQ-029)'", "notes:'عقد §4 يعرّف POST /auth/logout'");
rep(arCases, "notes:'يسد OQ-002 للمصفوفة الموثقة'", "notes:'يطابق مصفوفة §2'");
rep(arCases, "notes:'يسد OQ-013 للإنشاء'", "notes:'وفق عقد §11'");
rep(arCases, "notes:'يسد OQ-013 لدورة الجولات'", "notes:'وفق دورة حياة §11'");
rep(arCases, "notes:'يسد OQ-010'", "notes:'وفق قاعدة §10'");
rep(arCases, "notes:'يسد OQ-027 جزئياً'", "notes:'وفق عقد §5'");
rep(arCases, "notes:'يسد OQ-020 جزئياً'", "notes:'قاعدة السبب مثبتة؛ التعاقبات ما زالت مفتوحة (OQ-020)'");
rep(arCases, "notes:'يؤكد قاعدة التواريخ OQ-004'", "notes:'قاعدة التواريخ موثقة؛ حدود الأطوال ما زالت مفتوحة (OQ-004)'");

/* ---------- Module inventory ---------- */
rep('QA-Documentation/01-Module-Inventory/Module-Feature-Inventory.md', 'Closes logout gap (OQ-029)', 'Contract §4 defines logout');
rep('QA-Documentation/01-Module-Inventory/Module-Feature-Inventory.md', 'Resolves OQ-002 for documented cells', 'Contract §2 matrix');
rep('QA-Documentation/01-Module-Inventory/Module-Feature-Inventory.md', 'Closes OQ-013', 'Contract §11 lifecycle');
rep('QA-Documentation/01-Module-Inventory/Module-Feature-Inventory.md', 'Closes OQ-027 partially', 'Contract §5');
rep('QA-Documentation-AR/01-Module-Inventory/Module-Feature-Inventory-AR.md', 'يسد فجوة الخروج (OQ-029)', 'عقد §4 يعرّف الخروج');
rep('QA-Documentation-AR/01-Module-Inventory/Module-Feature-Inventory-AR.md', 'يسد OQ-002 للخلايا الموثقة', 'مصفوفة §2');
rep('QA-Documentation-AR/01-Module-Inventory/Module-Feature-Inventory-AR.md', 'يسد OQ-013', 'دورة حياة §11');
rep('QA-Documentation-AR/01-Module-Inventory/Module-Feature-Inventory-AR.md', 'يسد OQ-027 جزئياً', 'عقد §5');

/* ---------- User stories ---------- */
rep('QA-Documentation/02-User-Stories/User-Stories.md', '(closes OQ-029 logout gap)', '(contract §4)');
rep('QA-Documentation/02-User-Stories/User-Stories.md', '(contract §2 matrix; closes OQ-002 for documented cells)', '(contract §2 matrix)');
rep('QA-Documentation/02-User-Stories/User-Stories.md', '(contract §5; closes OQ-027 partially)', '(contract §5)');
rep('QA-Documentation-AR/02-User-Stories/User-Stories-AR.md', '(يسد فجوة تسجيل الخروج OQ-029)', '(عقد §4)');
rep('QA-Documentation-AR/02-User-Stories/User-Stories-AR.md', '(مصفوفة §2؛ يسد OQ-002 للخلايا الموثقة)', '(مصفوفة §2)');
rep('QA-Documentation-AR/02-User-Stories/User-Stories-AR.md', '(عقد §5؛ يسد OQ-027 جزئياً)', '(عقد §5)');

/* ---------- Discovery log ---------- */
rep('QA-Documentation/08-Discovery-Evidence/Discovery-Log.md', 'closes the login/logout blind spot (OQ-001/029)', 'closes the login/logout blind spot (formerly OQ-001/029)');
rep('QA-Documentation/08-Discovery-Evidence/Discovery-Log.md', '(closes OQ-002 for documented cells)', '(contract §2 matrix)');
rep('QA-Documentation/08-Discovery-Evidence/Discovery-Log.md', '(closes OQ-013)', '(contract §11)');
rep('QA-Documentation-AR/08-Discovery-Evidence/Discovery-Log-AR.md', '(OQ-001/029)', '(سابقاً OQ-001/029)');
rep('QA-Documentation-AR/08-Discovery-Evidence/Discovery-Log-AR.md', '(يسد OQ-002 للخلايا الموثقة)', '(مصفوفة §2)');
rep('QA-Documentation-AR/08-Discovery-Evidence/Discovery-Log-AR.md', '(يسد OQ-013)', '(عقد §11)');

/* ---------- Risk: blocking-unknowns list ---------- */
rep('QA-Documentation/07-Risk-Assessment/QA-Risk-Assessment.md',
`1. Status transition matrix (tasks/projects) undefined → blocks negative workflow tests (OQ-009/005).
2. Financial figure formulas undefined (overdue, owner due) → blocks verification of the most critical numbers (OQ-021).
3. Permission matrix undefined → blocks all negative-access tests (OQ-002).
4. Inspection round lifecycle undefined → blocks quality-gate tests (OQ-013).
5. No login/logout discovered → session/security suite cannot start without credentials (OQ-001, OQ-029).`,
`1. Remaining status transitions (reopen مكتملة, reactivate ملغاة/متوقفة) still undefined → limits negative workflow tests (OQ-009, OQ-005).
2. Financial figure formulas undefined (overdue, owner due) → blocks verification of the most critical numbers (OQ-021).
3. Reversal/refund cascades to owner claims and allocations undefined (OQ-020, OQ-023).
4. Real API base URLs and role credentials for the test environment not supplied (OQ-042).`);

rep('QA-Documentation-AR/07-Risk-Assessment/QA-Risk-Assessment-AR.md',
`1. مصفوفة انتقالات الحالة (مهام/مشاريع) غير معرّفة ← تمنع اختبارات سير العمل السلبية (OQ-009/005).
2. معادلات الأرقام المالية غير معرّفة (المتأخرة، مستحق المالك) ← تمنع التحقق من أخطر الأرقام (OQ-021).
3. مصفوفة الصلاحيات غير معرّفة ← تمنع كل اختبارات الوصول السلبية (OQ-002).
4. دورة حياة جولات الفحص غير معرّفة ← تمنع اختبارات بوابة الجودة (OQ-013).
5. لا تسجيل دخول/خروج مكتشف ← مجموعة الجلسة/الأمان لا تبدأ بلا بيانات اعتماد (OQ-001، OQ-029).`,
`1. الانتقالات المتبقية للحالة (إعادة فتح مكتملة، إعادة تنشيط ملغاة/متوقفة) ما زالت غير معرّفة ← تحدّ من اختبارات سير العمل السلبية (OQ-009، OQ-005).
2. معادلات الأرقام المالية غير معرّفة (المتأخرة، مستحق المالك) ← تمنع التحقق من أخطر الأرقام (OQ-021).
3. تعاقبات العكس/الرد على مطالبات وتخصيصات المالك غير معرّفة (OQ-020، OQ-023).
4. روابط الـ API الحقيقية وبيانات اعتماد الأدوار لبيئة الاختبار غير متوفرة (OQ-042).`);

/* ---------- READMEs ---------- */
rep('QA-Documentation/README.md',
  '- 42 open questions (11 answered by API Contract v1.0; 5 flagged business-critical ❗)',
  '- 35 open questions (7 answered by API Contract v1.0 were removed from the register; 5 flagged business-critical ❗)');
rep('QA-Documentation/README.md',
  '1. Get answers to OQ-001 (login/credentials), OQ-002 (permission matrix), OQ-009/010/013/021 before executing security/financial suites.',
  '1. Get answers to OQ-009 (remaining task transitions), OQ-020/023 (reversal & refund cascades), OQ-021 (financial formulas) and OQ-037/038 (OTP limits, upload limit) before executing the security/financial suites.');
rep('QA-Documentation/README.md',
  '4. Request API documentation to enable API/security execution (OQ-035).',
  '4. Confirm real API base URLs per environment (OQ-042) to enable API/security execution.');

rep('QA-Documentation-AR/README.md',
  '- 42 سؤالاً مفتوحاً (11 مُجاب من عقد الـ API v1.0؛ 5 منها حرجة ❗)',
  '- 35 سؤالاً مفتوحاً (أُزيلت 7 أسئلة مُجابة من عقد الـ API v1.0 من السجل؛ 5 منها حرجة ❗)');
rep('QA-Documentation-AR/README.md',
  '1. الحصول على إجابات الأسئلة 001 (تسجيل الدخول)، 002 (مصفوفة الصلاحيات)، 009/010/013/021 قبل تنفيذ اختبارات الأمان والمالية.',
  '1. الحصول على إجابات الأسئلة 009 (الانتقالات المتبقية للمهام)، 020/023 (تعاقبات العكس والرد)، 021 (المعادلات المالية)، 037/038 (حدود OTP وحد الرفع) قبل تنفيذ اختبارات الأمان والمالية.');
rep('QA-Documentation-AR/README.md',
  '4. طلب توثيق الـ API لتمكين اختبارات الـ API/الأمان (سؤال 035).',
  '4. تأكيد روابط الـ API الحقيقية لكل بيئة (سؤال 042) لتمكين اختبارات الـ API/الأمان.');

console.log('all replacements applied');
