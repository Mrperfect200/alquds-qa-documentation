# Discovery Evidence Log — Alquds PM

Session: read-only exploration of https://alquds.everonltd.com/ on 15 Nov 2026.
Mode: DISCOVERY + TEST DESIGN ONLY. **No business action was executed** (no saves, approvals, payments, uploads, deletions). Forms were opened and cancelled via إلغاء only. All test cases remain NOT RUN.

---

## 1. Pages Inspected (navigation tree walk)

| # | Page | Route/Entry | Key Evidence Captured |
|---|---|---|---|
| 1 | Dashboard | Landing | KPI cards (2/3 active, 2 in-progress, 5 late, 1 review), project cards, needs-attention list, distribution chart (8 tasks: 2/2/1/1/2/0), updates feed, CTA buttons |
| 2 | Projects list | Sidebar → Projects | 3 cards PRJ-2026-001..003, search box, مشروع جديد |
| 3 | Project details — Overview | Card click PRJ-2026-001 | Detail card (engineer/scope/dates/floors/area/phone/email/description), completion 40% (2/5), financial strip (125,000/75,000/50,000/100,000), tasks table |
| 4 | Project details — Tasks tab | Tab click | Search, 7-status filter, export button, 5 tasks |
| 5 | Task detail drawer | Row click (استلام حديد تسليح الأعمدة) | Status select + disabled save, inspection notice + فتح نموذج فحص, reassign block (engineer*, due*, owner-confirm checkbox), attachments control, related docs, comments + disabled submit |
| 6 | Project details — Documents tab | Tab click | Empty state, رفع مستند |
| 7 | Project details — Inspections tab | Tab click | Empty table (form/project/round/engineer/status), إنشاء فحص |
| 8 | Project details — Expenses tab | Tab click | Financial strip, 2 expense rows (EXP-001 معتمد w/ سداد+عكس; EXP-002 للمراجعة w/ اعتماد) |
| 9 | Project details — Owner account tab | Tab click | 5 contract figures, claims table (1 row عقد معتمد + تصحيح), collections table (TRX-1001 + رد مبلغ/عكس الإيصال), مطالبة جديدة, تسجيل دفعة, طباعة/PDF |
| 10 | Project details — Activity log tab | Tab click | Creation event with actor + timestamp |
| 11 | Create Project drawer | مشروع جديد | Full §Form-01 incl. 7 activity-template checkboxes + per-floor note; Cancel/Save |
| 12 | My tasks | Sidebar | Cross-project table (8 rows incl. badge 6), same filters/export, مهمة جديدة |
| 13 | Inspections registry | Sidebar | Empty state, إنشاء فحص |
| 14 | Start New Inspection drawer | إنشاء فحص (also via فتح نموذج فحص from task drawer) | §Form-04, 31-template dropdown, فتح النموذج |
| 15 | Documents & drawings | Sidebar | Empty state, رفع مستند |
| 16 | Upload document drawer | رفع مستند | §Form-05: 10 classifications, version, status draft/submitted, 3 availability levels, linked task, 20MB file |
| 17 | Financial | Sidebar | Per-project financial cards, expense registry with row actions, export |
| 18 | Record expense drawer | تسجيل مصروف | §Form-06 incl. owner-chargeable checkbox, 20MB attachment |
| 19 | Templates & procedures | Sidebar | 31 inspection templates, 7 activity templates, source PDF links, editors, procedures/activities references |
| 20 | Inspection template editor | ص2 click | Name*, items textarea (one per line, prefilled 8 items), "new records only" note |
| 21 | Activity template editor | تجهيز وحفر click | Same structure |
| 22 | Team & access | Sidebar | Members table (1 row: preview@example.test, SysAdmin+Finance), finance-scope note, backups button, no-invite note |
| 23 | Add member drawer | إضافة عضو | Name*, login email*, 4 role checkboxes (مهندس default) |
| 24 | Backups & restore modal | Button click | Informational text only (auto-backup per modification; restore keeps current as new copy) |
| 25 | Notifications drawer | Bell icon | 5 overdue items "تجاوز موعد الاستحقاق · date" |
| 26 | Language toggle | عربي/English | Shell switches; module content stayed Arabic in EN (i18n gap) |

## 2. Dropdowns Inspected

| Dropdown | Options captured |
|---|---|
| Task status filter & task status update | الكل/لم تبدأ/قيد التنفيذ/متوقفة/للمراجعة/مكتملة/ملغاة (filter adds الكل) |
| Project status | مخطط (default)/نشط/متوقف/مكتمل/مؤرشف |
| Currency | EGP only |
| Responsible engineer | مدير المشاريع / م. أحمد حسن / م. سارة علي / م. عمر محمود |
| Stage | تجهيز وحفر/الأساسات/الهيكل الإنشائي/المباني/التشطيبات/التصميم/التراخيص |
| Priority | منخفضة/متوسطة/عالية |
| Expense category | مواد/عمالة/مقاول باطن/نقل/معدات/رسوم تراخيص/أتعاب مهنية/متنوع |
| Payment method (expense & owner payment) | تحويل بنكي/نقدي/شيك/بطاقة |
| Document classification | 10 categories (see Structure doc) |
| Document status | مسودة/مقدم |
| Document availability | داخلي/خاص بالمهمة/قابل للمشاركة مع المالك |
| Inspection template | 31 items "صN · name (n بند)" |
| Claim type | عقد/إضافي |
| Payment allocation | دفعة مقدمة غير مخصصة / claim list |

