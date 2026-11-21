const fs = require('fs');
const path = require('path');
const base = 'D:/qdus.everon/QA-Documentation';

// TC fields: id, us, ac, module, feature, ts, title, pre, data, steps, expected, priority, type, status, evidence, notes
const T = [];
function tc(o){ T.push(o); }
// Contract-driven cases (API Contract v1.0) appended after the discovery-based set
require('./cases-api.js').forEach(tc);

/* ===================== M01 DASHBOARD ===================== */
tc({id:'TC-DASH-001',us:'US-DASH-001',ac:'AC-DASH-001-01',module:'Dashboard',feature:'KPI summary',ts:'TS-DASH-001',title:'Verify dashboard KPI cards display counts consistent with projects/tasks data',
pre:'User authenticated as Project Manager; demo data present (3 projects, 8 tasks)',
data:'Existing demo dataset',
steps:['Navigate to https://alquds.everonltd.com/','Observe the four KPI cards','Open Projects and count active projects','Open My tasks and compare status counts'],
expected:'Cards show Active projects=2/3, In-progress=2, Late=5, Awaiting review=1, matching underlying data',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'OBSERVED (values seen)',notes:'Counting rules inferred — confirm definition of "late"'});
tc({id:'TC-DASH-002',us:'US-DASH-001',ac:'AC-DASH-001-02',module:'Dashboard',feature:'KPI summary',ts:'TS-DASH-002',title:'Verify dashboard empty state when no projects exist',
pre:'Account with zero projects',
data:'—',
steps:['Log in with a fresh account','Open Dashboard'],
expected:'KPI cards show zero values and lists show empty states without errors',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-DASH-003',us:'US-DASH-001',ac:'AC-DASH-001-03',module:'Dashboard',feature:'Needs attention',ts:'TS-DASH-004',title:'Verify needs-attention list shows late items with project and due date',
pre:'At least one overdue task exists',
data:'Task "استلام حديد تسليح الأعمدة" due 8 Nov (overdue)',
steps:['Open Dashboard','Inspect "يحتاج انتباهك" list'],
expected:'Each late item shows status chip متأخرة, task title, project name and due date',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-DASH-004',us:'US-DASH-002',ac:'AC-DASH-002-03',module:'Dashboard',feature:'Needs attention',ts:'TS-DASH-005',title:'Verify "الانتقال إلى المهام" button navigates to My tasks',
pre:'User on dashboard',
data:'—',
steps:['Click "الانتقال إلى المهام"'],
expected:'My tasks page opens',
priority:'P3',type:'UI',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-DASH-005',us:'US-DASH-001',ac:'AC-DASH-001-04',module:'Dashboard',feature:'Distribution chart',ts:'TS-DASH-006',title:'Verify task distribution chart totals equal total task count',
pre:'Demo data present',
data:'8 tasks total',
steps:['Open Dashboard','Sum the six status counts (لم تبدأ/قيد التنفيذ/متوقفة/للمراجعة/مكتملة/ملغاة)'],
expected:'Sum equals "إجمالي المهام" (observed 2+2+1+1+2+0 = 8)',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:''});

