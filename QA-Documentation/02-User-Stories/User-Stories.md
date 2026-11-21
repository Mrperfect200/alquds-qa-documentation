# User Stories & Acceptance Criteria — Alquds PM

Generated from read-only discovery on 15 Nov 2026. Evidence key per item: **[OBSERVED]**, **[INFERRED]**, **[UNKNOWN]**.
Items marked **Requires Product Owner / Developer Clarification** could not be established from the UI.

---

## M01 — Dashboard

### US-DASH-001 — View project & task KPIs on dashboard
- **As a** Project Manager, **I want to** see active projects, in-progress tasks, late tasks and items awaiting review on one dashboard, **So that** I can understand the overall health without opening each project.
- Business Value: single point of monitoring; early risk visibility. Priority: **P1**
- Preconditions: User authenticated; at least one project exists.
- Dependencies: Projects, Tasks, Inspections. Evidence: [OBSERVED] (KPI cards: 2 active of 3; 2 in-progress; 5 late; 1 for review; 8 total tasks).

**Acceptance Criteria**
- AC-DASH-001-01: Given an authenticated user, When the dashboard loads, Then four KPI cards display with counts matching project/task data. [OBSERVED cards; counts rule INFERRED]
- AC-DASH-001-02: Given no projects exist, When the dashboard loads, Then KPI cards show zero values or an empty state. [INFERRED — Requires clarification]
- AC-DASH-001-03: Given a task is past its due date and not completed/cancelled, When the dashboard loads, Then it is counted in "مهام متأخرة". [INFERRED]
- AC-DASH-001-04: Given the task distribution chart, When data changes, Then counts per status (لم تبدأ/قيد التنفيذ/متوقفة/للمراجعة/مكتملة/ملغاة) sum to the total task count. [OBSERVED totals 8 = 2+2+1+1+2+0]

### US-DASH-002 — Act on items needing attention
- **As a** Project Manager, **I want to** see a prioritized "needs attention" list (late and for-review items) with quick navigation, **So that** I can act on today's priorities.
- Priority: **P1** Evidence: [OBSERVED] (items with status chips متأخرة/للمراجعة, due dates, "الانتقال إلى المهام" button).

**Acceptance Criteria**
- AC-DASH-002-01: Given late tasks exist, When the list renders, Then each late item shows its task title, project, and due date. [OBSERVED]
- AC-DASH-002-02: Given the user clicks an attention item, Then the app navigates to the related task. [INFERRED — Requires verification]
- AC-DASH-002-03: Given the user clicks "الانتقال إلى المهام", Then the My tasks view opens. [INFERRED]

---

## M02 — Projects

### US-PRJ-001 — View and search project list
- **As a** Project Manager, **I want to** see all my projects as cards (code, status, owner, engineer, completion, delivery) and search by name or engineer, **So that** I can quickly locate a project.
- Priority: **P1** Evidence: [OBSERVED] (3 cards PRJ-2026-001..003; search box "ابحث بالاسم أو المهندس…").

**Acceptance Criteria**
- AC-PRJ-001-01: Given existing projects, When the Projects page loads, Then each card shows status badge, project code, name, location, owner, engineer, task-completion % and delivery date. [OBSERVED]
- AC-PRJ-001-02: Given a search term matching a project name, When typed, Then only matching projects remain visible. [INFERRED]
- AC-PRJ-001-03: Given a search term matching an engineer name, When typed, Then projects of that engineer are shown. [INFERRED — requires verification]
- AC-PRJ-001-04: Given a search term matching nothing, When typed, Then an empty state is displayed. [INFERRED]
- AC-PRJ-001-05: Given a project card, When clicked, Then the project details page opens. [OBSERVED navigation]

### US-PRJ-002 — Create a new project with activity templates
- **As a** Project Manager, **I want to** create a project with owner info, engineer, scope, floors, area, dates, contract value, budget, status and selected activity templates, **So that** work is planned per floor and stage from day one.
- Priority: **P0** (foundational; drives tasks, costs, reports) Evidence: [OBSERVED] (§Form-01).

