# Open Questions & Requirement Gaps — Alquds PM

Status values: OPEN / ANSWERED. Every item blocks or de-risks specific test scenarios.
Key: ⚠ = blocks test design precision; ❗ = potential business-critical gap.

---

| ID | Module | Feature | Missing Requirement / Ambiguity | Why It Matters | Related Scenarios | Question for Product Owner / Developer | Status |
|---|---|---|---|---|---|---|---|
| OQ-001 | Authentication | Login | ⚠ Login screen, credentials policy, password reset, session policy not observed | Entry point of all security tests | TS-UI-007/008 | What is the login flow (URL, SSO?), password rules, lockout and session timeout? | ANSWERED (contract v1.0) |
| OQ-002 | Global | Roles | ❗ Full permission matrix per role (Engineer/PM/Finance/SysAdmin) not defined anywhere in UI | RBAC test design impossible without it | TS-TM-006/007, TS-FIN-010, TS-OWN-013, TS-INS-010 | Provide the role→module/action matrix; which roles can create/edit/delete each entity? | ANSWERED (contract v1.0) |
| OQ-003 | Projects | Create | Can two projects share the same name? Same owner? | Duplicate data integrity | TS-PRJ-012 | Is project name unique per company? | OPEN |
| OQ-004 | Projects | Create | Text field max lengths, numeric ranges (floors, area, contract value) | Boundary tests need limits | TS-PRJ-008 | What are max lengths and numeric limits? Are negative contract values blocked? | OPEN |
| OQ-005 | Projects | Create | Project status transition rules (who can change; can مخطط jump to مكتمل? effect of مؤرشف) | Workflow integrity | TS-PRJ-011 (new), status scenarios | Define allowed status transitions and their side effects (e.g., archiving hides project?). | OPEN |
| OQ-006 | Projects | Project edit | No Edit/Delete affordance observed for projects | CRUD completeness | — | Is project editing/deletion supported? Where? | OPEN |
| OQ-007 | Projects | Report | "تقرير المشروع" output undefined (format, contents, sharing) | Report acceptance | TS-PRJ-018 | What does the report contain and in what format? | OPEN |
| OQ-008 | Tasks | Add task | Priority optional? default? Is priority used in sorting/notifications? | Validation and behavior | TS-TSK-004 | Define priority semantics and default. | OPEN |
| OQ-009 | Tasks | Status | ❗ Allowed status transition matrix unknown (e.g., can مكتملة reopen? can ملغاة → قيد التنفيذ?) | Core workflow rule | TS-TSK-013 | Provide transition rules and who may apply them. | ANSWERED (contract v1.0) |
| OQ-010 | Tasks | Inspection gating | ❗ Exact enforcement when closing an inspection-required task (block vs warn; who approves) | Compliance-critical rule | TS-TSK-010 | What happens on "مكتملة" without an approved inspection round? | ANSWERED (contract v1.0) |
| OQ-011 | Tasks | Comments/attachments | Attachment types/size for tasks; comment editing/deletion rules | File-security scope | TS-TSK-016/020 | What file types/sizes for task attachments? Can comments be edited/deleted? | OPEN |
| OQ-012 | Tasks | Reassign | When reassigned, does prior engineer retain access/history? | Access control | TS-TSK-016 | Does the old assignee lose access after reassignment? | OPEN |
| OQ-013 | Inspections | Rounds | Round numbering, statuses, approval flow, corrective actions loop | Workflow definition | TS-INS-007/008 | Define round lifecycle: draft→submitted→approved? corrective items? | ANSWERED (contract v1.0) |
| OQ-014 | Inspections | Templates | Behavior of templates flagged "مستورد — للمراجعة قبل الاستخدام" (usable? blocked?) | Gating rule | TS-INS-008 | Can unreviewed templates be used in live inspections? | OPEN |
| OQ-015 | Documents | Registry | List columns and detail view unknown (no data) | UI verification | TS-DOC-001 | Provide registry columns/detail layout spec. | OPEN |
| OQ-016 | Documents | Upload | Is file mandatory for upload? Are files stored with encryption/AV scan? | Security | TS-DOC-003/007 | Confirm file-required rule and server-side upload security. | OPEN |
| OQ-017 | Documents | Owner sharing | Owner-facing portal/view unknown; sharing mechanics | Third-party access | TS-DOC-011 | How do owner-shareable documents reach the owner? | OPEN |
| OQ-018 | Financial | Expense | ❗ Expense initial status after creation (للمراجعة directly? draft?) | Approval chain design | TS-FIN-003 | What status does a new expense get, and who can approve? | ANSWERED (contract v1.0) |
| OQ-019 | Financial | Expense | Negative amounts / paid>total / partial payment rules | Data integrity | TS-FIN-005/011 | Are negative amounts allowed? Can سداد be partial? Limits? | OPEN |
| OQ-020 | Financial | Reversal | ❗ عكس semantics for fully-paid expense; linked owner claims/allocations cascade | Financial integrity | TS-FIN-012/013 | Define reversal rules and cascades. | ANSWERED (contract v1.0) |
| OQ-021 | Owner Account | Figures | ❗ Formula of "مبالغ متأخرة" (overdue) and "الرصيد المستحق من المالك" | Financial correctness | TS-OWN-001/002 | Provide the calculation definitions for each figure. | OPEN |
| OQ-022 | Owner Account | Claims | تصحيح flow: edit in place, new version, or reversal+reissue? Audit trail? | Auditability | TS-OWN-010 | Define claim correction semantics. | OPEN |
| OQ-023 | Owner Account | Receipts | عكس الإيصال / رد مبلغ effects on allocations and downstream expenses | Cascade correctness | TS-OWN-011 | Define refund/reversal cascades. | ANSWERED (contract v1.0) |
| OQ-024 | Owner Account | Allocation | Detailed allocation validation (sum ≤ payment) and cross-project allocation | Financial control | TS-OWN-008 | Confirm allocation constraints. | OPEN |
| OQ-025 | Templates | Import | Template review/approval workflow for imported forms | Gating | TS-TPL-003 | How is "للمراجعة" cleared? Who approves? | OPEN |
| OQ-026 | Team | Members | Duplicate email, role change flow, member deactivation/deletion | Account lifecycle | TS-TM-004/005 | Define member lifecycle operations. | OPEN |
| OQ-027 | Team | Backups | Restore UI absent in preview; retention policy; who can restore | Recoverability | TS-TM-008 | Is a restore UI planned? Retention/permissions? | ANSWERED (contract v1.0) |
| OQ-028 | Global | Notifications | Read/unread, other event types (approvals, comments), email/push delivery? | Notification spec | TS-UI-004/005 | Define notification triggers and channels. | OPEN |
| OQ-029 | Global | Profile | Profile card click shows nothing — expected menu? logout location? | Navigation completeness | TS-UI-006 | Provide expected profile menu (profile, logout). ❗ Logout not discoverable anywhere. | ANSWERED (contract v1.0) |
| OQ-030 | Global | i18n | English mode shows Arabic content in modules (observed) | i18n defect | TS-UI-002 | Is full EN translation in scope for this release? | OPEN |
| OQ-031 | Global | Export | Export format details (Excel vs CSV button label "تصدير Excel CSV"), columns, filter application | Export verification | TS-TSK-007/009, TS-FIN-015 | Define export outputs. | OPEN |
| OQ-032 | Global | Pagination | No pagination controls observed on any table — unlimited lists? | Performance/scale | — | Is pagination/virtualization planned for large datasets? | OPEN |
| OQ-033 | Global | Search | Exact matching rules (partial, case, Arabic normalization/hamza/ta-marbuta) | Search quality | TS-PRJ-002/003, TS-TSK-007 | Confirm matching rules for Arabic text. | OPEN |
| OQ-034 | Global | Currency | EGP only — multi-currency planned? | Data model | TS-PRJ-009 | Confirm single-currency constraint is permanent. | OPEN |
| OQ-035 | Global | API | No API documentation available for API-level testing | API test design | All API/security cases | Provide API docs or sandbox access. | ANSWERED (contract v1.0) |
| OQ-036 | Global | Data | Demo banner says first 3 projects + engineers are illustrative — is production data different/singleton tenant? | Test data strategy | All | Clarify environment data strategy and tenancy. | OPEN |


