# Test Scenarios — Alquds PM

Organized by module and feature, then category. Categories: **P**=Positive, **N**=Negative, **B**=Boundary, **U**=UI/UX, **F**=Functional, **I**=Integration, **S**=Security, **E**=Error Handling.
Scenario IDs are referenced by test cases. All scenarios are DESIGN ONLY — none executed.

---

## M01 Dashboard

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-DASH-001 | KPI summary | P | Dashboard loads with KPI cards reflecting current project/task data |
| TS-DASH-002 | KPI summary | B | Dashboard with zero projects/tasks (fresh account) shows zeroed/empty KPIs |
| TS-DASH-003 | KPI summary | N | Task counts inconsistent with underlying data (data integrity check) |
| TS-DASH-004 | Needs attention | F | Late and for-review items listed with correct project and due dates |
| TS-DASH-005 | Needs attention | F | "الانتقال إلى المهام" navigates to My tasks |
| TS-DASH-006 | Distribution chart | F | Status counts sum to total tasks (8 = 2+2+1+1+2+0 observed) |
| TS-DASH-007 | Updates feed | F | Feed shows latest events with actor and timestamp |
| TS-DASH-008 | KPI summary | I | Completing a task updates dashboard counters after reload |

## M02 Projects

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-PRJ-001 | Project list | P | List renders all projects with full card data |
| TS-PRJ-002 | Project search | P | Search by project name filters correctly |
| TS-PRJ-003 | Project search | P | Search by engineer name filters correctly |
| TS-PRJ-004 | Project search | N | Non-matching term shows empty state |
| TS-PRJ-005 | Project search | S | Search input is sanitized against XSS/SQLi payloads |
| TS-PRJ-006 | Create project | P | Valid creation of project with all required fields |
| TS-PRJ-007 | Create project | N | Each required field empty → validation message per field |
| TS-PRJ-008 | Create project | N | Delivery date before start date |
| TS-PRJ-009 | Create project | B | Floors = 0, 1, max value; area = 0; contract value = 0/negative/huge |
| TS-PRJ-010 | Create project | B | Max text length of name/scope/description (limit unknown → clarify) |
| TS-PRJ-011 | Create project | F | Selected activity templates generate per-floor activities |
| TS-PRJ-012 | Create project | N | Duplicate project name handling |
| TS-PRJ-013 | Create project | U | Cancel discards data; drawer closes without save |
| TS-PRJ-014 | Create project | S | Only authorized roles can open the create form |
| TS-PRJ-015 | Project overview | F | Overview shows details, completion %, financial strip |
| TS-PRJ-016 | Project overview | I | Completion % reflects task statuses across tabs |
| TS-PRJ-017 | Activity log | F | Log entries ordered with actor + timestamp |
| TS-PRJ-018 | Project report | F | "تقرير المشروع" produces defined output (clarify format) |
| TS-PRJ-019 | Project overview | S | Direct navigation to another project's URL/ID without access (IDOR) |

