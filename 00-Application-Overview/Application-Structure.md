# Application Structure Inventory — Alquds PM

Legend: **OBS** = OBSERVED (directly visible), **PART** = Partially Discovered, **UNK** = Unknown/not visible in preview.

```
Alquds Project Management (https://alquds.everonltd.com/)
│
├── Global Shell
│   ├── Sidebar navigation (OBS): Dashboard | Projects | My tasks (badge count) | Inspections |
│   │   Documents & drawings | Financial | Templates & procedures | Team & access
│   ├── Sidebar profile card (OBS): avatar initial, name, role — click had no visible menu (UNK)
│   ├── Top bar (OBS): page title, language toggle (عربي/English), dark-mode toggle,
│   │   notification bell (opens drawer), avatar button
│   └── Notifications drawer "الإشعارات والمتابعة" (OBS): overdue-task items with due dates
│
├── M01 Dashboard (لوحة المتابعة)
│   ├── Banner CTA "مشروع جديد" (OBS)
│   ├── KPI cards: Active projects / Tasks in progress / Late tasks / Awaiting review (OBS)
│   ├── Current projects list (3 cards, progress %, engineer, delivery) + "عرض الكل" (OBS)
│   ├── "Needs attention" priority list (late + for-review items) + "الانتقال إلى المهام" (OBS)
│   ├── Task distribution chart by status (6 statuses, counts) (OBS)
│   └── Latest updates activity feed (OBS)
│
├── M02 Projects
│   ├── Project list (cards: status badge, code PRJ-YYYY-NNN, name, location, owner,
│   │   engineer, task-completion %, delivery date, "فتح المشروع") (OBS)
│   ├── Search box "ابحث بالاسم أو المهندس…" (OBS)
│   ├── Create Project drawer (OBS — form fields in §Form-01) + activity template checkboxes
│   └── Project Details (per project)
│       ├── Overview tab: project info card, task-completion card, financial summary strip,
│       │   project tasks table (OBS)
│       ├── Tasks tab (OBS) → see M03
│       ├── Documents & drawings tab (OBS) → see M05
│       ├── Inspections & handovers tab (OBS) → see M04
│       ├── Expenses tab (OBS) → see M06
│       ├── Owner account tab (OBS) → see M07
│       └── Activity log tab (OBS): event feed (actor + timestamp)
│       └── "تقرير المشروع" button (PART — not opened; report format UNK)
│
├── M03 Tasks (project Tasks tab + My tasks module — shared components)
│   ├── Tasks table: Task/Project | Stage & location | Responsible engineer | Due date
│   │   (with "متأخرة" badge) | Status | [row actions] (OBS)
│   ├── Search box + status filter (7 options) + "تصدير Excel CSV" (OBS)
│   ├── "إضافة مهمة" / "مهمة جديدة" drawer (OBS — form in §Form-02)
│   ├── Task detail drawer (OBS — §Form-03): status update, inspection-required notice,
│   │   reassign engineer, due date, owner-confirmation checkbox, attachments, linked documents, comments
│   └── My tasks page "مهامي وفريق العمل" (OBS): cross-project task list, same controls
│
├── M04 Inspections (سجل الفحوصات)
│   ├── Inspection registry table: Inspection form | Project/Location | Round | Engineer | Status (OBS, empty in demo)
│   ├── "إنشاء فحص" → Start New Inspection drawer (OBS — §Form-04)
│   └── Empty state: "choose one of the handover forms imported from your files" (OBS)
│   └── (from Task detail) "فتح نموذج فحص" → same Start New Inspection drawer (OBS)
│
├── M05 Documents & Drawings
│   ├── Document registry (search by name or engineer; empty in demo) (OBS)
│   ├── Upload drawer "إضافة مستند / إصدار" (OBS — §Form-05)
│   └── Project Documents tab shows same upload + empty state (OBS)
│
├── M06 Financial (الإدارة المالية)
│   ├── Per-project financial cards: Approved cost | Owner collections | Owner due (OBS)
│   ├── Expense registry table: Expense/Supplier (EXP-code · supplier · invoice) | Date |
│   │   Amount EGP | Paid | Status | Actions (سداد / عكس / اعتماد) (OBS)
│   ├── "تسجيل مصروف" drawer (OBS — §Form-06)
│   └── Export Excel CSV (OBS)
│
├── M07 Owner Account (حساب المالك — project sub-tab)
│   ├── Contract figures strip: Agreement value | Additional claims | Remaining to claim |
│   │   Unallocated advance | Overdue amounts (OBS)
│   ├── Claims table (البيان | نوع المطالبة | التاريخ | الاستحقاق | المبلغ | الحالة) + "مطالبة جديدة" (OBS)
│   ├── Claim status actions: "تصحيح" on approved claim (OBS)
│   ├── Collections table (التاريخ | المبلغ | طريقة الدفع | المرجع | التخصيص | actions
│   │   رد مبلغ / عكس الإيصال) + "تسجيل دفعة" (OBS)
│   └── "طباعة / حفظ PDF" (OBS)
│
├── M08 Templates & Procedures (القوالب والإجراءات)
│   ├── Banner: "31 صفحة فحص محفوظة كقوالب مستقلة" + auto-import warning (OBS)
│   ├── Source file links: inspection-forms.pdf, work-activities.pdf, procedures.pdf (OBS)
│   ├── Activity templates (7 cards): تجهيز وحفر(5) الأساسات(8) الهيكل الإنشائي(15)
│   │   المباني(4) التشطيبات(29) التصميم(7) التراخيص(12) + "تعديل القالب" (OBS)
│   ├── Inspection templates (31 page cards, version 1, "مستورد — للمراجعة قبل الاستخدام") (OBS)
│   ├── Inspection template editor drawer: name* + items textarea (one per line) (OBS)
│   ├── Activity template editor drawer: same shape (OBS)
│   ├── Original procedures reference (14 pages) & activities reference (8 pages) groups (OBS)
│   └── Editor note: "يطبق التعديل على السجلات الجديدة فقط" (OBS)
│
└── M09 Team & Access (الفريق والصلاحيات)
    ├── Members table: Name | Email | Permission badges (OBS)
    ├── "إضافة عضو" drawer (OBS — §Form-07)
    ├── Finance-scope note (OBS)
    ├── "النسخ الاحتياطية والاستعادة" info modal (OBS — informational only)
    └── Note: adding member does NOT send an invitation email (OBS)
```