**Acceptance Criteria**
- AC-PRJ-002-01: Given all required fields filled with valid data, When "حفظ" is clicked, Then the project is created and appears in the list. [INFERRED — Requires verification]
- AC-PRJ-002-02: Given any required field (*) is empty, When "حفظ" is clicked, Then validation blocks submission and messages appear. [INFERRED]
- AC-PRJ-002-03: Given the floors input N and selected activity templates, When the project is saved, Then each selected template's activities are repeated for N floors. [OBSERVED help text; actual result Requires verification]
- AC-PRJ-002-04: Given the status dropdown, When opened, Then options are مخطط/نشط/متوقف/مكتمل/مؤرشف with مخطط default. [OBSERVED]
- AC-PRJ-002-05: Given the currency dropdown, When opened, Then EGP is the only option. [OBSERVED]
- AC-PRJ-002-06: Given zero or negative contract value, When "حفظ" is clicked, Then the application behavior is defined. [UNKNOWN — Requires Product Owner / Developer Clarification]
- AC-PRJ-002-07: Given delivery date earlier than start date, When "حفظ" is clicked, Then validation rejects the combination. [INFERRED — Requires clarification]
- AC-PRJ-002-08: Given the engineer dropdown, When opened, Then it lists team members capable of assignment (PM + 3 engineers). [OBSERVED]
- AC-PRJ-002-09: Given "إلغاء" is clicked with data entered, Then the drawer closes without creating a project. [INFERRED]
- AC-PRJ-002-10: Given duplicate project names, When saving a second project with the same name, Then the system behavior is defined (allow/block). [UNKNOWN]

### US-PRJ-003 — View project overview and activity log
- **As a** Project Manager, **I want to** open a project and see its details, task completion, financial summary and a tabbed workspace (tasks/documents/inspections/expenses/owner/log), **So that** all project information is in one place.
- Priority: **P1** Evidence: [OBSERVED] (7 tabs; detail fields; completion card 40% = 2/5 tasks; footnote "indicator for tasks only, not physical progress").

**Acceptance Criteria**
- AC-PRJ-003-01: Given a project, When its page opens, Then details show engineer, scope, start date, planned delivery, floors, area, owner phone, email and description. [OBSERVED]
- AC-PRJ-003-02: Given tasks with 2 of 5 completed, When the overview renders, Then completion shows 40%. [OBSERVED]
- AC-PRJ-003-03: Given the financial strip, When rendered, Then approved cost, paid amounts, unpaid expenses and owner due are shown. [OBSERVED]
- AC-PRJ-003-04: Given the Activity log tab, When opened, Then events list descriptions with actor and timestamp. [OBSERVED]
- AC-PRJ-003-05: Given "كل المشاريع" button, When clicked, Then navigation returns to the projects list. [OBSERVED]

### US-PRJ-004 — Generate project report
- **As a** Project Manager, **I want to** generate a project report ("تقرير المشروع"), **So that** I can share project status with stakeholders.
- Priority: **P2** Evidence: [PARTIALLY DISCOVERED — button observed; behavior UNKNOWN]

**Acceptance Criteria**
- AC-PRJ-004-01: Given a project, When "تقرير المشروع" is clicked, Then a report is generated/previewed. [UNKNOWN — Requires Product Owner / Developer Clarification]
- AC-PRJ-004-02: The report contents (sections, financial data, attachments) must be defined. [UNKNOWN]

---

## M03 — Tasks

### US-TSK-001 — Add a task
- **As a** Project Manager, **I want to** add a task to a project with title, engineer, stage, floor, priority, dates, description and optional inspection requirement, **So that** work is assigned with clear responsibility.
- Priority: **P0** Evidence: [OBSERVED] (§Form-02).

**Acceptance Criteria**
- AC-TSK-001-01: Given valid data in all required fields, When "حفظ" is clicked, Then the task appears in the tasks table with the chosen engineer, due date and default status "لم تبدأ". [INFERRED default status — Requires verification]
- AC-TSK-001-02: Given required fields empty, When "حفظ" is clicked, Then validation messages appear and the task is not created. [INFERRED]
- AC-TSK-001-03: Given due date field, When the form opens, Then it defaults to today's date. [OBSERVED — 2026-11-15]
- AC-TSK-001-04: Given "تتطلب نموذج فحص معتمداً قبل الإغلاق" checked, When the task is saved, Then the task detail shows "يتطلب فحصاً: نعم — اعتماد مطلوب". [INFERRED from observed task]
- AC-TSK-001-05: Given priority left unselected, When saved, Then behavior is defined (default/required). [UNKNOWN]

### US-TSK-002 — View, search, filter and export tasks
- **As a** Project Manager, **I want to** search tasks by name or engineer, filter by status and export the list, **So that** I can manage and share workloads.
- Priority: **P1** Evidence: [OBSERVED] (table columns, 7-option status filter, "تصدير Excel CSV").

**Acceptance Criteria**
- AC-TSK-002-01: Given the tasks table, When rendered, Then columns are Task/Project, Stage & location, Responsible engineer, Due date, Status. [OBSERVED]
- AC-TSK-002-02: Given a task past due and not complete, When rendered, Then a "متأخرة" badge appears next to the date. [OBSERVED]
- AC-TSK-002-03: Given status filter "مكتملة", When selected, Then only completed tasks remain. [INFERRED]
- AC-TSK-002-04: Given "تصدير Excel CSV" clicked, Then an export file downloads. [UNKNOWN — Requires verification]