## M03 Tasks

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-TSK-001 | Tasks table | P | Table renders columns and rows with late badges |
| TS-TSK-002 | Add task | P | Valid task creation with all required fields |
| TS-TSK-003 | Add task | N | Required fields empty → per-field validation |
| TS-TSK-004 | Add task | B | Due date = today (default), past date, far-future date |
| TS-TSK-005 | Add task | N | Start date after due date |
| TS-TSK-006 | Add task | F | Inspection-required flag reflected in task detail |
| TS-TSK-007 | Task search/filter | P | Search by name and by engineer |
| TS-TSK-008 | Task filter | P | Each of 7 status filters returns only matching tasks |
| TS-TSK-009 | Export | F | Export Excel/CSV downloads with current filter applied (clarify) |
| TS-TSK-010 | Status update | P | Select status → save enabled → status persists across views |
| TS-TSK-011 | Status update | U | Save disabled while no status selected |
| TS-TSK-012 | Status update | N | Completing an inspection-required task without approved inspection |
| TS-TSK-013 | Status update | B | Invalid status transitions (unknown → clarify rules) |
| TS-TSK-014 | Reassign | P | Reassign engineer + change due date persist |
| TS-TSK-015 | Reassign | N | Clearing required assignment fields → validation |
| TS-TSK-016 | Reassign | I | Reassigned engineer sees task in his My tasks view |
| TS-TSK-017 | Comments | U | Submit disabled with empty comment |
| TS-TSK-018 | Comments | P | Comment posts with author/timestamp |
| TS-TSK-019 | Comments | S | Comment field sanitizes script tags (XSS) |
| TS-TSK-020 | Attachments | F | Upload image/attachment; type and size validation |
| TS-TSK-021 | Attachments | S | Upload of .exe/double-extension file rejected |
| TS-TSK-022 | Task drawer | F | Task drawer opens from project tab, My tasks, dashboard item, notification |
| TS-TSK-023 | My tasks | P | Cross-project list shows all assigned/visible tasks |
| TS-TSK-024 | Task data | S | Open task of another project without permission (IDOR) |

## M04 Inspections

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-INS-001 | Registry | P | Completed inspections listed with round/status |
| TS-INS-002 | Registry | U | Empty state with create CTA |
| TS-INS-003 | Start inspection | P | Valid start with project+task+template+location+date |
| TS-INS-004 | Start inspection | N | Required fields missing → validation |
| TS-INS-005 | Start inspection | I | Task dropdown lists only tasks of selected project |
| TS-INS-006 | Start inspection | I | Launching from task drawer pre-selects task/project |
| TS-INS-007 | Start inspection | F | Round numbering increments per task (clarify) |
| TS-INS-008 | Inspection form | F | Checklist items match selected template (e.g., ص2 → 8 items) |
| TS-INS-009 | Inspection form | S | Template edits apply to new rounds only (isolation check) |
| TS-INS-010 | Registry | S | Engineer sees only inspections he is entitled to view |

## M05 Documents & Drawings

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-DOC-001 | Registry | P | Documents listed with classification/version/status/availability |
| TS-DOC-002 | Registry | P | Search by name or engineer filters results |
| TS-DOC-003 | Upload | P | Valid upload ≤20MB with all required fields |
| TS-DOC-004 | Upload | N | Required fields missing → validation |
| TS-DOC-005 | Upload | N | File >20MB rejected with message |
| TS-DOC-006 | Upload | B | File exactly 20MB accepted (boundary) |
| TS-DOC-007 | Upload | S | Unsupported/dangerous file types rejected |
| TS-DOC-008 | Upload | I | Linked task shows document under "المستندات المرتبطة" |
| TS-DOC-009 | Upload | F | New upload of same document becomes new version; prior versions retained |
| TS-DOC-010 | Availability | S | "خاص بالمهمة" documents hidden from non-assigned users |
| TS-DOC-011 | Availability | S | Owner-shareable documents exposure defined (owner portal unknown) |

## M06 Financial

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-FIN-001 | Overview cards | P | Cards match underlying expense/claim data |
| TS-FIN-002 | Overview cards | F | For-review expenses excluded from approved cost |
| TS-FIN-003 | Record expense | P | Valid expense with all required fields |
| TS-FIN-004 | Record expense | N | Required fields empty → validation |
| TS-FIN-005 | Record expense | B | Amount 0 / negative / extremely large; paid > total |
| TS-FIN-006 | Record expense | F | Paid part and payment method/reference persisted |
| TS-FIN-007 | Record expense | I | Owner-chargeable expense + approved → separate claim required |
| TS-FIN-008 | Approve expense | P | للمراجعة → معتمد; cost cards recalculate |
| TS-FIN-009 | Approve expense | S | Approve action permission-gated by Finance role |
| TS-FIN-010 | Pay expense | P | سداد records payment; paid/unpaid updated |
| TS-FIN-011 | Pay expense | N | Payment exceeding remaining unpaid |
| TS-FIN-012 | Reverse expense | P | عكس excludes expense from approved cost |
| TS-FIN-013 | Reverse expense | N | Reversal of fully-paid expense behavior |
| TS-FIN-014 | Expense actions | E | Double-click / duplicate submission of financial actions |
| TS-FIN-015 | Export | F | Expense export Excel/CSV contents match filter |
| TS-FIN-016 | Financial data | S | Non-finance user cannot mutate expense records (API + UI) |

