# Module & Feature Inventory — Alquds PM

Evidence key: OBSERVED / INFERRED / UNKNOWN. Status: Discovered / Partially Discovered.

| Module ID | Module Name | Feature ID | Feature Name | Description | User Roles | Main Actions | Input Fields | Dependencies | Discovery Status | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M01 | Dashboard | F-M01-01 | View KPI summary | Shows active projects, in-progress tasks, late tasks, awaiting review | PM | View | — | Projects, Tasks, Inspections | Discovered | OBSERVED | Counts derived from sample data |
| M01 | Dashboard | F-M01-02 | Current projects list | 3 project cards with progress | PM | Open project, View all | — | Projects | Discovered | OBSERVED | Card click opens project |
| M01 | Dashboard | F-M01-03 | Needs-attention list | Late and for-review priorities | PM | Go to tasks | — | Tasks | Discovered | OBSERVED | — |
| M01 | Dashboard | F-M01-04 | Task distribution chart | Task counts per 6 statuses | PM | View | — | Tasks | Discovered | OBSERVED | Footnote: % reflects tasks only, not physical progress |
| M01 | Dashboard | F-M01-05 | Latest updates feed | Recent events with actor+date | PM | View | — | All modules | Discovered | OBSERVED | — |
| M01 | Dashboard | F-M01-06 | New project CTA | Opens Create Project drawer | PM | Open form | — | Projects | Discovered | OBSERVED | — |
| M02 | Projects | F-M02-01 | View project list | Cards with code/status/owner/engineer/% | PM | Open project | — | — | Discovered | OBSERVED | — |
| M02 | Projects | F-M02-02 | Search projects | By name or engineer | PM | Type search | search text | — | Discovered | OBSERVED | Matching behavior needs live verification |
| M02 | Projects | F-M02-03 | Create project | Full setup form + activity templates | PM | Save/Cancel | 18 fields (see Structure doc) | Team (engineers), Templates | Discovered | OBSERVED | Project status default "مخطط"; currency EGP only |
| M02 | Projects | F-M02-04 | Activity templating at creation | Repeats selected template activities per floor | PM | Select templates | 7 checkboxes | Templates | Discovered | OBSERVED | Help text confirms per-floor repetition |
| M02 | Projects | F-M02-05 | View project overview | Details, completion, financial strip, tasks table | PM | Open tabs | — | Tasks, Financial | Discovered | OBSERVED | Completion % = completed tasks / total (2/5=40%) |
| M02 | Projects | F-M02-06 | Project report | "تقرير المشروع" button | PM | Generate report | — | All project data | Partially Discovered | OBSERVED (button) | Output format UNKNOWN |
| M02 | Projects | F-M02-07 | Activity log | Per-project event feed | PM | View | — | All project data | Discovered | OBSERVED | Only creation event visible in demo |
| M03 | Tasks | F-M03-01 | View tasks table | Task/project, stage+floor, engineer, due (late badge), status | PM | Open task | — | Projects | Discovered | OBSERVED | — |
| M03 | Tasks | F-M03-02 | Search tasks | By name or engineer | PM | Type search | search text | — | Discovered | OBSERVED | — |
| M03 | Tasks | F-M03-03 | Filter tasks by status | 7 statuses | PM | Select filter | status | — | Discovered | OBSERVED | — |
| M03 | Tasks | F-M03-04 | Export tasks Excel/CSV | Download button | PM | Export | — | — | Partially Discovered | OBSERVED (button) | File format/contents UNKNOWN |
| M03 | Tasks | F-M03-05 | Add task | Form with project/engineer/stage/priority/dates | PM | Save/Cancel | 10 fields | Team, Templates (stages) | Discovered | OBSERVED | Due date defaults to today |
| M03 | Tasks | F-M03-06 | Update task status | Status select + save (disabled until chosen) | PM | Save | status | — | Discovered | OBSERVED | Save disabled with no selection (good UX) |
| M03 | Tasks | F-M03-07 | Reassign task | Engineer select + due date + owner-confirmation checkbox | PM | Save | engineer, date, checkbox | Team | Discovered | OBSERVED | Both marked required (*) |
| M03 | Tasks | F-M03-08 | Task attachments | Add image/attachment control | PM | Upload | file | Documents | Partially Discovered | OBSERVED (control) | Upload flow not opened (avoid data change) |
| M03 | Tasks | F-M03-09 | Task comments | Comment box + submit (disabled until text) | PM | Submit comment | comment text | — | Discovered | OBSERVED | Submit button state observed |
| M03 | Tasks | F-M03-10 | Inspection gating | Tasks flagged "requires inspection" show notice + open inspection form | PM | Open inspection form | — | Inspections | Discovered | OBSERVED | Rule: inspection required before closure |
| M03 | Tasks | F-M03-11 | My tasks view | Cross-project list "مهامي وفريق العمل" | PM | Same as above | — | Tasks | Discovered | OBSERVED | Badge count = 6 |
| M04 | Inspections | F-M04-01 | Inspection registry | Table form/project/round/engineer/status | PM | View | — | Projects, Tasks, Templates | Partially Discovered | OBSERVED (empty) | Round/status behaviors UNKNOWN |
| M04 | Inspections | F-M04-02 | Start inspection | Project+task+template+location+date+subcontractor rep | PM | Open form (فتح النموذج) | 6 fields | Templates | Discovered | OBSERVED | Form opens from registry and from task drawer |
| M05 | Documents | F-M05-01 | Document registry | Central list, search by name/engineer | PM | Search | search text | Projects | Partially Discovered | OBSERVED (empty) | List columns UNKNOWN (no rows) |
| M05 | Documents | F-M05-02 | Upload document/version | Classification, version, status, availability, linked task, file ≤20MB | PM | Save/Cancel | 10 fields + file | Projects, Tasks | Discovered | OBSERVED | Versioning implied "كل إصدار محفوظ" |
| M05 | Documents | F-M05-03 | Owner shareable availability | Availability option "قابل للمشاركة مع المالك" | PM | Select | — | Owner Account | Discovered | OBSERVED (option) | Owner-facing view UNKNOWN |
| M06 | Financial | F-M06-01 | Financial overview cards | Approved cost / collections / owner due per project | PM | View | — | Expenses, Owner Account | Discovered | OBSERVED | — |
| M06 | Financial | F-M06-02 | Expense registry | EXP-code rows with supplier/invoice, amount, paid, status, actions | PM | Row actions | — | Projects | Discovered | OBSERVED | Statuses seen: معتمد, للمراجعة |
| M06 | Financial | F-M06-03 | Record expense | Category/description/supplier/amount/paid/method | PM | Save/Cancel | 11 fields + file | Projects | Discovered | OBSERVED | Approved-only cost rule displayed |
| M06 | Financial | F-M06-04 | Approve expense (اعتماد) | Row action on "للمراجعة" expenses | PM | Approve | — | Expenses | Partially Discovered | OBSERVED (button) | NOT executed — destructive/business action |
| M06 | Financial | F-M06-05 | Pay expense (سداد) | Row action on approved expenses with unpaid part | PM | Pay | — | Expenses | Partially Discovered | OBSERVED (button) | NOT executed |
| M06 | Financial | F-M06-06 | Reverse expense (عكس) | Row action on approved expenses | PM | Reverse | — | Expenses | Partially Discovered | OBSERVED (button) | NOT executed |
| M06 | Financial | F-M06-07 | Export expenses | Export Excel CSV | PM | Export | — | — | Partially Discovered | OBSERVED (button) | — |
| M06 | Financial | F-M06-08 | Owner-chargeable expense | Checkbox: requires separate claim after approval | PM | Check | checkbox | Owner Account | Discovered | OBSERVED (option) | Cross-module rule |
| M07 | Owner Account | F-M07-01 | Owner statement figures | Agreement, additional claims, remaining, advance, overdue | PM | View | — | Claims, Collections | Discovered | OBSERVED | "مطالبات والتحصيلات منفصلة عن مصروفات المشروع" |
| M07 | Owner Account | F-M07-02 | Issue claim | Contract/Additional type, amount, dates | PM | Save/Cancel | 6 fields | Projects | Discovered | OBSERVED | — |
| M07 | Owner Account | F-M07-03 | Correct claim (تصحيح) | Action on approved claims | PM | Correct | — | Claims | Partially Discovered | OBSERVED (button) | NOT executed |
| M07 | Owner Account | F-M07-04 | Register payment | Amount, date, method, reference, allocation to claims | PM | Save/Cancel | 7 fields | Claims | Discovered | OBSERVED | Overpayment becomes unallocated advance |
| M07 | Owner Account | F-M07-05 | Refund / reverse receipt | Row actions on collections | PM | Refund/Reverse | — | Collections | Partially Discovered | OBSERVED (buttons) | NOT executed |
| M07 | Owner Account | F-M07-06 | Print / Save PDF | Statement print button | PM | Print | — | — | Partially Discovered | OBSERVED (button) | Layout UNKNOWN |
| M08 | Templates | F-M08-01 | View templates library | 7 activity + 31 inspection templates, source PDFs | PM | Browse, open PDF | — | — | Discovered | OBSERVED | Import warning: "review before use" |
| M08 | Templates | F-M08-02 | Edit inspection template | Name + items (one per line) | PM | Save/Cancel | 2 fields | — | Discovered | OBSERVED | Edits apply to new records only |
| M08 | Templates | F-M08-03 | Edit activity template | Same shape | PM | Save/Cancel | 2 fields | — | Discovered | OBSERVED | Same note |
| M09 | Team & Access | F-M09-01 | View members | Name, email, permission badges | PM | View | — | — | Discovered | OBSERVED | Permissions tied to login email |
| M09 | Team & Access | F-M09-02 | Add member | Name, login email, 4 role checkboxes | PM | Save/Cancel | 3 fields | — | Discovered | OBSERVED | No invitation email is sent |
| M09 | Team & Access | F-M09-03 | Backups & restore info | Auto-backup before each modification; restore keeps current as new copy | PM | View | — | — | Discovered | OBSERVED | Modal is informational in preview; no backup list seen |
| M10 | Global | F-M10-01 | Language toggle | AR/EN switch | Any | Toggle | — | — | Discovered | OBSERVED | Partial i18n — content stayed Arabic in EN mode |
| M10 | Global | F-M10-02 | Dark mode | Theme toggle | Any | Toggle | — | — | Discovered | OBSERVED (button) | Visual change only |
| M10 | Global | F-M10-03 | Notifications drawer | Overdue task items | Any | Open, click item | — | Tasks | Discovered | OBSERVED | 5 overdue items in demo |
| M10 | Global | F-M10-04 | Profile card | Avatar+name+role in sidebar | Any | Click | — | — | Partially Discovered | OBSERVED (element) | Click showed no visible menu — behavior UNKNOWN |
| M10 | Global | F-M10-05 | Login / authentication | Login page | Any | — | — | — | Not Accessible | UNKNOWN | Session pre-authenticated; login screen not observed |
| M11 | Auth & API | F-M11-01 | Two-step login (password + OTP) | Email+password returns otp_required, then 6-digit OTP issues a token | admin, manager, finance, engineer | Login, verify OTP | Email, password, OTP | — | Documented | DOCUMENTED (contract §4) | Supersedes F-M10-05; OTP channel TBD (OQ-037) |
| M11 | Auth & API | F-M11-02 | Forgot password | Generic response; no account enumeration | Any | Request reset | Email | — | Documented | DOCUMENTED | — |
| M11 | Auth & API | F-M11-03 | Reset password with OTP | OTP + new password | Any | Reset | Email, OTP, newPassword | F-M11-02 | Documented | DOCUMENTED | — |
| M11 | Auth & API | F-M11-04 | Change password | Requires current password | Authenticated | Change | currentPassword, newPassword | — | Documented | DOCUMENTED | Session invalidation policy TBD |
| M11 | Auth & API | F-M11-05 | Logout | 204 and token invalidation | Authenticated | Logout | — | — | Documented | DOCUMENTED | Closes logout gap (OQ-029) |
| M11 | Auth & API | F-M11-06 | Profile | GET /me with roles and active-task stat | Authenticated | View | — | — | Documented | DOCUMENTED | — |
| M11 | Auth & API | F-M11-07 | Optimistic locking | version on every mutation; 409 on stale | All writers | Save | version | — | Documented | DOCUMENTED (contract §2) | Standard error body |
| M11 | Auth & API | F-M11-08 | Role permission matrix | admin/manager/finance/engineer per operation | admin | Configure | — | Members | Documented | DOCUMENTED (contract §2) | Resolves OQ-002 for documented cells |
| M11 | Auth & API | F-M11-09 | Auth rate limiting | 429 on /auth/* bursts | All | — | — | — | Documented | DOCUMENTED (NFR §16) | Thresholds TBD (OQ-037) |
| M11 | Auth & API | F-M11-10 | Audit history | One history row per mutation | All | — | — | — | Documented | DOCUMENTED (NFR §16) | — |
| M04 | Inspections | F-M04-03 | Round lifecycle | مسودة → للمراجعة → معتمد / مطلوب تصحيح | manager, engineer | Submit, approve, return | reason | Templates | Documented | DOCUMENTED (contract §11) | Closes OQ-013 |
| M04 | Inspections | F-M04-04 | Reinspection | New round, previous retained | manager | Reinspect | — | Inspections | Documented | DOCUMENTED | — |
| M04 | Inspections | F-M04-05 | Item responses | مطابق / غير مطابق / لا ينطبق + corrective action | engineer | Answer items | response, note, action, responsible, target, resolved | — | Documented | DOCUMENTED | — |
| M04 | Inspections | F-M04-06 | Inspection attachments | Upload allowed only in مسودة | engineer | Upload | file | Files | Documented | DOCUMENTED | — |
| M05 | Documents | F-M05-04 | Document approval | Approve revision; prior becomes مستبدل | manager | Approve | — | — | Documented | DOCUMENTED (contract §9) | New enum مستبدل |
| M05 | Documents | F-M05-05 | File upload limits | 15 MB max; block exe/html/js/sh/bat/svg | manager, engineer | Upload | file | — | Documented | DOCUMENTED | Conflicts with UI 20 MB (OQ-038) |
| M05 | Documents | F-M05-06 | File download | GET /files/{id}/download with access control | All authorized | Download | — | Files | Documented | DOCUMENTED | IDOR check required |
| M06 | Financial | F-M06-09 | Expense reversal with reason | Reason mandatory; status معكوس | finance, admin | Reverse | reason | Expenses | Documented | DOCUMENTED (contract §12) | Closes OQ-020 partially |
| M06 | Financial | F-M06-10 | Finance summary endpoint | Ten figures consistent with UI | finance, admin | View | — | Expenses, Claims, Receipts | Documented | DOCUMENTED | Formulas still TBD (OQ-021) |
| M07 | Owner Account | F-M07-07 | Charge credit note | Negative linked entry (creditFor) | finance, admin | Credit | amount | Claims | Documented | DOCUMENTED | Maps to UI تصحيح |
| M07 | Owner Account | F-M07-08 | Receipt reverse/refund | Adjusts allocations and advance | finance, admin | Reverse, refund | reason | Receipts | Documented | DOCUMENTED | Closes OQ-023 partially |
| M03 | Tasks | F-M03-12 | Status transition rules | Pause needs reason; engineer cannot complete; inspection gate; owner confirmation | manager, engineer | Status change | reason | Inspections | Documented | DOCUMENTED (contract §10) | Closes OQ-009/010 |
| M02 | Projects | F-M02-08 | Creation rules | end>=start; PRJ code; tasksGenerated | manager, admin | Create | — | Templates | Documented | DOCUMENTED (contract §8) | — |
| M09 | Team & Access | F-M09-04 | Member uniqueness | Display name unique; no password in responses | admin | Add/update | initialPassword | — | Documented | DOCUMENTED (contract §6) | — |
| M09 | Team & Access | F-M09-05 | Backups API | List/restore; retention 30; admin only | admin | List, restore | version | — | Documented | DOCUMENTED (contract §5) | Closes OQ-027 partially |