### US-TSK-003 — Update task status
- **As a** Project Manager, **I want to** update a task's status from its detail drawer, **So that** progress stays accurate.
- Priority: **P0** Evidence: [OBSERVED] (status select with placeholder "اختر…"; "حفظ الحالة" disabled until selection).

**Acceptance Criteria**
- AC-TSK-003-01: Given no status selected, When viewing the drawer, Then "حفظ الحالة" is disabled. [OBSERVED]
- AC-TSK-003-02: Given a status selected, When "حفظ الحالة" clicked, Then the task status and all views update. [INFERRED — Requires verification]
- AC-TSK-003-03: Given a task requires inspection and is set to "مكتملة", When saving, Then the system enforces the inspection requirement. [INFERRED — Rule text observed; enforcement Requires clarification]
- AC-TSK-003-04: Status model: لم تبدأ/قيد التنفيذ/متوقفة/للمراجعة/مكتملة/ملغاة + all transitions defined. [OBSERVED options; transition rules UNKNOWN]

### US-TSK-004 — Reassign a task and edit assignment details
- **As a** Project Manager, **I want to** reassign a task to another engineer and adjust its due date and owner-confirmation flag, **So that** responsibility reflects reality.
- Priority: **P1** Evidence: [OBSERVED] (§Form-03 assignment block, fields marked *).

**Acceptance Criteria**
- AC-TSK-004-01: Given the assignment block, When opened, Then engineer select and due date are required and prefilled. [OBSERVED — due date prefilled 2026-11-08; engineer selected]
- AC-TSK-004-02: Given a new engineer and date, When "حفظ تفاصيل وإسناد المهمة" clicked, Then the task shows the new assignee and date everywhere. [INFERRED]
- AC-TSK-004-03: Given the "تم استلام تأكيد المالك للتصميم" checkbox, When saved, Then the confirmation state persists. [INFERRED]
- AC-TSK-004-04: Given a task reassigned to an engineer, When that engineer logs in, Then the task appears in his My tasks view. [INFERRED — Requires engineer-role verification]

### US-TSK-005 — Attach media and comment on a task
- **As a** Project Manager or Engineer, **I want to** add images/attachments and comments to a task, **So that** site evidence and discussion are stored with the work.
- Priority: **P1** Evidence: [OBSERVED] (attachments control; comment box; "إرسال التعليق" disabled until text).

**Acceptance Criteria**
- AC-TSK-005-01: Given an empty comment, When viewing the drawer, Then "إرسال التعليق" is disabled. [OBSERVED]
- AC-TSK-005-02: Given a typed comment, When submitted, Then the comment appears with author and timestamp. [INFERRED — Requires verification]
- AC-TSK-005-03: Given the attachments control, When used, Then supported types and size limits apply (aligned with 20MB rule on other forms). [INFERRED — Requires clarification]

---

## M04 — Inspections

### US-INS-001 — View inspection registry
- **As a** Project Manager, **I want to** see all inspection rounds per project with form, location, round number, engineer and status, **So that** I can track handover quality from first check to final approval.
- Priority: **P1** Evidence: [PARTIALLY DISCOVERED — table + empty state observed; no round data available].

**Acceptance Criteria**
- AC-INS-001-01: Given completed inspections, When the registry opens, Then rows show form name, project/location, round, engineer and status. [OBSERVED columns; data UNKNOWN]
- AC-INS-001-02: Given no inspections, When the registry opens, Then empty state "ابدأ أول فحص للمشروع" shows with a create button. [OBSERVED]
- AC-INS-001-03: Round numbering and status lifecycle are defined. [UNKNOWN — Requires clarification]

### US-INS-002 — Start a new inspection round
- **As a** Project Manager, **I want to** start an inspection by selecting project, task, inspection template, location/unit and date (optionally subcontractor representative), **So that** a checklist round is created from an approved template.
- Priority: **P0** Evidence: [OBSERVED] (§Form-04; reachable from Inspections page AND from task drawer "فتح نموذج فحص").

**Acceptance Criteria**
- AC-INS-002-01: Given all required selections, When "فتح النموذج" clicked, Then the checklist form opens with the template's items. [INFERRED — Requires verification]
- AC-INS-002-02: Given required fields missing, When "فتح النموذج" clicked, Then validation prevents progression. [INFERRED]
- AC-INS-002-03: Given a task drawer opened via "فتح نموذج فحص", When the dialog opens, Then it is pre-contextualized to that task/project. [INFERRED — dialog content identical; prefill Requires verification]
- AC-INS-002-04: Given the template dropdown, When opened, Then all 31 templates appear with item counts. [OBSERVED]
- AC-INS-002-05: Given templates flagged "مستورد — للمراجعة قبل الاستخدام", When creating inspections with them, Then the system behavior (allow with warning / block) is defined. [UNKNOWN]