## New questions raised by API Contract v1.0 (17 Nov 2026)

| ID | Module | Feature | Missing Requirement / Ambiguity | Why It Matters | Related Scenarios | Question for Product Owner / Developer | Status |
|---|---|---|---|---|---|---|---|
| OQ-037 | Auth | OTP | OTP delivery channel (email vs SMS), resend policy, attempt limits and rate-limit thresholds are not specified | Blocks auth test design precision | TS-AUTH-004/006 | Which channel delivers OTP, how many resends, how many failed attempts before lockout, and what are the rate limits? | OPEN |
| OQ-038 | Documents | Upload limit | CONFLICT: UI states 20 MB, contract suggests 15 MB max | Boundary tests and user expectations | TS-DOC-013 | Which limit is authoritative for production? | OPEN |
| OQ-039 | Documents | Status enum | CONFLICT: UI observed مسودة/مقدم, contract defines مسودة/معتمد/مستبدل | Data migration and approval flow | TS-DOC-012 | Which enum ships, and how are existing documents migrated? | OPEN |
| OQ-040 | Documents | Visibility enum | CONFLICT: UI offers داخلي/خاص بالمهمة/قابل للمشاركة مع المالك, contract uses "عام" | Owner sharing rules | TS-DOC-011 | Confirm final visibility values and owner-facing rules. | OPEN |
| OQ-041 | Auth | rememberMe | rememberMe is sent but its effect on token lifetime is undefined | Session security | TS-AUTH-003 | Does rememberMe extend expiresInSec beyond 86400? What is the max? | OPEN |
| OQ-042 | API | Environments | Base URL is a placeholder (api.example.com/v1); versioning and environment strategy undefined | Test environment targeting | All API cases | Provide real base URLs per environment and the versioning policy. | OPEN |