## Form Inventories (read-only inspection)

### §Form-01 Create Project (إنشاء مشروع جديد)
| Field | Type | Required | Default/Options |
|---|---|---|---|
| اسم المشروع | text | * | — |
| اسم المالك / العميل | text | * | — |
| رقم الهاتف | text | — | project 1 shows "01000000000" |
| البريد الإلكتروني | text | — | project 1 shows "—" |
| عنوان المشروع | text | * | — |
| رابط الخريطة | text | — | — |
| المهندس المسؤول | select | * | مدير المشاريع / م. أحمد حسن / م. سارة علي / م. عمر محمود |
| نطاق الأعمال | text | * | — |
| عدد الأدوار شامل الأرضي | number | * | default 1 |
| المساحة بالمتر المربع | number | — | — |
| تاريخ البداية | date | * | — |
| تاريخ التسليم | date | * | — |
| قيمة العقد / الأتعاب | number | * | — |
| ميزانية المصروفات | number | — | — |
| حالة المشروع | select | * | مخطط (default) / نشط / متوقف / مكتمل / مؤرشف |
| العملة | select | * | EGP only |
| وصف المشروع | textarea | — | — |
| Activity templates | checkboxes ×7 | — | unchecked |
Buttons: إلغاء / حفظ

### §Form-02 Add Task (إضافة مهمة)
| Field | Type | Required | Options/Default |
|---|---|---|---|
| المشروع | select | * | 3 demo projects |
| عنوان المهمة | text | * | — |
| المهندس المسؤول | select | * | 4 users |
| المرحلة | select | * | 7 stages |
| الدور / الموقع | text | — | — |
| الأولوية | select | — | منخفضة/متوسطة/عالية |
| تاريخ البداية | date | — | — |
| تاريخ الاستحقاق | date | * | default = today (2026-11-15) |
| وصف المهمة | textarea | — | — |
| تتطلب نموذج فحص معتمداً قبل الإغلاق | checkbox | — | unchecked |