---

## M05 — Documents & Drawings

### US-DOC-001 — View and search the document registry
- **As a** Project Manager, **I want to** see all documents/drawings centrally and search by name or engineer, **So that** the current and historical versions are always findable.
- Priority: **P2** Evidence: [PARTIALLY DISCOVERED — page + empty state + search observed; columns UNKNOWN (no data)].

**Acceptance Criteria**
- AC-DOC-001-01: Given documents exist, When the registry opens, Then each document shows its classification, version, status and availability. [INFERRED — Requires verification once data exists]
- AC-DOC-001-02: Given a search term, When typed, Then results filter by name or engineer. [INFERRED]
- AC-DOC-001-03: Given no documents, When the page opens, Then the empty state with upload CTA appears. [OBSERVED]

### US-DOC-002 — Upload a document/version
- **As a** Project Manager, **I want to** upload a document with project, title, classification, drawing number, version, status, availability and optional linked task, **So that** revisions are kept and the current set is clearly governed.
- Priority: **P2** Evidence: [OBSERVED] (§Form-05; subtitle "كل إصدار محفوظ. اعتماد واحد واضح للرسومات الحالية").

**Acceptance Criteria**
- AC-DOC-002-01: Given all required fields + a valid file ≤20MB, When "حفظ" clicked, Then the document is stored as a version. [INFERRED — Requires verification]
- AC-DOC-002-02: Given required fields missing, When "حفظ" clicked, Then validation messages appear. [INFERRED]
- AC-DOC-002-03: Given a file >20MB or unsupported type, When selected, Then the upload is rejected with a message. [OBSERVED limit text; rejection Requires verification]
- AC-DOC-002-04: Given a linked task selected, When saved, Then the document appears in that task's "المستندات المرتبطة". [INFERRED]
- AC-DOC-002-05: Given availability "قابل للمشاركة مع المالك", When the owner accesses the platform, Then visibility rules apply. [UNKNOWN — owner portal not observed]

---

## M06 — Financial

### US-FIN-001 — View financial overview
- **As a** Project Manager, **I want to** see per-project approved cost, owner collections and owner due, **So that** I know each project's financial position.
- Priority: **P0** Evidence: [OBSERVED] (cards for 3 projects; project 1: 125,000 / 200,000 / 100,000 EGP).

**Acceptance Criteria**
- AC-FIN-001-01: Given approved expenses exist, When the Financial page opens, Then the approved cost card equals the sum of approved expense amounts. [OBSERVED: 125,000 = EXP-001 only; EXP-002 (للمراجعة) excluded]
- AC-FIN-001-02: Given unpaid approved expenses, When rendered, Then "مصروفات غير مدفوعة" equals their unpaid remainder. [OBSERVED: 50,000 = 125,000-75,000; EXP-002 excluded as not approved]
- AC-FIN-001-03: Given owner claims and collections, When rendered, Then "الرصيد المستحق من المالك" is consistent with the owner account. [OBSERVED: 100,000 overdue; calculation rule Requires clarification]

### US-FIN-002 — Record an expense
- **As a** Project Manager, **I want to** record an expense with project, category, description, supplier, date, amount, paid part, payment method/reference and invoice number (plus optional attachment and owner-chargeable flag), **So that** project costs are tracked per supplier.
- Priority: **P0** Evidence: [OBSERVED] (§Form-06).

**Acceptance Criteria**
- AC-FIN-002-01: Given valid required fields, When "حفظ" clicked, Then an expense is created with EXP code and status (initial status defined). [INFERRED — initial status Requires clarification]
- AC-FIN-002-02: Given required fields empty or negative amounts, When "حفظ" clicked, Then validation applies. [INFERRED; negative-amount rule UNKNOWN]
- AC-FIN-002-03: Given paid amount > total amount, When saved, Then the system behavior is defined. [UNKNOWN]
- AC-FIN-002-04: Given "قابل للتحميل على المالك" checked and expense approved, When financials recalculate, Then a separate claim is required/created. [OBSERVED rule text; mechanics Requires clarification]

### US-FIN-003 — Approve an expense
- **As a** Project Manager, **I want to** approve (اعتماد) expenses under review, **So that** only vetted costs count toward project cost.
- Priority: **P0** Evidence: [OBSERVED] (action on للمراجعة rows; rule "المصروفات المعتمدة فقط تدخل في إجمالي التكلفة").