## M07 Owner Account

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-OWN-001 | Statement figures | P | Five contract figures consistent with claims/collections tables |
| TS-OWN-002 | Statement figures | B | Zero claims / zero collections / fully collected state |
| TS-OWN-003 | Issue claim | P | Valid claim (contract/additional) appears with status |
| TS-OWN-004 | Issue claim | N | Required fields empty / negative amount |
| TS-OWN-005 | Issue claim | I | Additional claim increases "مطالبات إضافية" and decreases "المتبقي من العقد" |
| TS-OWN-006 | Register payment | P | Valid payment allocated to a claim |
| TS-OWN-007 | Register payment | B | Payment exceeds claim balance → excess becomes unallocated advance |
| TS-OWN-008 | Register payment | N | Detailed allocation sums exceed payment amount |
| TS-OWN-009 | Register payment | N | Missing required fields (amount/date/method/reference) |
| TS-OWN-010 | Correct claim | F | تصحيح updates claim; history retained (clarify) |
| TS-OWN-011 | Refund/reverse | F | رد مبلغ / عكس الإيصال restore allocations (clarify) |
| TS-OWN-012 | Statement | F | طباعة / حفظ PDF produces statement |
| TS-OWN-013 | Owner account | S | Access restricted to finance-authorized roles |
| TS-OWN-014 | Owner account | E | Concurrent payment registration (double-submission) |

## M08 Templates & Procedures

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-TPL-001 | Library | P | 7 activity + 31 inspection templates render with counts/version |
| TS-TPL-002 | Library | F | Source PDF links open correct files |
| TS-TPL-003 | Edit template | P | Rename + item edit saved |
| TS-TPL-004 | Edit template | N | Empty name or items rejected |
| TS-TPL-005 | Edit template | B | Very large item list / very long item text |
| TS-TPL-006 | Edit template | I | New inspections use new items; old rounds unchanged |
| TS-TPL-007 | Library | S | Template editing restricted to authorized roles |

## M09 Team & Access

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-TM-001 | Member list | P | Members listed with email and permission badges |
| TS-TM-002 | Add member | P | Valid member added; appears in engineer dropdowns |
| TS-TM-003 | Add member | N | Empty name/email; invalid email format |
| TS-TM-004 | Add member | N | Duplicate login email |
| TS-TM-005 | Add member | B | Zero roles selected / all roles selected |
| TS-TM-006 | Permissions | S | Engineer without Finance cannot access owner account |
| TS-TM-007 | Permissions | S | Task-assigned engineer sees assigned task + dedicated documents only |
| TS-TM-008 | Backups | F | Modification triggers pre-change snapshot (clarify verification method) |
| TS-TM-009 | Members | U | Member row click behavior (edit/details) defined |

## M10 Global UI

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-UI-001 | Language | P | Toggle switches shell labels AR↔EN |
| TS-UI-002 | Language | U | Module content fully translated in EN mode (currently failing on observed page) |
| TS-UI-003 | Dark mode | P | Theme toggle applies globally and persists (clarify persistence) |
| TS-UI-004 | Notifications | P | Drawer lists overdue items with due dates |
| TS-UI-005 | Notifications | F | Clicking a notification opens the related task |
| TS-UI-006 | Profile | U | Profile card click behavior defined (no menu observed) |
| TS-UI-007 | Session | S | Unauthenticated access to any module redirects to login |
| TS-UI-008 | Session | S | Session expiry handling and re-authentication |
| TS-UI-009 | Global | E | Server/network error states show friendly messages without data loss |
| TS-UI-010 | Global | U | Responsive layout on tablet/mobile widths |