/* ===================== M02 PROJECTS ===================== */
tc({id:'TC-PRJ-001',us:'US-PRJ-001',ac:'AC-PRJ-001-01',module:'Projects',feature:'Project list',ts:'TS-PRJ-001',title:'Verify project list cards display code, status, owner, engineer, completion and delivery',
pre:'Demo projects exist',
data:'PRJ-2026-001..003',
steps:['Click Projects in sidebar','Inspect the three project cards'],
expected:'Each card shows status badge, code, name, location, owner, engineer, task-completion %, delivery date and "فتح المشروع"',
priority:'P1',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-PRJ-002',us:'US-PRJ-001',ac:'AC-PRJ-001-02',module:'Projects',feature:'Project search',ts:'TS-PRJ-002',title:'Verify search by project name filters the list',
pre:'Projects page open',
data:'"فيلا" (partial of فيلا النخيل)',
steps:['Type "فيلا" in the search box','Observe the list'],
expected:'Only matching projects remain; clearing the box restores all projects',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'Also verify case-insensitivity and Arabic normalization'});
tc({id:'TC-PRJ-003',us:'US-PRJ-001',ac:'AC-PRJ-001-03',module:'Projects',feature:'Project search',ts:'TS-PRJ-003',title:'Verify search by engineer name returns that engineer\u2019s projects',
pre:'Projects page open',
data:'"سارة" (engineer م. سارة علي)',
steps:['Type "سارة" in search box'],
expected:'PRJ-2026-002 shown; others filtered out',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-PRJ-004',us:'US-PRJ-001',ac:'AC-PRJ-001-05',module:'Projects',feature:'Project list',ts:'TS-PRJ-001',title:'Verify clicking a project card opens its details page',
pre:'Projects page open',
data:'PRJ-2026-001',
steps:['Click the فيلا النخيل card'],
expected:'Project details open with 7 tabs (Overview/Tasks/Documents/Inspections/Expenses/Owner/Activity log)',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-PRJ-005',us:'US-PRJ-002',ac:'AC-PRJ-002-01',module:'Projects',feature:'Create project',ts:'TS-PRJ-006',title:'Verify valid project creation with all required fields',
pre:'User has create rights; drawer open',
data:'Name=مشروع اختبار QA, Owner=عميل اختبار, Address=القاهرة, Engineer=م. سارة علي, Scope=تشطيب, Floors=1, Start=2026-11-20, Delivery=2027-05-20, Contract=500000, Status=مخطط, Currency=EGP',
steps:['Open "مشروع جديد"','Fill all required fields','Select no activity templates','Click حفظ'],
expected:'Project created with code PRJ-YYYY-NNN, appears in list with status مخطط, opens correctly',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'Execute only in authorized QA environment'});
tc({id:'TC-PRJ-006',us:'US-PRJ-002',ac:'AC-PRJ-002-02',module:'Projects',feature:'Create project',ts:'TS-PRJ-007',title:'Verify required-field validation when saving empty create-project form',
pre:'Create-project drawer open',
data:'Leave all fields empty',
steps:['Open the form','Click حفظ directly'],
expected:'Submission blocked; validation messages displayed next to each required field (name, owner, address, engineer, scope, floors, dates, contract value, status, currency)',
priority:'P0',type:'UI',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-PRJ-007',us:'US-PRJ-002',ac:'AC-PRJ-002-07',module:'Projects',feature:'Create project',ts:'TS-PRJ-008',title:'Verify delivery date earlier than start date is rejected',
pre:'Create-project drawer open',
data:'Start=2026-11-20, Delivery=2026-11-01',
steps:['Fill required fields with delivery before start','Click حفظ'],
expected:'Validation error prevents creation (or clarified rule applied)',
priority:'P1',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:'Rule Requires Product Owner clarification'});
tc({id:'TC-PRJ-008',us:'US-PRJ-002',ac:'AC-PRJ-002-06',module:'Projects',feature:'Create project',ts:'TS-PRJ-009',title:'Verify boundary values on numeric fields (floors, area, contract value)',
pre:'Create-project drawer open',
data:'Floors=0/1/9999, Area=0/1e6, Contract=0/-5000/999999999',
steps:['Enter each boundary value','Attempt save'],
expected:'Behavior defined: accepted or rejected with message; no crash; contract value ≥0 rule clarified',
priority:'P1',type:'Negative',status:'NOT RUN',evidence:'UNKNOWN',notes:'Limits Requires Product Owner / Developer Clarification'});
tc({id:'TC-PRJ-009',us:'US-PRJ-002',ac:'AC-PRJ-002-03',module:'Projects',feature:'Activity templating',ts:'TS-PRJ-011',title:'Verify selected activity templates generate activities repeated per floor',
pre:'Create-project drawer open',
data:'Floors=2; templates: تجهيز وحفر (5) + الهيكل الإنشائي (15)',
steps:['Check the two templates','Set floors=2','Save project','Open project tasks'],
expected:'Task set includes the selected templates\u2019 activities for each of the 2 floors (per observed help text)',
priority:'P0',type:'Integration',status:'NOT RUN',evidence:'OBSERVED (rule text)',notes:'Core data-generation logic'});
tc({id:'TC-PRJ-010',us:'US-PRJ-002',ac:'AC-PRJ-002-09',module:'Projects',feature:'Create project',ts:'TS-PRJ-013',title:'Verify Cancel closes create-project drawer without saving',
pre:'Create-project drawer open with data typed',
data:'Any partial data',
steps:['Fill some fields','Click إلغاء','Open Projects list'],
expected:'Drawer closes; no project created; fields not retained (or clarified draft behavior)',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-PRJ-011',us:'US-PRJ-003',ac:'AC-PRJ-003-01',module:'Projects',feature:'Project overview',ts:'TS-PRJ-015',title:'Verify project overview shows details, completion card and financial strip',
pre:'PRJ-2026-001 open',
data:'—',
steps:['Open project overview tab','Inspect detail card, completion card and financial strip'],
expected:'Engineer, scope, start, delivery, floors, area, owner phone, email, description shown; completion 40% (2/5); financial strip 125,000/75,000/50,000/100,000 EGP',
priority:'P1',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:'Footnote present: indicator covers tasks only, not physical progress'});
tc({id:'TC-PRJ-012',us:'US-PRJ-003',ac:'AC-PRJ-003-04',module:'Projects',feature:'Activity log',ts:'TS-PRJ-017',title:'Verify activity log lists events with actor and timestamp',
pre:'PRJ-2026-001 open',
data:'—',
steps:['Open سجل النشاط tab'],
expected:'Entries render with description, actor, date/time (observed: project creation, مدير المشاريع, 1/10/2026 12:00 PM)',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:'Only 1 event visible in demo'});
tc({id:'TC-PRJ-013',us:'US-PRJ-004',ac:'AC-PRJ-004-01',module:'Projects',feature:'Project report',ts:'TS-PRJ-018',title:'Verify "تقرير المشروع" produces a defined report',
pre:'PRJ-2026-001 open',
data:'—',
steps:['Click تقرير المشروع','Observe output'],
expected:'Report generated/previewed per defined format',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'UNKNOWN',notes:'Behavior Requires Product Owner / Developer Clarification — not opened during discovery'});
tc({id:'TC-PRJ-014',us:'US-SEC-001',ac:'AC-SEC-001-02',module:'Projects',feature:'Access control',ts:'TS-PRJ-019',title:'Design: verify unauthorized user cannot open another project record by direct ID (IDOR/BOLA)',
pre:'Two user sessions with different permissions',
data:'Project IDs PRJ-2026-001..003',
steps:['As restricted user, attempt to open a project not assigned to him (UI + API)'],
expected:'Access denied or filtered; no data exposure',
priority:'P0',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only; execute in authorized test environment'});
tc({id:'TC-PRJ-015',us:'US-PRJ-001',ac:'AC-PRJ-001-04',module:'Projects',feature:'Project search',ts:'TS-PRJ-005',title:'Design: verify project search field sanitizes XSS/SQLi payloads',
pre:'Projects page open',
data:'Payloads: <script>alert(1)</script>, \u0027 OR 1=1 --',
steps:['Enter payload in search box','Observe rendering and behavior'],
expected:'Input rendered as text, no script execution, no SQL error, results empty or filtered safely',
priority:'P1',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only; payload execution requires authorization'});

/* ===================== M03 TASKS ===================== */
tc({id:'TC-TSK-001',us:'US-TSK-002',ac:'AC-TSK-002-01',module:'Tasks',feature:'Tasks table',ts:'TS-TSK-001',title:'Verify tasks table columns and late badge rendering',
pre:'Project 1 tasks tab open',
data:'Tasks due 5–10 Nov (overdue) and completed tasks',
steps:['Open project Tasks tab','Inspect table'],
expected:'Columns Task/Project, Stage & location, Engineer, Due date, Status; overdue tasks show متأخرة badge next to date',
priority:'P1',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-TSK-002',us:'US-TSK-001',ac:'AC-TSK-001-01',module:'Tasks',feature:'Add task',ts:'TS-TSK-002',title:'Verify valid task creation',
pre:'My tasks page open; user has rights',
data:'Title=اختبار QA, Engineer=م. عمر محمود, Stage=التصميم, Due=tomorrow, Priority=متوسطة',
steps:['Click مهمة جديدة','Fill required fields','Click حفظ'],
expected:'Task created, appears in table with default status لم تبدأ (to verify), engineer and due date correct',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-003',us:'US-TSK-001',ac:'AC-TSK-001-02',module:'Tasks',feature:'Add task',ts:'TS-TSK-003',title:'Verify validation when saving task with empty required fields',
pre:'Add-task drawer open',
data:'Leave title/engineer/stage/due empty',
steps:['Click حفظ with empty required fields'],
expected:'Blocked with per-field validation messages',
priority:'P0',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-004',us:'US-TSK-001',ac:'AC-TSK-001-03',module:'Tasks',feature:'Add task',ts:'TS-TSK-004',title:'Verify due date defaults to today and boundary dates behave',
pre:'Add-task drawer open',
data:'Due = today (2026-11-15), yesterday, +10 years',
steps:['Open drawer','Observe default','Enter boundary dates and attempt save'],
expected:'Default = today observed; boundary behavior defined (past due allowed/flagged late)',
priority:'P2',type:'Boundary',status:'NOT RUN',evidence:'OBSERVED (default)',notes:''});
tc({id:'TC-TSK-005',us:'US-TSK-001',ac:'AC-TSK-001-04',module:'Tasks',feature:'Add task',ts:'TS-TSK-006',title:'Verify inspection-required flag appears in task detail',
pre:'Add-task drawer open',
data:'Check "تتطلب نموذج فحص معتمداً قبل الإغلاق"',
steps:['Create task with flag checked','Open task drawer'],
expected:'Task detail shows "يتطلب فحصاً: نعم — اعتماد مطلوب" and inspection CTA block',
priority:'P1',type:'Integration',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-006',us:'US-TSK-002',ac:'AC-TSK-002-03',module:'Tasks',feature:'Filter',ts:'TS-TSK-008',title:'Verify each status filter returns only matching tasks',
pre:'Tasks list open',
data:'Statuses: مكتملة، متوقفة، للمراجعة',
steps:['Select each status option','Observe table'],
expected:'Only tasks with selected status remain; "الكل" restores full list',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-007',us:'US-TSK-002',ac:'AC-TSK-002-04',module:'Tasks',feature:'Export',ts:'TS-TSK-009',title:'Verify tasks export Excel/CSV downloads',
pre:'Tasks list open',
data:'—',
steps:['Click تصدير Excel CSV'],
expected:'File downloads with expected columns and current filter applied',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'UNKNOWN',notes:'Format/columns Requires clarification'});
tc({id:'TC-TSK-008',us:'US-TSK-003',ac:'AC-TSK-003-01',module:'Tasks',feature:'Status update',ts:'TS-TSK-011',title:'Verify "حفظ الحالة" disabled until a status is selected',
pre:'Task drawer open (task: استلام حديد تسليح الأعمدة)',
data:'—',
steps:['Open task drawer','Observe status select = "اختر…"','Observe save button state'],
expected:'Save disabled (observed); enables after selection',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-TSK-009',us:'US-TSK-003',ac:'AC-TSK-003-02',module:'Tasks',feature:'Status update',ts:'TS-TSK-010',title:'Verify task status persists after save across dashboard, tables and drawer',
pre:'Task drawer open',
data:'Change status from للمراجعة to مكتملة',
steps:['Select مكتملة','Click حفظ الحالة','Reopen task and check dashboard KPIs'],
expected:'Status persisted; counters updated',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-010',us:'US-TSK-003',ac:'AC-TSK-003-03',module:'Tasks',feature:'Inspection gating',ts:'TS-TSK-012',title:'Verify completing an inspection-required task without approved inspection is enforced',
pre:'Task flagged "يتطلب فحصاً — اعتماد مطلوب"',
data:'Status change to مكتملة',
steps:['Set status مكتملة','Attempt save'],
expected:'System enforces inspection requirement (blocks/warns) per rule',
priority:'P0',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:'Enforcement Requires Product Owner / Developer Clarification'});
tc({id:'TC-TSK-011',us:'US-TSK-004',ac:'AC-TSK-004-01',module:'Tasks',feature:'Reassign',ts:'TS-TSK-014',title:'Verify reassignment changes engineer and due date everywhere',
pre:'Task drawer open; assignment block visible',
data:'Reassign م. أحمد حسن → م. سارة علي; date 2026-11-08 → 2026-11-20',
steps:['Change engineer and date','Click حفظ تفاصيل وإسناد المهمة','Reopen task and check tables'],
expected:'New assignee/date persisted across task drawer, tables, My tasks',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-012',us:'US-TSK-004',ac:'AC-TSK-004-02',module:'Tasks',feature:'Reassign',ts:'TS-TSK-015',title:'Verify required assignment validation when fields cleared',
pre:'Task drawer open',
data:'Clear engineer select and due date',
steps:['Clear fields','Attempt save'],
expected:'Validation blocks save (fields marked *)',
priority:'P2',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-013',us:'US-TSK-005',ac:'AC-TSK-005-01',module:'Tasks',feature:'Comments',ts:'TS-TSK-017',title:'Verify comment submit disabled with empty comment',
pre:'Task drawer open',
data:'—',
steps:['Observe comment box empty','Observe "إرسال التعليق" state'],
expected:'Button disabled (observed); enables after typing',
priority:'P3',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-TSK-014',us:'US-TSK-005',ac:'AC-TSK-005-02',module:'Tasks',feature:'Comments',ts:'TS-TSK-018',title:'Verify posting a comment stores author and timestamp',
pre:'Task drawer open',
data:'Comment: "زيارة موقع يوم السبت"',
steps:['Type comment','Submit','Reload task'],
expected:'Comment visible with author and time; persists',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TSK-015',us:'US-TSK-005',ac:'AC-TSK-005-02',module:'Tasks',feature:'Comments',ts:'TS-TSK-019',title:'Design: verify comment field is not vulnerable to stored XSS',
pre:'Task drawer open',
data:'<img src=x onerror=alert(1)>',
steps:['Post comment with payload','Reopen task'],
expected:'Payload rendered inert as text; no execution',
priority:'P1',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only'});
tc({id:'TC-TSK-016',us:'US-TSK-005',ac:'AC-TSK-005-03',module:'Tasks',feature:'Attachments',ts:'TS-TSK-020',title:'Verify task attachment upload with type/size validation',
pre:'Task drawer open',
data:'JPG 2MB; PDF 25MB; .exe 1MB',
steps:['Click إضافة صورة أو مرفق','Upload each file'],
expected:'Valid file uploaded and listed; oversized/unsupported rejected with message',
priority:'P1',type:'Security',status:'NOT RUN',evidence:'INFERRED',notes:'Limits inferred from 20MB rule on other forms'});
tc({id:'TC-TSK-017',us:'US-TSK-002',ac:'AC-TSK-002-01',module:'Tasks',feature:'My tasks',ts:'TS-TSK-023',title:'Verify My tasks lists cross-project assignments with badge count',
pre:'Sidebar visible',
data:'Badge shows 6',
steps:['Click My tasks','Count rows','Compare with badge'],
expected:'All visible tasks across projects listed; badge count consistent (6 rows observed)',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-TSK-018',us:'US-SEC-001',ac:'AC-SEC-001-02',module:'Tasks',feature:'Access control',ts:'TS-TSK-024',title:'Design: verify engineer cannot open task records of other projects by ID (IDOR)',
pre:'Two engineer sessions',
data:'Task IDs',
steps:['As engineer A, request engineer B\u0027s task by URL/API'],
expected:'Denied; no data leak',
priority:'P0',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only; scoped-access rule observed in UI note'});

/* ===================== M04 INSPECTIONS ===================== */
tc({id:'TC-INS-001',us:'US-INS-001',ac:'AC-INS-001-02',module:'Inspections',feature:'Registry',ts:'TS-INS-002',title:'Verify inspections registry empty state',
pre:'No inspections exist',
data:'—',
steps:['Open Inspections module'],
expected:'Table headers shown; empty state "ابدأ أول فحص للمشروع" with إنشاء فحص CTA',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-INS-002',us:'US-INS-002',ac:'AC-INS-002-01',module:'Inspections',feature:'Start inspection',ts:'TS-INS-003',title:'Verify valid inspection start opens the checklist form',
pre:'Inspections page open; templates imported',
data:'Project=PRJ-2026-001, Task=استلام حديد تسليح الأعمدة, Template=ص2 (8 بند), Location=الدور الأول, Date=today',
steps:['Click إنشاء فحص','Fill all required fields','Click فتح النموذج'],
expected:'Checklist opens with 8 items from template ص2; round created under the task',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-INS-003',us:'US-INS-002',ac:'AC-INS-002-02',module:'Inspections',feature:'Start inspection',ts:'TS-INS-004',title:'Verify validation when required inspection fields missing',
pre:'Start-inspection drawer open',
data:'Leave task/template/location/date empty',
steps:['Click فتح النموذج with empty required fields'],
expected:'Blocked with validation messages',
priority:'P1',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-INS-004',us:'US-INS-002',ac:'AC-INS-002-05',module:'Inspections',feature:'Start inspection',ts:'TS-INS-005',title:'Verify task dropdown lists only tasks of selected project',
pre:'Start-inspection drawer open',
data:'Project=PRJ-2026-002',
steps:['Select project 2','Open task dropdown'],
expected:'Only tasks of project 2 listed (integration dependency)',
priority:'P1',type:'Integration',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-INS-005',us:'US-INS-002',ac:'AC-INS-002-03',module:'Inspections',feature:'Start inspection',ts:'TS-INS-006',title:'Verify launching inspection from task drawer pre-contextualizes the task',
pre:'Task drawer open for inspection-required task',
data:'Task استلام حديد تسليح الأعمدة',
steps:['Click فتح نموذج فحص','Inspect dialog defaults'],
expected:'Dialog opens with the task\u0027s project preselected (pre-contextualization to verify)',
priority:'P1',type:'Integration',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-INS-006',us:'US-TPL-002',ac:'AC-TPL-002-01',module:'Inspections',feature:'Template isolation',ts:'TS-INS-009',title:'Verify template edits do not alter previously created inspection rounds',
pre:'Round R created from template ص2; then edit ص2 items',
data:'Add/remove one item',
steps:['Edit template','Open round R'],
expected:'R retains original 8 items; only new rounds use edited list',
priority:'P1',type:'Integration',status:'NOT RUN',evidence:'OBSERVED (rule text)',notes:''});
tc({id:'TC-INS-007',us:'US-SEC-001',ac:'AC-SEC-001-01',module:'Inspections',feature:'Access control',ts:'TS-INS-010',title:'Design: verify engineer sees only entitled inspections',
pre:'Sessions with different roles',
data:'—',
steps:['As engineer without assignment, open Inspections registry'],
expected:'Only entitled rows visible',
priority:'P1',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only'});

/* ===================== M05 DOCUMENTS ===================== */
tc({id:'TC-DOC-001',us:'US-DOC-001',ac:'AC-DOC-001-03',module:'Documents',feature:'Registry',ts:'TS-DOC-002',title:'Verify document registry empty state and search field presence',
pre:'No documents uploaded',
data:'—',
steps:['Open Documents & drawings module','Observe empty state and search box'],
expected:'Empty state "مستندات المشروع في مكان واحدة" with upload CTA; search available',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-DOC-002',us:'US-DOC-002',ac:'AC-DOC-002-01',module:'Documents',feature:'Upload',ts:'TS-DOC-003',title:'Verify valid document upload with all required fields',
pre:'Upload drawer open',
data:'Title=مخطط معماري دور أول, Classification=رسومات معمارية, Version=1, Status=مسودة, Availability=داخلي, File=PDF 5MB',
steps:['Fill fields','Choose file','Click حفظ'],
expected:'Document saved as version 1 and listed in registry',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-DOC-003',us:'US-DOC-002',ac:'AC-DOC-002-02',module:'Documents',feature:'Upload',ts:'TS-DOC-004',title:'Verify upload validation when required fields empty',
pre:'Upload drawer open',
data:'Empty title/classification/version/status/availability',
steps:['Click حفظ with empty required fields'],
expected:'Blocked with validation messages',
priority:'P1',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-DOC-004',us:'US-DOC-002',ac:'AC-DOC-002-03',module:'Documents',feature:'Upload',ts:'TS-DOC-005',title:'Verify file larger than 20MB is rejected',
pre:'Upload drawer open',
data:'PDF 25MB',
steps:['Select 25MB file','Attempt save'],
expected:'Rejected with clear size-limit message (UI states limit ≤20MB)',
priority:'P1',type:'Boundary',status:'NOT RUN',evidence:'OBSERVED (limit text)',notes:''});
tc({id:'TC-DOC-005',us:'US-DOC-002',ac:'AC-DOC-002-03',module:'Documents',feature:'Upload',ts:'TS-DOC-006',title:'Verify boundary: file exactly 20MB accepted',
pre:'Upload drawer open',
data:'PDF exactly 20MB (20,000,000 bytes vs 20*1024*1024 — clarify basis)',
steps:['Select boundary file','Attempt save'],
expected:'Accepted (or clarified boundary) without crash',
priority:'P2',type:'Boundary',status:'NOT RUN',evidence:'INFERRED',notes:'Byte basis Requires clarification'});
tc({id:'TC-DOC-006',us:'US-DOC-002',ac:'AC-DOC-002-04',module:'Documents',feature:'Upload',ts:'TS-DOC-008',title:'Verify document linked to a task appears in that task\u0027s related documents',
pre:'Upload drawer open',
data:'Linked task=استلام حديد تسليح الأعمدة',
steps:['Upload with linked task','Open task drawer → المستندات المرتبطة'],
expected:'Document listed under the task',
priority:'P2',type:'Integration',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-DOC-007',us:'US-DOC-002',ac:'AC-DOC-002-01',module:'Documents',feature:'Versioning',ts:'TS-DOC-009',title:'Verify re-upload of same document creates a new version retaining the old one',
pre:'Document v1 exists',
data:'Same title, Version=2',
steps:['Upload second version','Open registry'],
expected:'Both versions retained; current version clearly identified',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'Subtitle: "كل إصدار محفوظ"'});
tc({id:'TC-DOC-008',us:'US-SEC-001',ac:'AC-SEC-001-01',module:'Documents',feature:'Availability',ts:'TS-DOC-010',title:'Design: verify task-specific documents hidden from non-assigned users',
pre:'Document availability=خاص بالمهمة',
data:'—',
steps:['Access as engineer not assigned to the task'],
expected:'Document not visible/downloadable',
priority:'P1',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only'});

/* ===================== M06 FINANCIAL ===================== */
tc({id:'TC-FIN-001',us:'US-FIN-001',ac:'AC-FIN-001-01',module:'Financial',feature:'Overview cards',ts:'TS-FIN-001',title:'Verify approved cost equals sum of approved expenses only',
pre:'Financial page open',
data:'EXP-001 approved 125,000 (paid 75,000); EXP-002 للمراجعة 28,000',
steps:['Open Financial','Read التكلفة المعتمدة card'],
expected:'125,000 EGP (for-review expense excluded) — rule "المصروفات المعتمدة فقط تدخل في إجمالي التكلفة"',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-FIN-002',us:'US-FIN-001',ac:'AC-FIN-001-02',module:'Financial',feature:'Overview cards',ts:'TS-FIN-002',title:'Verify unpaid-expenses card equals unpaid remainder of approved expenses',
pre:'Financial page open',
data:'EXP-001 unpaid 50,000; EXP-002 unpaid 28,000 (not approved)',
steps:['Read مصروفات غير مدفوعة card'],
expected:'50,000 EGP (excludes non-approved EXP-002)',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-FIN-003',us:'US-FIN-002',ac:'AC-FIN-002-01',module:'Financial',feature:'Record expense',ts:'TS-FIN-003',title:'Verify valid expense creation with required fields',
pre:'Record-expense drawer open',
data:'Project=PRJ-2026-002, Category=مواد, Description=دهانات, Supplier=مورد X, Amount=10,000, Paid=0',
steps:['Fill fields','Click حفظ'],
expected:'Expense created with EXP code; status per initial-state rule; appears in registry',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'Initial status Requires clarification'});
tc({id:'TC-FIN-004',us:'US-FIN-002',ac:'AC-FIN-002-02',module:'Financial',feature:'Record expense',ts:'TS-FIN-004',title:'Verify required-field validation on empty expense form',
pre:'Record-expense drawer open',
data:'Empty required fields',
steps:['Click حفظ empty'],
expected:'Blocked with per-field messages',
priority:'P0',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-FIN-005',us:'US-FIN-002',ac:'AC-FIN-002-02',module:'Financial',feature:'Record expense',ts:'TS-FIN-005',title:'Verify amount boundaries: zero, negative, huge, paid > total',
pre:'Record-expense drawer open',
data:'Amount=0/-5000/999,999,999; Paid=15,000 with Amount=10,000',
steps:['Enter each case','Attempt save'],
expected:'Defined behavior; negative amounts rejected (rule to confirm); paid>total rejected or warned',
priority:'P1',type:'Boundary',status:'NOT RUN',evidence:'UNKNOWN',notes:'Rules Requires Product Owner / Developer Clarification'});
tc({id:'TC-FIN-006',us:'US-FIN-003',ac:'AC-FIN-003-01',module:'Financial',feature:'Approve expense',ts:'TS-FIN-008',title:'Verify approving a for-review expense updates status and cost cards',
pre:'EXP-002 status للمراجعة; finance permission granted',
data:'EXP-002 28,000',
steps:['Click اعتماد on EXP-002 row','Confirm (dialog expected)','Check registry and cards'],
expected:'Status=معتمد; approved cost becomes 153,000; unpaid card 78,000',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'NOT executed during discovery — business action'});
tc({id:'TC-FIN-007',us:'US-FIN-004',ac:'AC-FIN-004-01',module:'Financial',feature:'Pay expense',ts:'TS-FIN-010',title:'Verify settling unpaid part of approved expense updates paid/unpaid figures',
pre:'EXP-001 approved with 50,000 unpaid',
data:'Pay 50,000 (or partial 10,000)',
steps:['Click سداد','Complete dialog','Check cards'],
expected:'Paid increases to 125,000 (or 85,000); unpaid card decreases accordingly',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'NOT executed during discovery'});
tc({id:'TC-FIN-008',us:'US-FIN-005',ac:'AC-FIN-005-01',module:'Financial',feature:'Reverse expense',ts:'TS-FIN-012',title:'Verify reversing an approved expense excludes it from approved cost',
pre:'EXP-001 approved',
data:'—',
steps:['Click عكس','Confirm','Check cards and registry'],
expected:'Expense removed/flagged reversed; cost cards recalculated; audit trail kept',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'Exact semantics Requires clarification; NOT executed'});
tc({id:'TC-FIN-009',us:'US-FIN-002',ac:'AC-FIN-002-04',module:'Financial',feature:'Owner-chargeable expense',ts:'TS-FIN-007',title:'Verify owner-chargeable approved expense triggers separate claim requirement',
pre:'Expense with "قابل للتحميل على المالك" checked and approved',
data:'—',
steps:['Approve expense','Open Owner account tab'],
expected:'Rule applied: separate claim required after approval (observed rule text)',
priority:'P1',type:'Integration',status:'NOT RUN',evidence:'OBSERVED (rule text)',notes:'Mechanics Requires clarification'});
tc({id:'TC-FIN-010',us:'US-FIN-003',ac:'AC-FIN-003-02',module:'Financial',feature:'Approve expense',ts:'TS-FIN-009',title:'Design: verify approve/pay/reverse restricted to finance-authorized roles',
pre:'Session without Finance permission',
data:'—',
steps:['Attempt approve/pay/reverse via UI and API'],
expected:'Actions unavailable/denied',
priority:'P0',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only'});
tc({id:'TC-FIN-011',us:'US-FIN-002',ac:'AC-FIN-002-01',module:'Financial',feature:'Record expense',ts:'TS-FIN-014',title:'Verify duplicate submission protection on expense save',
pre:'Record-expense drawer open',
data:'Valid data',
steps:['Double-click حفظ rapidly'],
expected:'Exactly one expense created (no duplicates)',
priority:'P2',type:'Error Handling',status:'NOT RUN',evidence:'INFERRED',notes:''});

/* ===================== M07 OWNER ACCOUNT ===================== */
tc({id:'TC-OWN-001',us:'US-OWN-001',ac:'AC-OWN-001-01',module:'Owner Account',feature:'Statement figures',ts:'TS-OWN-001',title:'Verify owner statement figures consistent with claims and collections tables',
pre:'Owner account tab of PRJ-2026-001',
data:'Agreement 1,500,000; claim 300,000; collection 200,000; overdue 100,000',
steps:['Open tab','Verify each figure against tables'],
expected:'قيمة الاتفاق 1,500,000 / مطالبات إضافية 0 / المتبقي للمطالبة 1,200,000 / رصيد مقدم غير مخصص 0 / مبالغ متأخرة 100,000 rendered',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:'Formula of "مبالغ متأخرة" Requires clarification'});
tc({id:'TC-OWN-002',us:'US-OWN-002',ac:'AC-OWN-002-01',module:'Owner Account',feature:'Issue claim',ts:'TS-OWN-003',title:'Verify issuing a valid claim adds it to the claims table',
pre:'Owner account tab open',
data:'Description=مطالبة أعمال إضافية, Type=إضافي, Amount=50,000, Dates=today/+30d',
steps:['Click مطالبة جديدة','Fill fields','Save'],
expected:'Claim listed with type إضافي; مطالبات إضافية figure updates',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-OWN-003',us:'US-OWN-002',ac:'AC-OWN-002-02',module:'Owner Account',feature:'Issue claim',ts:'TS-OWN-005',title:'Verify contract-type claims reduce "المتبقي من العقد للمطالبة"',
pre:'Owner account tab open',
data:'Contract claim 100,000',
steps:['Issue contract claim','Check figures'],
expected:'المتبقي من العقد للمطالبة decreases by 100,000 (1,200,000→1,100,000)',
priority:'P1',type:'Integration',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-OWN-004',us:'US-OWN-003',ac:'AC-OWN-003-01',module:'Owner Account',feature:'Register payment',ts:'TS-OWN-006',title:'Verify valid payment with claim allocation records and allocates correctly',
pre:'Owner account tab open',
data:'Amount=100,000, Method=تحويل بنكي, Reference=TRX-2001, Allocation=مطالبة أعمال إضافية',
steps:['Click تسجيل دفعة','Fill and save'],
expected:'Collection row appears with allocation; claim balance reduced',
priority:'P0',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-OWN-005',us:'US-OWN-003',ac:'AC-OWN-003-02',module:'Owner Account',feature:'Register payment',ts:'TS-OWN-007',title:'Verify payment exceeding claim balance becomes unallocated advance',
pre:'Claim balance 100,000',
data:'Payment 150,000 allocated to that claim',
steps:['Register payment','Check رصيد مقدم غير مخصص figure'],
expected:'Claim fully allocated; 50,000 appears as unallocated advance (observed rule text)',
priority:'P0',type:'Boundary',status:'NOT RUN',evidence:'OBSERVED (rule text)',notes:''});
tc({id:'TC-OWN-006',us:'US-OWN-003',ac:'AC-OWN-003-03',module:'Owner Account',feature:'Register payment',ts:'TS-OWN-008',title:'Verify detailed multi-claim allocation exceeding payment amount is rejected',
pre:'Register-payment drawer open',
data:'Payment 100,000; allocations 80,000+50,000',
steps:['Enter detailed allocations exceeding amount','Attempt save'],
expected:'Validation prevents over-allocation',
priority:'P1',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-OWN-007',us:'US-OWN-004',ac:'AC-OWN-004-01',module:'Owner Account',feature:'Correct claim',ts:'TS-OWN-010',title:'Verify تصحيح on an approved claim updates figures with audit trail',
pre:'Approved claim exists (الدفعة المقدمة)',
data:'—',
steps:['Click تصحيح','Observe flow (do not execute without authorization)'],
expected:'Correction flow defined; history retained',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'UNKNOWN',notes:'Flow unknown — inspect in authorized environment'});
tc({id:'TC-OWN-008',us:'US-OWN-004',ac:'AC-OWN-004-02',module:'Owner Account',feature:'Refund/reverse',ts:'TS-OWN-011',title:'Verify رد مبلغ / عكس الإيصال restore claim allocations',
pre:'Collection with allocation exists',
data:'—',
steps:['Inspect action buttons (no execution)','Design expected outcome'],
expected:'Reverse restores allocations; balances recalculated; audit logged',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'UNKNOWN',notes:'Buttons observed only'});
tc({id:'TC-OWN-009',us:'US-OWN-001',ac:'AC-OWN-001-02',module:'Owner Account',feature:'Statement print',ts:'TS-OWN-012',title:'Verify طباعة / حفظ PDF produces the statement',
pre:'Owner account tab open',
data:'—',
steps:['Click طباعة / حفظ PDF'],
expected:'Printable statement/PDF generated',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-OWN-010',us:'US-SEC-001',ac:'AC-SEC-001-01',module:'Owner Account',feature:'Access control',ts:'TS-OWN-013',title:'Design: verify owner account inaccessible without Finance permission',
pre:'Engineer session without Finance role',
data:'—',
steps:['Open project → Owner account tab as restricted user (UI + API)'],
expected:'Tab hidden/denied; API returns 403',
priority:'P0',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'UI note says task-assigned engineers don\u0027t see owner statement'});

/* ===================== M08 TEMPLATES ===================== */
tc({id:'TC-TPL-001',us:'US-TPL-001',ac:'AC-TPL-001-01',module:'Templates',feature:'Library',ts:'TS-TPL-001',title:'Verify templates library renders 7 activity + 31 inspection templates',
pre:'Templates page open',
data:'—',
steps:['Open Templates & procedures','Count cards in both sections'],
expected:'7 activity templates with item counts; 31 inspection pages with page number, title, items, version 1, import badge',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-TPL-002',us:'US-TPL-001',ac:'AC-TPL-001-02',module:'Templates',feature:'Library',ts:'TS-TPL-002',title:'Verify source PDF links open the original files',
pre:'Templates page open',
data:'/sources/inspection-forms.pdf, work-activities.pdf, procedures.pdf',
steps:['Click each source link'],
expected:'PDFs open/download correctly',
priority:'P3',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TPL-003',us:'US-TPL-002',ac:'AC-TPL-002-01',module:'Templates',feature:'Edit template',ts:'TS-TPL-003',title:'Verify editing an inspection template saves name and items',
pre:'Template editor open (ص2)',
data:'Name edited; one item line added',
steps:['Edit fields','Click حفظ','Reopen template'],
expected:'Edits persisted; badge/version history per rule; note "applies to new records only" honored',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'OBSERVED (editor)',notes:'NOT saved during discovery'});
tc({id:'TC-TPL-004',us:'US-TPL-002',ac:'AC-TPL-002-02',module:'Templates',feature:'Edit template',ts:'TS-TPL-004',title:'Verify empty template name or items rejected',
pre:'Template editor open',
data:'Clear name/items',
steps:['Clear fields','Attempt save'],
expected:'Validation blocks save',
priority:'P3',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});

/* ===================== M09 TEAM & ACCESS ===================== */
tc({id:'TC-TM-001',us:'US-TM-001',ac:'AC-TM-001-01',module:'Team & Access',feature:'Member list',ts:'TS-TM-001',title:'Verify members table shows name, email, permission badges',
pre:'Team & access page open',
data:'Member مدير المشاريع / preview@example.test',
steps:['Open Team & access'],
expected:'Row shows name, email, badges مسؤول النظام + المالية',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-TM-002',us:'US-TM-002',ac:'AC-TM-002-01',module:'Team & Access',feature:'Add member',ts:'TS-TM-002',title:'Verify adding a member with roles makes him selectable in engineer dropdowns',
pre:'Add-member drawer open',
data:'Name=م. اختبار, Email=test.member@example.test, Roles=مهندس',
steps:['Fill fields','Save','Open Add-task engineer dropdown'],
expected:'Member added; appears in engineer select; no invitation email sent (per note)',
priority:'P1',type:'Integration',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TM-003',us:'US-TM-002',ac:'AC-TM-002-03',module:'Team & Access',feature:'Add member',ts:'TS-TM-003',title:'Verify email format validation on member creation',
pre:'Add-member drawer open',
data:'Email=invalid-email',
steps:['Enter invalid email','Attempt save'],
expected:'Validation error on email field',
priority:'P2',type:'Negative',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-TM-004',us:'US-TM-002',ac:'AC-TM-002-02',module:'Team & Access',feature:'Add member',ts:'TS-TM-004',title:'Verify duplicate login email handling',
pre:'Existing member email known',
data:'preview@example.test',
steps:['Add member with existing email','Attempt save'],
expected:'Duplicate rejected or clarified behavior',
priority:'P2',type:'Negative',status:'NOT RUN',evidence:'UNKNOWN',notes:'Requires clarification'});
tc({id:'TC-TM-005',us:'US-TM-002',ac:'AC-TM-002-01',module:'Team & Access',feature:'Add member',ts:'TS-TM-005',title:'Verify member creation with no role selected',
pre:'Add-member drawer open',
data:'Uncheck all roles',
steps:['Uncheck مهندس and others','Attempt save'],
expected:'Defined behavior (blocked or member without roles)',
priority:'P2',type:'Boundary',status:'NOT RUN',evidence:'UNKNOWN',notes:'Default = مهندس checked'});
tc({id:'TC-TM-006',us:'US-TM-003',ac:'AC-TM-003-02',module:'Team & Access',feature:'Backups',ts:'TS-TM-008',title:'Verify restore semantics keep current state as a new backup copy',
pre:'Backups modal text as spec',
data:'—',
steps:['Modify a record (authorized env)','Open backups modal/restore UI'],
expected:'Pre-change snapshot exists; restore returns selected state and keeps current as new copy',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:'Restore UI not present in preview — clarify availability'});

/* ===================== M10 GLOBAL ===================== */
tc({id:'TC-UI-001',us:'US-UI-001',ac:'AC-UI-001-01',module:'Global UI',feature:'Language',ts:'TS-UI-001',title:'Verify language toggle switches navigation labels',
pre:'Any page open',
data:'—',
steps:['Click عربي','Then click English'],
expected:'Sidebar/topbar labels switch AR↔EN (observed both directions)',
priority:'P3',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-UI-002',us:'US-UI-001',ac:'AC-UI-001-02',module:'Global UI',feature:'Language',ts:'TS-UI-002',title:'Verify module page content is translated in English mode',
pre:'English mode active',
data:'Team & access page',
steps:['Open Team & access in EN mode'],
expected:'Page content translated; CURRENTLY FAILS (content stays Arabic) — defect candidate',
priority:'P2',type:'UI',status:'NOT RUN',evidence:'OBSERVED',notes:'i18n gap observed'});
tc({id:'TC-UI-003',us:'US-UI-002',ac:'AC-UI-002-01',module:'Global UI',feature:'Dark mode',ts:'TS-UI-003',title:'Verify dark-mode toggle applies theme across pages',
pre:'Any page open',
data:'—',
steps:['Toggle dark mode','Navigate across modules'],
expected:'Theme consistent on all pages; no data impact; persistence across reload (clarify)',
priority:'P3',type:'UI',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-UI-004',us:'US-UI-003',ac:'AC-UI-003-01',module:'Global UI',feature:'Notifications',ts:'TS-UI-004',title:'Verify notifications drawer lists overdue tasks with due dates',
pre:'Overdue tasks exist',
data:'5 overdue demo tasks',
steps:['Click the bell icon'],
expected:'Drawer "الإشعارات والمتابعة" lists 5 items with "تجاوز موعد الاستحقاق · date"',
priority:'P1',type:'Functional',status:'NOT RUN',evidence:'OBSERVED',notes:''});
tc({id:'TC-UI-005',us:'US-UI-003',ac:'AC-UI-003-02',module:'Global UI',feature:'Notifications',ts:'TS-UI-005',title:'Verify clicking a notification opens the related task',
pre:'Notifications drawer open',
data:'Item استلام حديد تسليح الأعمدة',
steps:['Click the notification item'],
expected:'Related task drawer/page opens',
priority:'P2',type:'Functional',status:'NOT RUN',evidence:'INFERRED',notes:''});
tc({id:'TC-UI-006',us:'US-UI-003',ac:'AC-UI-003-03',module:'Global UI',feature:'Profile',ts:'TS-UI-006',title:'Verify profile card click behavior',
pre:'Any page open',
data:'—',
steps:['Click sidebar profile card'],
expected:'Expected menu (profile/logout/switch) — currently no visible response',
priority:'P3',type:'UI',status:'NOT RUN',evidence:'UNKNOWN',notes:'Behavior Requires clarification — possible defect'});
tc({id:'TC-UI-007',us:'US-SEC-001',ac:'AC-SEC-001-03',module:'Global UI',feature:'Session',ts:'TS-UI-007',title:'Design: verify unauthenticated access redirects to login',
pre:'No active session (fresh browser profile)',
data:'—',
steps:['Open https://alquds.everonltd.com/ without session'],
expected:'Redirect to login / access denied',
priority:'P0',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Login flow not observed during discovery'});
tc({id:'TC-UI-008',us:'US-UI-001',ac:'AC-UI-001-01',module:'Global UI',feature:'Session',ts:'TS-UI-008',title:'Design: verify session expiry prompts re-authentication without data loss',
pre:'Active session expired',
data:'—',
steps:['Let session expire','Attempt an action'],
expected:'Re-auth prompt; no silent failure or data loss',
priority:'P1',type:'Security',status:'NOT RUN',evidence:'UNKNOWN',notes:'Design only'});
tc({id:'TC-UI-009',us:'US-UI-003',ac:'AC-UI-003-01',module:'Global UI',feature:'Responsive',ts:'TS-UI-010',title:'Verify responsive layout on tablet/mobile widths',
pre:'Browser resized',
data:'1024px, 768px, 390px widths',
steps:['Resize and navigate key pages'],
expected:'Layout adapts; tables/drawers usable; no overlap',
priority:'P3',type:'UI',status:'NOT RUN',evidence:'INFERRED',notes:''});

/* ===================== EXPORT ===================== */
function ensure(p){ fs.mkdirSync(path.dirname(p), { recursive: true }); }
const headers = ['Test Case ID','User Story ID','Acceptance Criteria ID','Module','Feature','Test Scenario ID','Test Case Title','Preconditions','Test Data','Test Steps','Expected Result','Priority','Test Type','Execution Status','Evidence','Notes'];
function csv(rows){ return '\uFEFF' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g,'""') + '"').join(',')).join('\r\n'); }
const rows = T.map(t => [t.id,t.us,t.ac,t.module,t.feature,t.ts,t.title,t.pre,t.data,t.steps.join(' | '),t.expected,t.priority,t.type,t.status,t.evidence,t.notes]);
const csvPath = path.join(base,'04-Test-Cases','Detailed-Test-Cases.csv');
ensure(csvPath);
fs.writeFileSync(csvPath, csv([headers,...rows]));

// Markdown version
let md = '# Detailed Test Cases — Alquds PM\n\nTotal: **' + T.length + '** test cases. All statuses: **NOT RUN**. Evidence: OBSERVED / INFERRED / UNKNOWN.\n\n';
const mods = {};
T.forEach(t => { (mods[t.module] = mods[t.module] || []).push(t); });
for (const m of Object.keys(mods)) {
  md += '\n## ' + m + '\n\n';
  mods[m].forEach(t => {
    md += '### ' + t.id + ' — ' + t.title + '\n\n' +
      '| Field | Value |\n|---|---|\n' +
      '| User Story | ' + t.us + ' |\n' +
      '| Acceptance Criteria | ' + t.ac + ' |\n' +
      '| Module / Feature | ' + t.module + ' / ' + t.feature + ' |\n' +
      '| Test Scenario | ' + t.ts + ' |\n' +
      '| Preconditions | ' + t.pre + ' |\n' +
      '| Test Data | ' + t.data + ' |\n' +
      '| Test Steps | ' + t.steps.map((s,i)=>(i+1)+'. '+s).join(' ') + ' |\n' +
      '| Expected Result | ' + t.expected + ' |\n' +
      '| Priority | ' + t.priority + ' |\n' +
      '| Test Type | ' + t.type + ' |\n' +
      '| Execution Status | ' + t.status + ' |\n' +
      '| Evidence | ' + t.evidence + ' |\n' +
      '| Notes | ' + (t.notes || '—') + ' |\n\n';
  });
}
fs.writeFileSync(path.join(base,'04-Test-Cases','Detailed-Test-Cases.md'), md);

/* ===================== RTM ===================== */
const rtm = [];
T.forEach(t => rtm.push([t.module,t.feature,t.us,t.ac,t.ts,t.id,t.type,t.priority]));
const rHeaders = ['Module','Feature','User Story ID','Acceptance Criteria ID','Test Scenario ID','Test Case ID','Test Type','Priority'];
const rPath = path.join(base,'05-Traceability','RTM.csv');
ensure(rPath);
fs.writeFileSync(rPath, csv([rHeaders,...rtm]));

// coverage summary per feature
const feat = {};
T.forEach(t => {
  const k = t.module + ' / ' + t.feature;
  const f = feat[k] = feat[k] || {us:new Set(),ac:new Set(),ts:new Set(),tc:0,types:{}};
  f.us.add(t.us); f.ac.add(t.ac); f.ts.add(t.ts); f.tc++;
  t.type.split('/').forEach(x => f.types[x] = (f.types[x]||0)+1);
});
let cov = '# RTM Coverage Summary (from test cases)\n\n| Module / Feature | User Stories | ACs | Scenarios | Test Cases | Types |\n|---|---|---|---|---|---|\n';
Object.keys(feat).sort().forEach(k => {
  const f = feat[k];
  cov += '| ' + k + ' | ' + [...f.us].join(', ') + ' | ' + f.ac.size + ' | ' + f.ts.size + ' | ' + f.tc + ' | ' + Object.entries(f.types).map(([a,b])=>a+'×'+b).join(', ') + ' |\n';
});
fs.writeFileSync(path.join(base,'05-Traceability','RTM-Summary.md'), cov);

console.log('test cases:', T.length, '| rtm rows:', rtm.length);