**Acceptance Criteria**
- AC-FIN-003-01: Given a للمراجعة expense, When اعتماد is confirmed, Then status becomes معتمد and cost cards update. [INFERRED — NOT executed]
- AC-FIN-003-02: Given authorization, When a non-finance user views rows, Then approve/pay actions follow role permissions. [UNKNOWN — Requires clarification]

### US-FIN-004 — Pay (settle) an expense
- **As a** Project Manager, **I want to** settle (سداد) the unpaid part of an approved expense, **So that** supplier balances stay accurate.
- Priority: **P1** Evidence: [OBSERVED — action on partially paid EXP-001 (75,000 of 125,000)].

**Acceptance Criteria**
- AC-FIN-004-01: Given an approved expense with unpaid remainder, When سداد completes, Then "المدفوع" increases and unpaid card decreases. [INFERRED — NOT executed]
- AC-FIN-004-02: Given سداد amount entry rules (full/partial), Then behavior is defined. [UNKNOWN — modal not opened to avoid data change]

### US-FIN-005 — Reverse an expense
- **As a** Project Manager, **I want to** reverse (عكس) an approved expense, **So that** erroneous records do not distort costs.
- Priority: **P1** Evidence: [OBSERVED — button present on approved row].

**Acceptance Criteria**
- AC-FIN-005-01: Given an approved expense, When عكس is confirmed, Then it is excluded from approved cost. [INFERRED — NOT executed; exact semantics Requires clarification]
- AC-FIN-005-02: Given an expense already fully paid, When reversal is attempted, Then the system behavior is defined. [UNKNOWN]

---

## M07 — Owner Account

### US-OWN-001 — View owner account statement and print
- **As a** Project Manager, **I want to** see agreement value, additional claims, remaining-to-claim, unallocated advance, overdue amounts, plus claims and collections tables — separate from project expenses, **So that** receivables are transparent.
- Priority: **P0** Evidence: [OBSERVED] (figures: 1,500,000 agreement; 300,000 contract claim; 200,000 collection TRX-1001; 100,000 overdue).

**Acceptance Criteria**
- AC-OWN-001-01: Given claims and collections, When the tab opens, Then the five contract figures render consistently with the tables. [OBSERVED values; formula Requires clarification]
- AC-OWN-001-02: Given "طباعة / حفظ PDF" clicked, Then a printable statement is produced. [INFERRED — Requires verification]
- AC-OWN-001-03: Given a user without Finance permission, When accessing the tab, Then access is denied per role model. [UNKNOWN — Requires clarification]

### US-OWN-002 — Issue an owner claim
- **As a** Project Manager, **I want to** issue a claim (contract or additional) with description, amount, claim date and due date, **So that** owner billing is tracked.
- Priority: **P1** Evidence: [OBSERVED] (§Form-08).

**Acceptance Criteria**
- AC-OWN-002-01: Given valid data, When "حفظ" clicked, Then the claim appears with its type and status. [INFERRED]
- AC-OWN-002-02: Given claim type عقد vs إضافي, When rendered, Then figures "مطالبات إضافية" and "المتبقي من العقد للمطالبة" update correctly. [INFERRED — Requires verification]

### US-OWN-003 — Register an owner payment with allocation
- **As a** Project Manager, **I want to** register a payment with amount, date, method, reference and allocation to claims (including detailed multi-claim allocation), **So that** collections are reconciled against claims.
- Priority: **P0** Evidence: [OBSERVED] (§Form-09; note "أي مبلغ يتجاوز رصيد المطالبة يظهر كدفعة مقدمة غير مخصصة").

**Acceptance Criteria**
- AC-OWN-003-01: Given a payment allocated to a claim, When saved, Then the claim balance decreases and allocation shows in the collections table. [INFERRED — Requires verification]
- AC-OWN-003-02: Given an amount exceeding the claim balance, When saved, Then the excess becomes "رصيد مقدم غير مخصص". [OBSERVED rule text; calculation Requires verification]
- AC-OWN-003-03: Given detailed multi-claim allocation, When entered, Then the allocation sums must not exceed the payment amount. [INFERRED — Requires clarification]

### US-OWN-004 — Correct claims, refund and reverse receipts
- **As a** Project Manager, **I want to** correct an approved claim (تصحيح), refund (رد مبلغ) or reverse a receipt (عكس الإيصال), **So that** mistakes are fixable with an audit trail.
- Priority: **P1** Evidence: [OBSERVED — buttons present; NOT executed].

**Acceptance Criteria**
- AC-OWN-004-01: Given تصحيح on an approved claim, When completed, Then the claim figures update and history is retained. [UNKNOWN — Requires clarification]
- AC-OWN-004-02: Given عكس الإيصال on a collection with allocations, When completed, Then allocated claims are restored. [UNKNOWN]

---

## M08 — Templates & Procedures