## 3. Features Discovered vs Partially Discovered

**Fully discovered (UI):** dashboard, projects list/search, create-project form, project overview tabs, task table/filter/search, task drawer, my-tasks, create-inspection form, upload-document form, record-expense form, new-claim form, register-payment form, add-member form, template library, template editors, notifications, language/dark toggles, backups info modal.

**Partially discovered (button present, behavior not opened/executed by policy):**
- تقرير المشروع (project report)
- تصدير Excel CSV (tasks & expenses)
- Expense row actions: سداد / عكس / اعتماد
- Owner actions: تصحيح / رد مبلغ / عكس الإيصال
- طباعة / حفظ PDF
- Task attachment upload control
- Member row click (no response observed)
- Expense row click (no detail view observed)

**Not accessible / not observed:**
- Login/authentication screen (session pre-authenticated)
- Logout (no affordance found)
- Engineer-role session view
- Owner-facing portal
- Inspection execution form (post-فتح النموذج screens — requires creating a round, a business action)
- API endpoints (no documentation)

## 4. Assumptions Recorded

1. Current session (Project Manager with SysAdmin+Finance) sees the maximum UI; restricted-role views may hide modules (UNVERIFIED).
2. "متأخرة" badge = due date < today AND status not مكتملة/ملغاة (INFERRED).
3. Task-completion % = completed tasks / total tasks (observed 2/5 = 40%).
4. Stage list in Add-task equals the 7 activity templates in Templates module (names match exactly).
5. File limit 20MB applies to task attachments too (inferred from consistent UI text on other uploaders).
6. PRJ codes auto-generated as PRJ-YYYY-NNN sequential (observed 001..003).

## 5. Unknown Behaviors (require authorized execution or spec)

- All save/approve/pay/reverse/refund/correct flows (business actions — intentionally not executed).
- Inspection round lifecycle after فتح النموذج.
- Export file contents/format.
- Report generation output.
- Session/auth behaviors, rate limiting, security controls.
- Restore/backup UI beyond the informational modal.
- Pagination behavior at scale (no pagination controls anywhere).

## 6. Defect Candidates Observed During Discovery (UI-level, no execution)

| # | Observation | Where | Severity guess |
|---|---|---|---|
| D-01 | English mode leaves module content in Arabic (partial i18n) | Team & access (also likely other modules) | Medium |
| D-02 | Sidebar profile card click has no visible response (no menu/logout found) | Global shell | Medium — logout undiscoverable |
| D-03 | Member table row click produces no visible action (no edit/details) | Team & access | Low/Medium |
| D-04 | Expense row click (cursor=pointer) opens no detail view | Financial | Low |
| D-05 | Activity-template editor opened with apparently empty fields (no prefill) while inspection editor prefills — inconsistent | Templates | Low |

---

## 7. Evidence source added 17 Nov 2026 — API Contract v1.0

A new evidence source (`API-CONTRACT.md`, v1.0, based on app 1.1.0) was supplied by the team. It is **documented**, not UI-observed, and is tagged **[DOCUMENTED]** across the package.

**What it adds beyond the UI discovery**
- Authentication: email+password then 6-digit OTP, token with 24h expiry, forgot/reset/change password, logout (204) — closes the login/logout blind spot (OQ-001/029).
- Optimistic locking: `version` on every mutation with `409 VERSION_CONFLICT` and a standard error body.
- Role matrix: admin / manager / finance / engineer per operation (closes OQ-002 for documented cells).
- Inspection lifecycle: مسودة → للمراجعة → معتمد / مطلوب تصحيح, rounds, reinspect, item responses, draft-only attachments (closes OQ-013).
- Document approval: newer approved revision supersedes the prior one as مستبدل; upload 15 MB with a blocked-extension list; file download endpoint.
- Finance rules: reversal requires a reason (معكوس), finance-summary fields, charge credit notes, receipt reverse/refund.
- Task rules: pause requires a reason; engineers cannot complete directly; inspection gate; owner confirmation for drawing issuance.
- Backups API: list/restore, retention 30, admin only.
- NFRs: HTTPS, OTP never returned in production, password hashing (PBKDF2/bcrypt), audit history, CORS, auth rate limits.

**Mismatches between UI and contract (new defect candidates)**

| # | Observation | UI value | Contract value | Severity guess |
|---|---|---|---|---|
| D-06 | File size limit conflict | 20 MB stated in uploaders | 15 MB suggested max | Medium |
| D-07 | Document status enum conflict | مسودة / مقدم | مسودة / معتمد / مستبدل | Medium–High (migration) |
| D-08 | Document visibility enum conflict | داخلي / خاص بالمهمة / قابل للمشاركة مع المالك | "عام" | Medium |
| D-09 | Logout discoverability | No logout affordance found in UI | `POST /auth/logout` defined | Medium (UI gap confirmed) |

**Status of previously unknown behaviors:** login, session expiry, permission enforcement, inspection lifecycle, document approval, reversal semantics and backups now have written definitions — but **none has been executed**. All 35 new test cases remain **NOT RUN**.