### §Form-03 Task Detail Drawer (observed on task "استلام حديد تسليح الأعمدة")
- Header: category "بناء · إدارة المشاريع", title, close button.
- Badges: status "للمراجعة", stage · floor.
- Facts: المهندس المسؤول، موعد الاستحقاق، المشروع، يتطلب فحصاً = "نعم — اعتماد مطلوب".
- Description ("لا توجد تفاصيل إضافية." when empty).
- تحديث الحالة select (7 statuses) + "حفظ الحالة" (disabled until selection).
- Inspection-required notice + "فتح نموذج فحص".
- إعادة إسناد إلى مهندس * (select) + موعد الاستحقاق * (date, prefilled) +
  checkbox "تم استلام تأكيد المالك للتصميم" + "حفظ تفاصيل وإسناد المهمة".
- صور ومرفقات المهمة: "إضافة صورة أو مرفق" (file control).
- المستندات المرتبطة (list, empty).
- التعليقات والمتابعة: comment textbox + "إرسال التعليق" (disabled until text).

### §Form-04 Start New Inspection (بدء فحص جديد)
| Field | Required | Notes |
|---|---|---|
| المشروع * | select of projects | filters task list (INFERRED) |
| المهمة * | select "اختر المهمة" | tasks of selected project |
| قالب الفحص * | select of 31 templates "صN · name (n بند)" | |
| الموقع / الدور / الوحدة * | text | |
| تاريخ الفحص * | date | |
| مندوب مقاول الباطن | text/optional | |
Buttons: إلغاء / فتح النموذج

### §Form-05 Add Document / Version (إضافة مستند / إصدار)
| Field | Required | Options |
|---|---|---|
| المشروع * | select | 3 projects |
| عنوان المستند * | text | |
| التصنيف * | select | 10 categories: مستندات المالك والعقود، تراخيص، رسومات معمارية، رسومات إنشائية، كهرباء وسباكة، تصميمات وشوب دروينج، صور الموقع، تقارير فحص، مستندات مالية، تسليم نهائي |
| رقم الرسم / المستند | text (optional) | |
| الإصدار * | text | |
| حالة المستند * | select | مسودة (default) / مقدم |
| إتاحة المستند * | select | داخلي / خاص بالمهمة / قابل للمشاركة مع المالك |
| المهمة المرتبطة | select (optional) | غير مرتبط + project tasks |
| File | required (INFERRED) | PDF, images, CAD, Office · up to 20 MB |

### §Form-06 Record Expense (تسجيل مصروف)
| Field | Required | Options/Default |
|---|---|---|
| المشروع * | select | 3 projects |
| الفئة * | select | مواد / عمالة / مقاول باطن / نقل / معدات / رسوم تراخيص / أتعاب مهنية / متنوع |
| وصف المصروف * | text | |
| المورد / المستفيد * | text | |
| تاريخ المصروف * | date | default today |
| المبلغ بالجنيه المصري * | number | |
| المبلغ المدفوع | number | default 0 |
| طريقة الدفع | select (optional) | تحويل بنكي / نقدي / شيك / بطاقة |
| مرجع الدفع | text (optional) | |
| رقم الفاتورة / الإيصال | text (optional) | |
| قابل للتحميل على المالك — يتطلب مطالبة منفصلة بعد الاعتماد | checkbox | |
| File | optional | PDF, images, CAD, Office · up to 20 MB |

### §Form-07 Add Member (إضافة عضو للفريق)
| Field | Required | Options |
|---|---|---|
| اسم العضو (يستخدم في إسناد المهام) * | text | |
| بريد تسجيل الدخول * | text | |
| Roles | checkboxes | مهندس (default checked) / مدير مشاريع / المالية / مسؤول النظام |

### §Form-08 Issue Owner Claim (إصدار مطالبة للمالك)
Project* (select) · وصف المطالبة* · نوع المطالبة* (عقد / إضافي) · المبلغ بالجنيه المصري* · تاريخ المطالبة* · تاريخ الاستحقاق* — buttons إلغاء / حفظ.

### §Form-09 Register Owner Payment (تسجيل دفعة من المالك)
Project* · المبلغ المستلم* · تاريخ التحصيل* · طريقة الدفع* (تحويل بنكي/نقدي/شيك/بطاقة) · مرجع الدفع* ·
تخصيص لمطالبة (اختياري) [دفعة مقدمة غير مخصصة / المطالبات] · تخصيص تفصيلي على أكثر من مطالبة (اختياري) ·
Note (OBS): "أي مبلغ يتجاوز رصيد المطالبة يظهر كدفعة مقدمة غير مخصصة" — buttons إلغاء / حفظ.