---

## M11 — Auth & API (from API Contract v1.0, added 17 Nov 2026)

| Scenario ID | Feature | Cat | Scenario |
|---|---|---|---|
| TS-AUTH-001 | OTP login | P | Valid email+password returns otp_required with 600s expiry and no token |
| TS-AUTH-002 | OTP login | S | Wrong password and unknown email produce identical generic errors (no enumeration) |
| TS-AUTH-003 | OTP login | P | Valid OTP returns access token, 24h expiry and role set |
| TS-AUTH-004 | OTP login | N | Wrong / reused / expired OTP rejected |
| TS-AUTH-005 | OTP login | S | OTP never appears in responses, headers or logs in production |
| TS-AUTH-006 | Rate limiting | S | /auth/login and OTP verification throttled with 429 |
| TS-AUTH-007 | Password recovery | S | Forgot-password always returns the same generic message |
| TS-AUTH-008 | Password recovery | P | Reset with OTP works; old password rejected afterwards |
| TS-AUTH-009 | Password change | N | Change-password requires the current password |
| TS-AUTH-010 | Session | S | Logout returns 204 and the token stops working |
| TS-API-001 | Optimistic locking | I | Stale version returns 409 VERSION_CONFLICT with no partial write |
| TS-API-002 | Optimistic locking | P | Successful mutation increments version exactly once |
| TS-API-003 | Permission matrix | S | Role matrix blocks forbidden operations with 403 |
| TS-API-004 | Data scoping | S | Engineer sees only own scope and never the owner ledger |
| TS-API-005 | Audit history | F | Every mutation appends exactly one history row |

### Contract-driven additions to existing modules

| Scenario ID | Module | Feature | Cat | Scenario |
|---|---|---|---|---|
| TS-INS-011 | Inspections | Round lifecycle | P | Create returns draft, round 1, items cloned from template |
| TS-INS-012 | Inspections | Round lifecycle | P | Submit validates all items and moves to للمراجعة |
| TS-INS-013 | Inspections | Approval | P | Manager approve sets معتمد with approval metadata |
| TS-INS-014 | Inspections | Return | N | Return requires a reason and sets مطلوب تصحيح |
| TS-INS-015 | Inspections | Reinspection | F | Reinspect creates round 2, keeps round 1, draft-only edits |
| TS-DOC-012 | Documents | Approval | F | Approving a revision supersedes the prior approved one (مستبدل) |
| TS-DOC-013 | Documents | File upload | B | 15 MB contract limit boundary |
| TS-DOC-014 | Documents | File upload | S | Dangerous extensions blocked server-side |
| TS-DOC-015 | Documents | Download | S | Download returns correct content and enforces access |
| TS-FIN-017 | Financial | Reversal | N | Expense reversal requires a reason |
| TS-FIN-018 | Financial | Summary | I | finance-summary matches cards and owner ledger |
| TS-FIN-019 | Owner Account | Credit note | F | Charge credit creates a linked negative entry |
| TS-FIN-020 | Owner Account | Receipts | F | Receipt reverse/refund adjust allocations |
| TS-TSK-025 | Tasks | Status rules | N | Pause requires a reason |
| TS-TSK-026 | Tasks | Status rules | S | Engineer cannot jump to مكتملة |
| TS-TSK-027 | Tasks | Inspection gating | I | Completion blocked until latest inspection approved |
| TS-PRJ-020 | Projects | Creation rules | N | end>=start validation, PRJ code and tasksGenerated |
| TS-TM-010 | Team & Access | Add member | N | Duplicate display name rejected; no password in responses |
| TS-BKP-001 | Backups | Backups API | S | Backups list is admin-only |
| TS-BKP-002 | Backups | Backups API | F | Restore returns new version; retention max 30 |