### US-TPL-001 — Browse templates and original sources
- **As a** Project Manager, **I want to** browse 7 activity templates and 31 imported inspection templates plus the original PDFs, **So that** I can verify imported content before using it.
- Priority: **P2** Evidence: [OBSERVED] (cards, page numbers, item counts, "مستورد — للمراجعة قبل الاستخدام", source links).

**Acceptance Criteria**
- AC-TPL-001-01: Given the page, When opened, Then 31 inspection template cards display page number, title, item count and version. [OBSERVED]
- AC-TPL-001-02: Given source links, When clicked, Then the original PDFs open. [INFERRED — Requires verification]

### US-TPL-002 — Edit an inspection template
- **As a** Project Manager, **I want to** edit a template's name and checklist items (one per line), **So that** templates match our procedures.
- Priority: **P2** Evidence: [OBSERVED] (editor drawer; note "يطبق التعديل على السجلات الجديدة فقط").

**Acceptance Criteria**
- AC-TPL-002-01: Given edited items, When saved, Then new inspections use the updated items and prior records keep the old ones. [OBSERVED note; enforcement Requires verification]
- AC-TPL-002-02: Given empty name or items, When saved, Then validation applies. [INFERRED]

---

## M09 — Team & Access

### US-TM-001 — View team members and permissions
- **As a** Project Manager, **I want to** see members with their emails and permission badges, **So that** access is auditable (permissions tied to login email).
- Priority: **P1** Evidence: [OBSERVED].

**Acceptance Criteria**
- AC-TM-001-01: Given members exist, When the page opens, Then name, email and permission badges display. [OBSERVED]
- AC-TM-001-02: Given a member row click, Then an edit/details view opens. [UNKNOWN — no response observed in preview]

### US-TM-002 — Add a team member with roles
- **As a** Project Manager, **I want to** add a member (name, login email, roles: Engineer/PM/Finance/SysAdmin), **So that** they can be assigned tasks and access the platform with the same link (no invitation email).
- Priority: **P1** Evidence: [OBSERVED] (§Form-07; Engineer checkbox default checked; no-invite note).

**Acceptance Criteria**
- AC-TM-002-01: Given name+email+roles, When "حفظ" clicked, Then the member is added and appears in engineer dropdowns. [INFERRED — Requires verification]
- AC-TM-002-02: Given duplicate email, When saved, Then duplicate handling is defined. [UNKNOWN]
- AC-TM-002-03: Given an email format check, When invalid email entered, Then validation applies. [INFERRED]

### US-TM-003 — Understand backup & restore behavior
- **As a** Project Manager, **I want to** know that a backup snapshot is saved before every modification and restore keeps the current state as a new copy, **So that** data loss is recoverable.
- Priority: **P2** Evidence: [OBSERVED — informational modal only; restore UI UNKNOWN].

**Acceptance Criteria**
- AC-TM-003-01: Given any record modification, When saved, Then a pre-change snapshot exists. [INFERRED from note — Requires verification]
- AC-TM-003-02: Given a restore point selection, Then the restore UI and permissions are defined. [UNKNOWN]

---

## M10 — Global UI

### US-UI-001 — Switch language
- **As a** user, **I want to** switch between Arabic and English, **So that** I work in my preferred language.
- Priority: **P3** Evidence: [OBSERVED — toggle works for shell; module content remained Arabic in EN mode (defect candidate)].

**Acceptance Criteria**
- AC-UI-001-01: Given the toggle, When clicked, Then navigation/topbar labels switch language. [OBSERVED]
- AC-UI-001-02: Given English mode, When any module page opens, Then all page content is translated. [OBSERVED FAILURE on Team page — AC fails; fix expected]

### US-UI-002 — Toggle dark mode
- **As a** user, **I want to** switch dark/light theme, **So that** viewing is comfortable. Priority: **P3** Evidence: [OBSERVED button].
- AC-UI-002-01: Given the toggle, When clicked, Then the theme changes across all pages without data impact. [INFERRED]

### US-UI-003 — View notifications
- **As a** user, **I want to** open the notifications drawer and see overdue items, **So that** I never miss a deadline.
- Priority: **P1** Evidence: [OBSERVED] (5 overdue items with due dates; items clickable).

**Acceptance Criteria**
- AC-UI-003-01: Given overdue tasks, When the bell is clicked, Then the drawer lists them with title + "تجاوز موعد الاستحقاق · date". [OBSERVED]
- AC-UI-003-02: Given a notification item click, Then the related task opens. [INFERRED — Requires verification]
- AC-UI-003-03: Given read/unread semantics, Then behavior is defined. [UNKNOWN]

### US-SEC-001 — Role-based access control (design-level)
- **As an** Administrator, **I want to** ensure permissions (Engineer/PM/Finance/SysAdmin) gate module access, **So that** sensitive financial data is protected. Priority: **P0** Evidence: [OBSERVED role badges + finance-scope note; actual enforcement UNKNOWN].

**Acceptance Criteria**
- AC-SEC-001-01: Given an engineer without Finance role, When he opens a task, Then owner-account data is not accessible. [OBSERVED note; enforcement Requires verification]
- AC-SEC-001-02: Given a record ID accessed directly by an unauthorized user, Then access is denied (IDOR/BOLA protection). [UNKNOWN — design requirement]
- AC-SEC-001-03: Given an unauthenticated request to any module, Then it is redirected/denied. [UNKNOWN — login flow not observed]

---

## M11 — Auth & API (contract-driven, added 17 Nov 2026)

Evidence key adds **[DOCUMENTED]** = defined in API Contract v1.0 but not yet observed in the running UI.

### US-AUTH-001 — Sign in with email, password and OTP
- **As a** user, **I want to** sign in with my email and password and confirm a 6-digit OTP, **So that** my account is protected by a second factor.
- Priority: **P0** Evidence: [DOCUMENTED] (contract §4).
- Preconditions: account exists; OTP delivery channel configured (email/SMS — OQ-037).

**Acceptance Criteria**
- AC-AUTH-001-01: Given valid credentials, When POST /auth/login, Then 200 with step=otp_required, email and otpExpiresInSec=600, and no access token. [DOCUMENTED]
- AC-AUTH-001-02: Given a wrong password or unknown email, Then the same generic error is returned with no account-existence hint. [DOCUMENTED — enumeration rule implied by §16]
- AC-AUTH-001-03: Given a valid OTP, When POST /auth/login/verify-otp, Then accessToken, expiresInSec=86400 and user roles are returned. [DOCUMENTED]
- AC-AUTH-001-04: Given a wrong, reused or expired OTP, Then the request is rejected and no token is issued. [DOCUMENTED]
- AC-AUTH-001-05: Given production configuration, Then no OTP value is ever returned in API responses, headers or logs. [DOCUMENTED — NFR §16]
- AC-AUTH-001-06: Given repeated auth attempts, Then /auth/* is rate-limited (429) without breaking legitimate retries. [DOCUMENTED — thresholds UNKNOWN]

### US-AUTH-002 — Recover and change my password
- **As a** user, **I want to** reset a forgotten password via OTP and change it while signed in, **So that** I can regain and maintain access securely.
- Priority: **P1** Evidence: [DOCUMENTED].

**Acceptance Criteria**
- AC-AUTH-002-01: Given any email, When POST /auth/forgot-password, Then the same generic 200 message is returned regardless of account existence. [DOCUMENTED]
- AC-AUTH-002-02: Given a valid reset OTP, When POST /auth/reset-password, Then {ok:true} is returned, the old password stops working and the new one proceeds to the OTP step. [DOCUMENTED]
- AC-AUTH-002-03: Given an authenticated user, When POST /auth/change-password with a wrong current password, Then it is rejected; with the correct one the password changes. [DOCUMENTED — session invalidation policy UNKNOWN]

### US-AUTH-003 — End my session safely
- **As a** user, **I want to** log out and have my token invalidated, **So that** shared devices cannot reuse my session.
- Priority: **P0** Evidence: [DOCUMENTED] (closes OQ-029 logout gap).

**Acceptance Criteria**
- AC-AUTH-003-01: Given an active session, When POST /auth/logout, Then 204 is returned and the token is rejected (401) afterwards. [DOCUMENTED]
- AC-AUTH-003-02: Given an expired or invalid token, When any business route is called, Then 401 is returned. [DOCUMENTED]
- AC-AUTH-003-03: Given no token, Then every business route (except login/forgot-password) is denied. [DOCUMENTED]

### US-API-001 — Protect concurrent edits with optimistic locking
- **As a** manager, **I want to** be told when my copy of the data is stale, **So that** I never overwrite a colleague's change.
- Priority: **P0** Evidence: [DOCUMENTED] (contract §2).

**Acceptance Criteria**
- AC-API-001-01: Given a stale version, When a mutation is submitted, Then 409 with code VERSION_CONFLICT and no partial write. [DOCUMENTED]
- AC-API-001-02: Given a valid version, When a mutation succeeds, Then the version increments exactly once. [DOCUMENTED]
- AC-API-001-03: Given any workspace mutation, Then the version field is mandatory (missing version rejected). [DOCUMENTED — inferred from "must send"]

### US-API-002 — Enforce the role permission matrix
- **As an** administrator, **I want to** rely on documented role permissions, **So that** finance data and administration stay protected.
- Priority: **P0** Evidence: [DOCUMENTED] (contract §2 matrix; closes OQ-002 for documented cells).

**Acceptance Criteria**
- AC-API-002-01: Given each role, When performing an operation outside the matrix, Then 403 with the standard error body. [DOCUMENTED]
- AC-API-002-02: Given an engineer, Then only own tasks/documents are visible and no owner ledger data is returned. [DOCUMENTED]
- AC-API-002-03: Given finance, Then project/task/document/template writes are denied but expense approval is allowed. [DOCUMENTED]
- AC-API-002-04: Given a manager, Then expense approval is denied while project/task writes are allowed. [DOCUMENTED]

### US-API-003 — Audit every mutation and throttle auth endpoints
- **As an** administrator, **I want** an audit row per mutation and rate limits on auth, **So that** changes are traceable and brute force is slowed.
- Priority: **P1** Evidence: [DOCUMENTED] (NFR §16).

**Acceptance Criteria**
- AC-API-003-01: Given any successful mutation, Then exactly one history row (text, user, ISO-8601 UTC date) is appended; failed mutations append none. [DOCUMENTED]
- AC-API-003-02: Given bursts on /auth/*, Then 429 is returned after the threshold. [DOCUMENTED — threshold UNKNOWN]

### US-BKP-001 — Manage backups through the API
- **As an** administrator, **I want to** list and restore backups, **So that** data loss is recoverable with a clear audit trail.
- Priority: **P2** Evidence: [DOCUMENTED] (contract §5; closes OQ-027 partially).

**Acceptance Criteria**
- AC-BKP-001-01: Given a non-admin session, When GET /backups, Then 403. [DOCUMENTED]
- AC-BKP-001-02: Given a restore, Then the workspace returns with a new version, the current state is snapshotted first and retention keeps up to 30 backups. [DOCUMENTED]

---

## Contract-driven additions to existing stories (17 Nov 2026)

### US-INS-002 (extended) — inspection lifecycle
- AC-INS-002-06: Given a template, When an inspection is created, Then status=مسودة, round=1 and items are cloned from the template. [DOCUMENTED]
- AC-INS-002-07: Given all items answered, When submitted, Then status=للمراجعة; any unanswered item blocks submission (422). [DOCUMENTED]
- AC-INS-002-08: Given manager approval, Then status=معتمد with approval {name,email,date}. [DOCUMENTED]
- AC-INS-002-09: Given a return action, Then a reason is mandatory and status=مطلوب تصحيح. [DOCUMENTED]
- AC-INS-002-10: Given reinspect, Then round increments, the previous round is retained, and PUT/attachments work only while مسودة. [DOCUMENTED]

### US-DOC-002 (extended) — approvals and file safety
- AC-DOC-002-06: Given an approval of a newer revision, Then the prior approved revision of the same number becomes مستبدل. [DOCUMENTED]
- AC-DOC-002-07: Given a file larger than the contract limit, Then upload is rejected (15 MB per contract vs 20 MB in UI — OQ-038). [DOCUMENTED]
- AC-DOC-002-08: Given exe/html/js/sh/bat/svg, Then upload is blocked server-side, including double extensions. [DOCUMENTED]
- AC-DOC-002-09: Given GET /files/{id}/download, Then authorized users get the bytes with the correct content type and unauthorized users are denied. [DOCUMENTED]

### US-FIN-005 / US-OWN-004 (extended) — reversals and credit notes
- AC-FIN-005-03: Given an approved expense, When reversed without a reason, Then 422; with a reason status=معكوس and the expense leaves approved cost. [DOCUMENTED]
- AC-OWN-004-03: Given a charge credit, Then a negative entry linked via creditFor is created and totals recomputed. [DOCUMENTED]
- AC-OWN-004-04: Given a receipt reverse/refund, Then allocations and advance balance are adjusted and history is appended. [DOCUMENTED]

### US-TSK-003 (extended) — status transition rules
- AC-TSK-003-05: Given status=متوقفة, Then a reason is required (422 without). [DOCUMENTED]
- AC-TSK-003-06: Given an engineer, Then direct transition to مكتملة is denied; only للمراجعة then manager completion. [DOCUMENTED]
- AC-TSK-003-07: Given inspection=true, Then completion is blocked until the latest inspection is معتمد. [DOCUMENTED]
- AC-TSK-003-08: Given a task whose title implies drawing issuance, Then ownerConfirmation is required. [DOCUMENTED]

### US-PRJ-002 / US-TM-002 (extended) — creation rules
- AC-PRJ-002-11: Given end<start, Then 422; valid creation returns code PRJ-{YEAR}-{seq}, a new version and tasksGenerated. [DOCUMENTED]
- AC-TM-002-04: Given a duplicate display name for a different email, Then 422; responses never contain password fields. [DOCUMENTED]
