# Detailed Test Cases — Alquds PM

Total: **128** test cases. All statuses: **NOT RUN**. Evidence: OBSERVED / INFERRED / UNKNOWN.


## Auth & API

### TC-AUTH-001 — Verify valid email+password returns otp_required with 600s expiry

| Field | Value |
|---|---|
| User Story | US-AUTH-001 |
| Acceptance Criteria | AC-AUTH-001-01 |
| Module / Feature | Auth & API / OTP login |
| Test Scenario | TS-AUTH-001 |
| Preconditions | API reachable; existing user preview@example.test |
| Test Data | email=preview@example.test, password=Admin@1234, rememberMe=true |
| Test Steps | 1. POST /auth/login with valid credentials 2. Inspect response body and headers |
| Expected Result | 200 with {step:"otp_required", email, otpExpiresInSec:600}; no access token issued at this step |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Contract §4; OTP delivery channel (email/SMS) not specified |

### TC-AUTH-002 — Verify wrong password is rejected without revealing account existence

| Field | Value |
|---|---|
| User Story | US-AUTH-001 |
| Acceptance Criteria | AC-AUTH-001-02 |
| Module / Feature | Auth & API / OTP login |
| Test Scenario | TS-AUTH-002 |
| Preconditions | API reachable |
| Test Data | existing email + wrong password; non-existing email + any password |
| Test Steps | 1. POST /auth/login with wrong password for existing user 2. POST /auth/login with unknown email 3. Compare status codes and messages |
| Expected Result | Both attempts rejected with identical generic error (401/422) and no hint whether the account exists |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Account enumeration check |

### TC-AUTH-003 — Verify valid OTP returns access token with 24h expiry and user roles

| Field | Value |
|---|---|
| User Story | US-AUTH-001 |
| Acceptance Criteria | AC-AUTH-001-03 |
| Module / Feature | Auth & API / OTP login |
| Test Scenario | TS-AUTH-003 |
| Preconditions | OTP issued in previous step and still valid |
| Test Data | otp=566544 (valid), rememberMe=true |
| Test Steps | 1. POST /auth/login/verify-otp with valid OTP 2. Inspect token, expiry and user object |
| Expected Result | 200 with accessToken, expiresInSec=86400, user {name,email,roles:[admin,manager,finance]}; token accepted on protected routes |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Verify JWT signature/claims if token format is JWT |

### TC-AUTH-004 — Verify wrong, reused and expired OTP are rejected

| Field | Value |
|---|---|
| User Story | US-AUTH-001 |
| Acceptance Criteria | AC-AUTH-001-04 |
| Module / Feature | Auth & API / OTP login |
| Test Scenario | TS-AUTH-004 |
| Preconditions | OTP issued; expiry 600s |
| Test Data | wrong OTP 000000; already-used OTP; OTP used after 601s |
| Test Steps | 1. Submit wrong OTP 2. Submit a consumed OTP 3. Wait past expiry and submit the original OTP |
| Expected Result | All rejected with clear error; no token issued; attempt counters increase |
| Priority | P0 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Reuse protection must be server-side |

### TC-AUTH-005 — Verify OTP is never returned in API responses in production

| Field | Value |
|---|---|
| User Story | US-AUTH-001 |
| Acceptance Criteria | AC-AUTH-001-05 |
| Module / Feature | Auth & API / OTP login |
| Test Scenario | TS-AUTH-005 |
| Preconditions | Production-like configuration |
| Test Data | — |
| Test Steps | 1. Trigger login and forgot-password 2. Inspect all response bodies, headers and logs |
| Expected Result | No OTP value in any response/header/log; OTP delivered only via email/SMS channel |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | NFR §16 explicitly forbids returning OTP in production |

### TC-AUTH-006 — Verify rate limiting on /auth/login and OTP verification

| Field | Value |
|---|---|
| User Story | US-AUTH-001 |
| Acceptance Criteria | AC-AUTH-001-06 |
| Module / Feature | Auth & API / Rate limiting |
| Test Scenario | TS-AUTH-006 |
| Preconditions | API reachable |
| Test Data | 30 rapid login attempts; 20 rapid OTP guesses |
| Test Steps | 1. Send bursts above the documented limit 2. Observe status codes and Retry-After |
| Expected Result | 429 after threshold; no lockout bypass; legitimate retry succeeds after cooldown |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Exact thresholds not specified in contract — clarify (OQ-037) |

### TC-AUTH-007 — Verify forgot-password always returns the same generic message

| Field | Value |
|---|---|
| User Story | US-AUTH-002 |
| Acceptance Criteria | AC-AUTH-002-01 |
| Module / Feature | Auth & API / Password recovery |
| Test Scenario | TS-AUTH-007 |
| Preconditions | API reachable |
| Test Data | existing email and non-existing email |
| Test Steps | 1. POST /auth/forgot-password for existing user 2. Repeat for unknown email 3. Compare bodies, timing and status codes |
| Expected Result | Identical 200 response and message for both; no account enumeration via body or timing |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | — |

### TC-AUTH-008 — Verify reset-password with OTP allows login with the new password only

| Field | Value |
|---|---|
| User Story | US-AUTH-002 |
| Acceptance Criteria | AC-AUTH-002-02 |
| Module / Feature | Auth & API / Password recovery |
| Test Scenario | TS-AUTH-008 |
| Preconditions | Reset OTP issued for the account |
| Test Data | otp=123456, newPassword=NewPass@123 |
| Test Steps | 1. POST /auth/reset-password 2. Login with the old password 3. Login with the new password |
| Expected Result | Reset returns {ok:true}; old password rejected; new password proceeds to OTP step |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | — |

### TC-AUTH-009 — Verify change-password requires the current password

| Field | Value |
|---|---|
| User Story | US-AUTH-002 |
| Acceptance Criteria | AC-AUTH-002-03 |
| Module / Feature | Auth & API / Password change |
| Test Scenario | TS-AUTH-009 |
| Preconditions | Authenticated session |
| Test Data | correct currentPassword vs wrong currentPassword |
| Test Steps | 1. POST /auth/change-password with wrong current password 2. Repeat with correct current password |
| Expected Result | Wrong current password rejected (401/422); correct one changes the password and invalidates old sessions per policy |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Session invalidation policy not stated |

### TC-AUTH-010 — Verify logout returns 204 and invalidates the access token

| Field | Value |
|---|---|
| User Story | US-AUTH-003 |
| Acceptance Criteria | AC-AUTH-003-01 |
| Module / Feature | Auth & API / Session |
| Test Scenario | TS-AUTH-010 |
| Preconditions | Authenticated session with valid token |
| Test Data | — |
| Test Steps | 1. POST /auth/logout 2. Reuse the same token on GET /me and a business route |
| Expected Result | Logout 204; token rejected afterwards with 401; no data change |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Contract §4 defines POST /auth/logout |


## API Contract

### TC-API-001 — Verify stale version on mutation returns 409 VERSION_CONFLICT

| Field | Value |
|---|---|
| User Story | US-API-001 |
| Acceptance Criteria | AC-API-001-01 |
| Module / Feature | API Contract / Optimistic locking |
| Test Scenario | TS-API-001 |
| Preconditions | Two sessions loaded with the same workspace version |
| Test Data | session A version=42; session B mutates to 43; A retries with version=42 |
| Test Steps | 1. Load workspace in two sessions 2. Mutate from session B 3. Submit a mutation from session A with the stale version |
| Expected Result | 409 with error.code=VERSION_CONFLICT, message "Data was updated. Reload and try again." (Arabic equivalent in UI); no partial write |
| Priority | P0 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Contract §2; frontend saveAction already shows Arabic equivalent |

### TC-API-002 — Verify successful mutation increments the workspace version exactly once

| Field | Value |
|---|---|
| User Story | US-API-001 |
| Acceptance Criteria | AC-API-001-02 |
| Module / Feature | API Contract / Optimistic locking |
| Test Scenario | TS-API-002 |
| Preconditions | Workspace version known |
| Test Data | version=12 |
| Test Steps | 1. Submit one valid mutation with version=12 2. Read returned version 3. Read version again via GET /workspace |
| Expected Result | Mutation succeeds; version becomes 13; subsequent reads return 13; retries with 13 succeed |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | — |

### TC-API-003 — Verify role matrix blocks forbidden operations with 403

| Field | Value |
|---|---|
| User Story | US-API-002 |
| Acceptance Criteria | AC-API-002-01 |
| Module / Feature | API Contract / Permission matrix |
| Test Scenario | TS-API-003 |
| Preconditions | Sessions for admin, manager, finance, engineer |
| Test Data | finance→POST /projects; engineer→POST /expenses/{id}/approve; manager→POST /expenses/{id}/approve; admin→POST /projects |
| Test Steps | 1. Perform each forbidden call 2. Perform each allowed call 3. Record status codes |
| Expected Result | Forbidden calls 403 with standard error body; allowed calls succeed; matrix matches contract §2 (project/task/doc/template: admin+manager; approve expense: admin+finance; members/backups: admin only) |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Matches contract §2 matrix |

### TC-API-004 — Verify engineer sees only own tasks/documents and never the owner ledger

| Field | Value |
|---|---|
| User Story | US-API-002 |
| Acceptance Criteria | AC-API-002-02 |
| Module / Feature | API Contract / Data scoping |
| Test Scenario | TS-API-004 |
| Preconditions | Engineer assigned to one project only |
| Test Data | engineer@example.test |
| Test Steps | 1. GET /tasks, /documents as engineer 2. GET /projects/{id}/finance-summary and finance routes 3. Attempt direct IDs of other projects |
| Expected Result | Only own task/document scope returned; finance routes 403; no owner ledger data leaks |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Contract §6 rule: engineers have no owner financial ledger |

### TC-API-005 — Verify every mutation appends exactly one history row

| Field | Value |
|---|---|
| User Story | US-API-003 |
| Acceptance Criteria | AC-API-003-01 |
| Module / Feature | API Contract / Audit history |
| Test Scenario | TS-API-005 |
| Preconditions | History count known |
| Test Data | one project update, one task status change, one expense payment |
| Test Steps | 1. Perform three mutations 2. Read GET /workspace history and project history |
| Expected Result | Each mutation adds one history row with text, user, ISO-8601 UTC date; no duplicates; failed mutations add none |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | NFR §16 audit requirement |


## Inspections

### TC-INS-008 — Verify creating an inspection returns draft status, round 1 and cloned items

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-06 |
| Module / Feature | Inspections / Round lifecycle |
| Test Scenario | TS-INS-011 |
| Preconditions | Template with known item count exists |
| Test Data | project=p1, task=t1, template=tpl-5 (8 items), date=2026-11-08 |
| Test Steps | 1. POST /inspections 2. Inspect status, round and items[] |
| Expected Result | 201 with status=مسودة, round=1, items cloned from template (8 items with empty responses) |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Per contract §11 |

### TC-INS-009 — Verify submitting a fully answered inspection moves it to للمراجعة

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-07 |
| Module / Feature | Inspections / Round lifecycle |
| Test Scenario | TS-INS-012 |
| Preconditions | Draft inspection with all items answered |
| Test Data | responses مطابق/غير مطابق/لا ينطبق |
| Test Steps | 1. PUT /inspections/{id} saving all item responses 2. POST /inspections/{id}/submit |
| Expected Result | Status becomes للمراجعة; submission blocked (422) when any item is unanswered |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | — |

### TC-INS-010 — Verify manager approval sets معتمد with approval metadata

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-08 |
| Module / Feature | Inspections / Approval |
| Test Scenario | TS-INS-013 |
| Preconditions | Inspection in للمراجعة |
| Test Data | manager session |
| Test Steps | 1. POST /inspections/{id}/approve as manager 2. Read inspection and linked task |
| Expected Result | Status معتمد; approval {name,email,date} recorded; task inspection gate satisfied |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | — |

### TC-INS-011 — Verify returning an inspection requires a reason and sets مطلوب تصحيح

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-09 |
| Module / Feature | Inspections / Return for correction |
| Test Scenario | TS-INS-014 |
| Preconditions | Inspection in للمراجعة |
| Test Data | empty reason vs reason="بنود ناقصة" |
| Test Steps | 1. POST /inspections/{id}/return without reason 2. Repeat with a reason |
| Expected Result | 422 without reason; with reason status becomes مطلوب تصحيح and reason stored |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | — |

### TC-INS-012 — Verify reinspect creates round 2, keeps round 1, and enforces draft-only edits

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-10 |
| Module / Feature | Inspections / Reinspection |
| Test Scenario | TS-INS-015 |
| Preconditions | Inspection returned as مطلوب تصحيح |
| Test Data | — |
| Test Steps | 1. POST /inspections/{id}/reinspect 2. Edit the new round 3. Attempt PUT on the old round 4. Attempt attachment upload on a non-draft round |
| Expected Result | New round=2 with previous link retained; round 1 unchanged; PUT/attachments rejected unless status=مسودة |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Per contract §11 lifecycle |

### TC-INS-001 — Verify inspections registry empty state

| Field | Value |
|---|---|
| User Story | US-INS-001 |
| Acceptance Criteria | AC-INS-001-02 |
| Module / Feature | Inspections / Registry |
| Test Scenario | TS-INS-002 |
| Preconditions | No inspections exist |
| Test Data | — |
| Test Steps | 1. Open Inspections module |
| Expected Result | Table headers shown; empty state "ابدأ أول فحص للمشروع" with إنشاء فحص CTA |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-INS-002 — Verify valid inspection start opens the checklist form

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-01 |
| Module / Feature | Inspections / Start inspection |
| Test Scenario | TS-INS-003 |
| Preconditions | Inspections page open; templates imported |
| Test Data | Project=PRJ-2026-001, Task=استلام حديد تسليح الأعمدة, Template=ص2 (8 بند), Location=الدور الأول, Date=today |
| Test Steps | 1. Click إنشاء فحص 2. Fill all required fields 3. Click فتح النموذج |
| Expected Result | Checklist opens with 8 items from template ص2; round created under the task |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-INS-003 — Verify validation when required inspection fields missing

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-02 |
| Module / Feature | Inspections / Start inspection |
| Test Scenario | TS-INS-004 |
| Preconditions | Start-inspection drawer open |
| Test Data | Leave task/template/location/date empty |
| Test Steps | 1. Click فتح النموذج with empty required fields |
| Expected Result | Blocked with validation messages |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-INS-004 — Verify task dropdown lists only tasks of selected project

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-05 |
| Module / Feature | Inspections / Start inspection |
| Test Scenario | TS-INS-005 |
| Preconditions | Start-inspection drawer open |
| Test Data | Project=PRJ-2026-002 |
| Test Steps | 1. Select project 2 2. Open task dropdown |
| Expected Result | Only tasks of project 2 listed (integration dependency) |
| Priority | P1 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-INS-005 — Verify launching inspection from task drawer pre-contextualizes the task

| Field | Value |
|---|---|
| User Story | US-INS-002 |
| Acceptance Criteria | AC-INS-002-03 |
| Module / Feature | Inspections / Start inspection |
| Test Scenario | TS-INS-006 |
| Preconditions | Task drawer open for inspection-required task |
| Test Data | Task استلام حديد تسليح الأعمدة |
| Test Steps | 1. Click فتح نموذج فحص 2. Inspect dialog defaults |
| Expected Result | Dialog opens with the task's project preselected (pre-contextualization to verify) |
| Priority | P1 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-INS-006 — Verify template edits do not alter previously created inspection rounds

| Field | Value |
|---|---|
| User Story | US-TPL-002 |
| Acceptance Criteria | AC-TPL-002-01 |
| Module / Feature | Inspections / Template isolation |
| Test Scenario | TS-INS-009 |
| Preconditions | Round R created from template ص2; then edit ص2 items |
| Test Data | Add/remove one item |
| Test Steps | 1. Edit template 2. Open round R |
| Expected Result | R retains original 8 items; only new rounds use edited list |
| Priority | P1 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (rule text) |
| Notes | — |

### TC-INS-007 — Design: verify engineer sees only entitled inspections

| Field | Value |
|---|---|
| User Story | US-SEC-001 |
| Acceptance Criteria | AC-SEC-001-01 |
| Module / Feature | Inspections / Access control |
| Test Scenario | TS-INS-010 |
| Preconditions | Sessions with different roles |
| Test Data | — |
| Test Steps | 1. As engineer without assignment, open Inspections registry |
| Expected Result | Only entitled rows visible |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only |


## Documents

### TC-DOC-009 — Verify approving a document supersedes the prior approved revision

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-06 |
| Module / Feature | Documents / Approval |
| Test Scenario | TS-DOC-012 |
| Preconditions | Two documents with the same number, revisions R1 and R2 |
| Test Data | number=A-101, revision=R1 then R2 |
| Test Steps | 1. Approve R1 2. Create R2 and approve it 3. Read both documents |
| Expected Result | R2 becomes معتمد; R1 becomes مستبدل; only one current approved revision per number |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | New enum مستبدل not present in observed UI |

### TC-DOC-010 — Verify upload size limit of 15 MB (contract) and boundary behaviour

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-07 |
| Module / Feature | Documents / File upload |
| Test Scenario | TS-DOC-013 |
| Preconditions | Upload endpoint available |
| Test Data | 14.9 MB, 15 MB exactly, 15.1 MB files |
| Test Steps | 1. POST /files/upload with each file 2. Record responses |
| Expected Result | <=15 MB accepted; >15 MB rejected with clear error; no partial file stored |
| Priority | P1 |
| Test Type | Boundary |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | CONFLICT: UI states 20 MB, contract suggests 15 MB — clarify (OQ-038) |

### TC-DOC-011 — Verify dangerous extensions are blocked server-side

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-08 |
| Module / Feature | Documents / File upload |
| Test Scenario | TS-DOC-014 |
| Preconditions | Upload endpoint available |
| Test Data | malware.exe, page.html, script.js, run.sh, run.bat, image.svg, valid.pdf, valid.jpg |
| Test Steps | 1. Upload each file 2. Inspect status and stored type |
| Expected Result | exe/html/js/sh/bat/svg rejected regardless of extension case or double extension (e.g. a.pdf.exe); PDF/JPG accepted |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Server-side check required, not only UI accept attribute |

### TC-DOC-012 — Verify file download endpoint returns correct content and enforces access

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-09 |
| Module / Feature | Documents / Download |
| Test Scenario | TS-DOC-015 |
| Preconditions | Uploaded file with known id |
| Test Data | file-uuid of a PDF |
| Test Steps | 1. GET /files/{id}/download as authorized user 2. Repeat as unauthorized user 3. Inspect headers |
| Expected Result | Authorized: file bytes with correct Content-Type; unauthorized: 403/404 without metadata leak |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Check signed URLs / IDOR on file ids |

### TC-DOC-001 — Verify document registry empty state and search field presence

| Field | Value |
|---|---|
| User Story | US-DOC-001 |
| Acceptance Criteria | AC-DOC-001-03 |
| Module / Feature | Documents / Registry |
| Test Scenario | TS-DOC-002 |
| Preconditions | No documents uploaded |
| Test Data | — |
| Test Steps | 1. Open Documents & drawings module 2. Observe empty state and search box |
| Expected Result | Empty state "مستندات المشروع في مكان واحدة" with upload CTA; search available |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-DOC-002 — Verify valid document upload with all required fields

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-01 |
| Module / Feature | Documents / Upload |
| Test Scenario | TS-DOC-003 |
| Preconditions | Upload drawer open |
| Test Data | Title=مخطط معماري دور أول, Classification=رسومات معمارية, Version=1, Status=مسودة, Availability=داخلي, File=PDF 5MB |
| Test Steps | 1. Fill fields 2. Choose file 3. Click حفظ |
| Expected Result | Document saved as version 1 and listed in registry |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-DOC-003 — Verify upload validation when required fields empty

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-02 |
| Module / Feature | Documents / Upload |
| Test Scenario | TS-DOC-004 |
| Preconditions | Upload drawer open |
| Test Data | Empty title/classification/version/status/availability |
| Test Steps | 1. Click حفظ with empty required fields |
| Expected Result | Blocked with validation messages |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-DOC-004 — Verify file larger than 20MB is rejected

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-03 |
| Module / Feature | Documents / Upload |
| Test Scenario | TS-DOC-005 |
| Preconditions | Upload drawer open |
| Test Data | PDF 25MB |
| Test Steps | 1. Select 25MB file 2. Attempt save |
| Expected Result | Rejected with clear size-limit message (UI states limit ≤20MB) |
| Priority | P1 |
| Test Type | Boundary |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (limit text) |
| Notes | — |

### TC-DOC-005 — Verify boundary: file exactly 20MB accepted

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-03 |
| Module / Feature | Documents / Upload |
| Test Scenario | TS-DOC-006 |
| Preconditions | Upload drawer open |
| Test Data | PDF exactly 20MB (20,000,000 bytes vs 20*1024*1024 — clarify basis) |
| Test Steps | 1. Select boundary file 2. Attempt save |
| Expected Result | Accepted (or clarified boundary) without crash |
| Priority | P2 |
| Test Type | Boundary |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Byte basis Requires clarification |

### TC-DOC-006 — Verify document linked to a task appears in that task's related documents

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-04 |
| Module / Feature | Documents / Upload |
| Test Scenario | TS-DOC-008 |
| Preconditions | Upload drawer open |
| Test Data | Linked task=استلام حديد تسليح الأعمدة |
| Test Steps | 1. Upload with linked task 2. Open task drawer → المستندات المرتبطة |
| Expected Result | Document listed under the task |
| Priority | P2 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-DOC-007 — Verify re-upload of same document creates a new version retaining the old one

| Field | Value |
|---|---|
| User Story | US-DOC-002 |
| Acceptance Criteria | AC-DOC-002-01 |
| Module / Feature | Documents / Versioning |
| Test Scenario | TS-DOC-009 |
| Preconditions | Document v1 exists |
| Test Data | Same title, Version=2 |
| Test Steps | 1. Upload second version 2. Open registry |
| Expected Result | Both versions retained; current version clearly identified |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Subtitle: "كل إصدار محفوظ" |

### TC-DOC-008 — Design: verify task-specific documents hidden from non-assigned users

| Field | Value |
|---|---|
| User Story | US-SEC-001 |
| Acceptance Criteria | AC-SEC-001-01 |
| Module / Feature | Documents / Availability |
| Test Scenario | TS-DOC-010 |
| Preconditions | Document availability=خاص بالمهمة |
| Test Data | — |
| Test Steps | 1. Access as engineer not assigned to the task |
| Expected Result | Document not visible/downloadable |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only |


## Financial

### TC-FIN-012 — Verify expense reversal requires a reason and sets status معكوس

| Field | Value |
|---|---|
| User Story | US-FIN-005 |
| Acceptance Criteria | AC-FIN-005-03 |
| Module / Feature | Financial / Reversal |
| Test Scenario | TS-FIN-017 |
| Preconditions | Approved expense EXP-001 |
| Test Data | reverse without reason vs reason="فاتورة مكررة" |
| Test Steps | 1. POST /expenses/{id}/reverse without reason 2. Repeat with reason 3. Read expense and finance summary |
| Expected Result | 422 without reason; with reason status=معكوس, excluded from cost, history row added |
| Priority | P0 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Reason rule fixed; cascades still open (OQ-020) |

### TC-FIN-013 — Verify finance-summary endpoint matches UI cards and owner ledger

| Field | Value |
|---|---|
| User Story | US-FIN-001 |
| Acceptance Criteria | AC-FIN-001-04 |
| Module / Feature | Financial / Finance summary |
| Test Scenario | TS-FIN-018 |
| Preconditions | Demo project p1 with one approved expense and one claim |
| Test Data | cost=125000, paid=75000, unpaid=50000, charged=300000, received=200000, balance=100000 |
| Test Steps | 1. GET /projects/{id}/finance-summary 2. Compare each field with Financial cards and Owner account tab |
| Expected Result | All ten fields consistent (cost/paid/unpaid/charged/received/balance/extra/remaining/overdue/advance); only approved expenses counted |
| Priority | P0 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Closes OQ-021 partially — formulas still need written definition |

### TC-FIN-001 — Verify approved cost equals sum of approved expenses only

| Field | Value |
|---|---|
| User Story | US-FIN-001 |
| Acceptance Criteria | AC-FIN-001-01 |
| Module / Feature | Financial / Overview cards |
| Test Scenario | TS-FIN-001 |
| Preconditions | Financial page open |
| Test Data | EXP-001 approved 125,000 (paid 75,000); EXP-002 للمراجعة 28,000 |
| Test Steps | 1. Open Financial 2. Read التكلفة المعتمدة card |
| Expected Result | 125,000 EGP (for-review expense excluded) — rule "المصروفات المعتمدة فقط تدخل في إجمالي التكلفة" |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-FIN-002 — Verify unpaid-expenses card equals unpaid remainder of approved expenses

| Field | Value |
|---|---|
| User Story | US-FIN-001 |
| Acceptance Criteria | AC-FIN-001-02 |
| Module / Feature | Financial / Overview cards |
| Test Scenario | TS-FIN-002 |
| Preconditions | Financial page open |
| Test Data | EXP-001 unpaid 50,000; EXP-002 unpaid 28,000 (not approved) |
| Test Steps | 1. Read مصروفات غير مدفوعة card |
| Expected Result | 50,000 EGP (excludes non-approved EXP-002) |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-FIN-003 — Verify valid expense creation with required fields

| Field | Value |
|---|---|
| User Story | US-FIN-002 |
| Acceptance Criteria | AC-FIN-002-01 |
| Module / Feature | Financial / Record expense |
| Test Scenario | TS-FIN-003 |
| Preconditions | Record-expense drawer open |
| Test Data | Project=PRJ-2026-002, Category=مواد, Description=دهانات, Supplier=مورد X, Amount=10,000, Paid=0 |
| Test Steps | 1. Fill fields 2. Click حفظ |
| Expected Result | Expense created with EXP code; status per initial-state rule; appears in registry |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Initial status Requires clarification |

### TC-FIN-004 — Verify required-field validation on empty expense form

| Field | Value |
|---|---|
| User Story | US-FIN-002 |
| Acceptance Criteria | AC-FIN-002-02 |
| Module / Feature | Financial / Record expense |
| Test Scenario | TS-FIN-004 |
| Preconditions | Record-expense drawer open |
| Test Data | Empty required fields |
| Test Steps | 1. Click حفظ empty |
| Expected Result | Blocked with per-field messages |
| Priority | P0 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-FIN-005 — Verify amount boundaries: zero, negative, huge, paid > total

| Field | Value |
|---|---|
| User Story | US-FIN-002 |
| Acceptance Criteria | AC-FIN-002-02 |
| Module / Feature | Financial / Record expense |
| Test Scenario | TS-FIN-005 |
| Preconditions | Record-expense drawer open |
| Test Data | Amount=0/-5000/999,999,999; Paid=15,000 with Amount=10,000 |
| Test Steps | 1. Enter each case 2. Attempt save |
| Expected Result | Defined behavior; negative amounts rejected (rule to confirm); paid>total rejected or warned |
| Priority | P1 |
| Test Type | Boundary |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Rules Requires Product Owner / Developer Clarification |

### TC-FIN-006 — Verify approving a for-review expense updates status and cost cards

| Field | Value |
|---|---|
| User Story | US-FIN-003 |
| Acceptance Criteria | AC-FIN-003-01 |
| Module / Feature | Financial / Approve expense |
| Test Scenario | TS-FIN-008 |
| Preconditions | EXP-002 status للمراجعة; finance permission granted |
| Test Data | EXP-002 28,000 |
| Test Steps | 1. Click اعتماد on EXP-002 row 2. Confirm (dialog expected) 3. Check registry and cards |
| Expected Result | Status=معتمد; approved cost becomes 153,000; unpaid card 78,000 |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | NOT executed during discovery — business action |

### TC-FIN-007 — Verify settling unpaid part of approved expense updates paid/unpaid figures

| Field | Value |
|---|---|
| User Story | US-FIN-004 |
| Acceptance Criteria | AC-FIN-004-01 |
| Module / Feature | Financial / Pay expense |
| Test Scenario | TS-FIN-010 |
| Preconditions | EXP-001 approved with 50,000 unpaid |
| Test Data | Pay 50,000 (or partial 10,000) |
| Test Steps | 1. Click سداد 2. Complete dialog 3. Check cards |
| Expected Result | Paid increases to 125,000 (or 85,000); unpaid card decreases accordingly |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | NOT executed during discovery |

### TC-FIN-008 — Verify reversing an approved expense excludes it from approved cost

| Field | Value |
|---|---|
| User Story | US-FIN-005 |
| Acceptance Criteria | AC-FIN-005-01 |
| Module / Feature | Financial / Reverse expense |
| Test Scenario | TS-FIN-012 |
| Preconditions | EXP-001 approved |
| Test Data | — |
| Test Steps | 1. Click عكس 2. Confirm 3. Check cards and registry |
| Expected Result | Expense removed/flagged reversed; cost cards recalculated; audit trail kept |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Exact semantics Requires clarification; NOT executed |

### TC-FIN-009 — Verify owner-chargeable approved expense triggers separate claim requirement

| Field | Value |
|---|---|
| User Story | US-FIN-002 |
| Acceptance Criteria | AC-FIN-002-04 |
| Module / Feature | Financial / Owner-chargeable expense |
| Test Scenario | TS-FIN-007 |
| Preconditions | Expense with "قابل للتحميل على المالك" checked and approved |
| Test Data | — |
| Test Steps | 1. Approve expense 2. Open Owner account tab |
| Expected Result | Rule applied: separate claim required after approval (observed rule text) |
| Priority | P1 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (rule text) |
| Notes | Mechanics Requires clarification |

### TC-FIN-010 — Design: verify approve/pay/reverse restricted to finance-authorized roles

| Field | Value |
|---|---|
| User Story | US-FIN-003 |
| Acceptance Criteria | AC-FIN-003-02 |
| Module / Feature | Financial / Approve expense |
| Test Scenario | TS-FIN-009 |
| Preconditions | Session without Finance permission |
| Test Data | — |
| Test Steps | 1. Attempt approve/pay/reverse via UI and API |
| Expected Result | Actions unavailable/denied |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only |

### TC-FIN-011 — Verify duplicate submission protection on expense save

| Field | Value |
|---|---|
| User Story | US-FIN-002 |
| Acceptance Criteria | AC-FIN-002-01 |
| Module / Feature | Financial / Record expense |
| Test Scenario | TS-FIN-014 |
| Preconditions | Record-expense drawer open |
| Test Data | Valid data |
| Test Steps | 1. Double-click حفظ rapidly |
| Expected Result | Exactly one expense created (no duplicates) |
| Priority | P2 |
| Test Type | Error Handling |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |


## Owner Account

### TC-FIN-014 — Verify charge credit note creates a negative linked entry

| Field | Value |
|---|---|
| User Story | US-OWN-004 |
| Acceptance Criteria | AC-OWN-004-03 |
| Module / Feature | Owner Account / Credit note |
| Test Scenario | TS-FIN-019 |
| Preconditions | Existing claim c1 amount 300000 |
| Test Data | credit amount -50000 linked via creditFor=c1 |
| Test Steps | 1. POST /charges/{id}/credit 2. Read claims table and totals |
| Expected Result | Negative entry linked to c1; claim balance reduced by 50000; totals and remaining contract amount recomputed |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Maps to UI "تصحيح" action |

### TC-FIN-015 — Verify receipt reverse and refund adjust allocations correctly

| Field | Value |
|---|---|
| User Story | US-OWN-004 |
| Acceptance Criteria | AC-OWN-004-04 |
| Module / Feature | Owner Account / Receipt reversal/refund |
| Test Scenario | TS-FIN-020 |
| Preconditions | Receipt TRX-1001 amount 200000 allocated to c1 |
| Test Data | reverse with reason; refund 50000 |
| Test Steps | 1. POST /receipts/{id}/reverse with reason 2. Repeat flow on a second receipt with POST /receipts/{id}/refund |
| Expected Result | Reversal sets reversed=true and restores claim balances; refund adjusts allocations and advance balance; history rows added |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Closes OQ-023 partially |

### TC-OWN-001 — Verify owner statement figures consistent with claims and collections tables

| Field | Value |
|---|---|
| User Story | US-OWN-001 |
| Acceptance Criteria | AC-OWN-001-01 |
| Module / Feature | Owner Account / Statement figures |
| Test Scenario | TS-OWN-001 |
| Preconditions | Owner account tab of PRJ-2026-001 |
| Test Data | Agreement 1,500,000; claim 300,000; collection 200,000; overdue 100,000 |
| Test Steps | 1. Open tab 2. Verify each figure against tables |
| Expected Result | قيمة الاتفاق 1,500,000 / مطالبات إضافية 0 / المتبقي للمطالبة 1,200,000 / رصيد مقدم غير مخصص 0 / مبالغ متأخرة 100,000 rendered |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | Formula of "مبالغ متأخرة" Requires clarification |

### TC-OWN-002 — Verify issuing a valid claim adds it to the claims table

| Field | Value |
|---|---|
| User Story | US-OWN-002 |
| Acceptance Criteria | AC-OWN-002-01 |
| Module / Feature | Owner Account / Issue claim |
| Test Scenario | TS-OWN-003 |
| Preconditions | Owner account tab open |
| Test Data | Description=مطالبة أعمال إضافية, Type=إضافي, Amount=50,000, Dates=today/+30d |
| Test Steps | 1. Click مطالبة جديدة 2. Fill fields 3. Save |
| Expected Result | Claim listed with type إضافي; مطالبات إضافية figure updates |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-OWN-003 — Verify contract-type claims reduce "المتبقي من العقد للمطالبة"

| Field | Value |
|---|---|
| User Story | US-OWN-002 |
| Acceptance Criteria | AC-OWN-002-02 |
| Module / Feature | Owner Account / Issue claim |
| Test Scenario | TS-OWN-005 |
| Preconditions | Owner account tab open |
| Test Data | Contract claim 100,000 |
| Test Steps | 1. Issue contract claim 2. Check figures |
| Expected Result | المتبقي من العقد للمطالبة decreases by 100,000 (1,200,000→1,100,000) |
| Priority | P1 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-OWN-004 — Verify valid payment with claim allocation records and allocates correctly

| Field | Value |
|---|---|
| User Story | US-OWN-003 |
| Acceptance Criteria | AC-OWN-003-01 |
| Module / Feature | Owner Account / Register payment |
| Test Scenario | TS-OWN-006 |
| Preconditions | Owner account tab open |
| Test Data | Amount=100,000, Method=تحويل بنكي, Reference=TRX-2001, Allocation=مطالبة أعمال إضافية |
| Test Steps | 1. Click تسجيل دفعة 2. Fill and save |
| Expected Result | Collection row appears with allocation; claim balance reduced |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-OWN-005 — Verify payment exceeding claim balance becomes unallocated advance

| Field | Value |
|---|---|
| User Story | US-OWN-003 |
| Acceptance Criteria | AC-OWN-003-02 |
| Module / Feature | Owner Account / Register payment |
| Test Scenario | TS-OWN-007 |
| Preconditions | Claim balance 100,000 |
| Test Data | Payment 150,000 allocated to that claim |
| Test Steps | 1. Register payment 2. Check رصيد مقدم غير مخصص figure |
| Expected Result | Claim fully allocated; 50,000 appears as unallocated advance (observed rule text) |
| Priority | P0 |
| Test Type | Boundary |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (rule text) |
| Notes | — |

### TC-OWN-006 — Verify detailed multi-claim allocation exceeding payment amount is rejected

| Field | Value |
|---|---|
| User Story | US-OWN-003 |
| Acceptance Criteria | AC-OWN-003-03 |
| Module / Feature | Owner Account / Register payment |
| Test Scenario | TS-OWN-008 |
| Preconditions | Register-payment drawer open |
| Test Data | Payment 100,000; allocations 80,000+50,000 |
| Test Steps | 1. Enter detailed allocations exceeding amount 2. Attempt save |
| Expected Result | Validation prevents over-allocation |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-OWN-007 — Verify تصحيح on an approved claim updates figures with audit trail

| Field | Value |
|---|---|
| User Story | US-OWN-004 |
| Acceptance Criteria | AC-OWN-004-01 |
| Module / Feature | Owner Account / Correct claim |
| Test Scenario | TS-OWN-010 |
| Preconditions | Approved claim exists (الدفعة المقدمة) |
| Test Data | — |
| Test Steps | 1. Click تصحيح 2. Observe flow (do not execute without authorization) |
| Expected Result | Correction flow defined; history retained |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Flow unknown — inspect in authorized environment |

### TC-OWN-008 — Verify رد مبلغ / عكس الإيصال restore claim allocations

| Field | Value |
|---|---|
| User Story | US-OWN-004 |
| Acceptance Criteria | AC-OWN-004-02 |
| Module / Feature | Owner Account / Refund/reverse |
| Test Scenario | TS-OWN-011 |
| Preconditions | Collection with allocation exists |
| Test Data | — |
| Test Steps | 1. Inspect action buttons (no execution) 2. Design expected outcome |
| Expected Result | Reverse restores allocations; balances recalculated; audit logged |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Buttons observed only |

### TC-OWN-009 — Verify طباعة / حفظ PDF produces the statement

| Field | Value |
|---|---|
| User Story | US-OWN-001 |
| Acceptance Criteria | AC-OWN-001-02 |
| Module / Feature | Owner Account / Statement print |
| Test Scenario | TS-OWN-012 |
| Preconditions | Owner account tab open |
| Test Data | — |
| Test Steps | 1. Click طباعة / حفظ PDF |
| Expected Result | Printable statement/PDF generated |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-OWN-010 — Design: verify owner account inaccessible without Finance permission

| Field | Value |
|---|---|
| User Story | US-SEC-001 |
| Acceptance Criteria | AC-SEC-001-01 |
| Module / Feature | Owner Account / Access control |
| Test Scenario | TS-OWN-013 |
| Preconditions | Engineer session without Finance role |
| Test Data | — |
| Test Steps | 1. Open project → Owner account tab as restricted user (UI + API) |
| Expected Result | Tab hidden/denied; API returns 403 |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | UI note says task-assigned engineers don't see owner statement |


## Tasks

### TC-TSK-019 — Verify pause status requires a reason

| Field | Value |
|---|---|
| User Story | US-TSK-003 |
| Acceptance Criteria | AC-TSK-003-05 |
| Module / Feature | Tasks / Status rules |
| Test Scenario | TS-TSK-025 |
| Preconditions | Task in قيد التنفيذ |
| Test Data | PATCH status=متوقفة with reason=null vs reason="توقف المورد" |
| Test Steps | 1. PATCH /tasks/{id}/status without reason 2. Repeat with reason |
| Expected Result | 422 without reason; with reason status=متوقفة and reason stored/visible |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Contract §10 rules |

### TC-TSK-020 — Verify engineer cannot jump a task directly to مكتملة

| Field | Value |
|---|---|
| User Story | US-TSK-003 |
| Acceptance Criteria | AC-TSK-003-06 |
| Module / Feature | Tasks / Status rules |
| Test Scenario | TS-TSK-026 |
| Preconditions | Engineer assigned to the task |
| Test Data | engineer session; status مكتملة |
| Test Steps | 1. PATCH status=مكتملة as engineer 2. Move to للمراجعة then complete as manager |
| Expected Result | Engineer attempt rejected (403/422); engineer may set للمراجعة; manager can complete |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Enforces four-eyes completion |

### TC-TSK-021 — Verify inspection-required task cannot complete until latest inspection is معتمد

| Field | Value |
|---|---|
| User Story | US-TSK-003 |
| Acceptance Criteria | AC-TSK-003-07 |
| Module / Feature | Tasks / Inspection gating |
| Test Scenario | TS-TSK-027 |
| Preconditions | Task with inspection=true; inspection round in للمراجعة |
| Test Data | — |
| Test Steps | 1. Attempt completion while inspection is للمراجعة 2. Approve the inspection 3. Attempt completion again |
| Expected Result | First attempt 422 with business-rule error; after approval completion succeeds |
| Priority | P0 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Per contract §10 rule |

### TC-TSK-001 — Verify tasks table columns and late badge rendering

| Field | Value |
|---|---|
| User Story | US-TSK-002 |
| Acceptance Criteria | AC-TSK-002-01 |
| Module / Feature | Tasks / Tasks table |
| Test Scenario | TS-TSK-001 |
| Preconditions | Project 1 tasks tab open |
| Test Data | Tasks due 5–10 Nov (overdue) and completed tasks |
| Test Steps | 1. Open project Tasks tab 2. Inspect table |
| Expected Result | Columns Task/Project, Stage & location, Engineer, Due date, Status; overdue tasks show متأخرة badge next to date |
| Priority | P1 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-TSK-002 — Verify valid task creation

| Field | Value |
|---|---|
| User Story | US-TSK-001 |
| Acceptance Criteria | AC-TSK-001-01 |
| Module / Feature | Tasks / Add task |
| Test Scenario | TS-TSK-002 |
| Preconditions | My tasks page open; user has rights |
| Test Data | Title=اختبار QA, Engineer=م. عمر محمود, Stage=التصميم, Due=tomorrow, Priority=متوسطة |
| Test Steps | 1. Click مهمة جديدة 2. Fill required fields 3. Click حفظ |
| Expected Result | Task created, appears in table with default status لم تبدأ (to verify), engineer and due date correct |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-003 — Verify validation when saving task with empty required fields

| Field | Value |
|---|---|
| User Story | US-TSK-001 |
| Acceptance Criteria | AC-TSK-001-02 |
| Module / Feature | Tasks / Add task |
| Test Scenario | TS-TSK-003 |
| Preconditions | Add-task drawer open |
| Test Data | Leave title/engineer/stage/due empty |
| Test Steps | 1. Click حفظ with empty required fields |
| Expected Result | Blocked with per-field validation messages |
| Priority | P0 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-004 — Verify due date defaults to today and boundary dates behave

| Field | Value |
|---|---|
| User Story | US-TSK-001 |
| Acceptance Criteria | AC-TSK-001-03 |
| Module / Feature | Tasks / Add task |
| Test Scenario | TS-TSK-004 |
| Preconditions | Add-task drawer open |
| Test Data | Due = today (2026-11-15), yesterday, +10 years |
| Test Steps | 1. Open drawer 2. Observe default 3. Enter boundary dates and attempt save |
| Expected Result | Default = today observed; boundary behavior defined (past due allowed/flagged late) |
| Priority | P2 |
| Test Type | Boundary |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (default) |
| Notes | — |

### TC-TSK-005 — Verify inspection-required flag appears in task detail

| Field | Value |
|---|---|
| User Story | US-TSK-001 |
| Acceptance Criteria | AC-TSK-001-04 |
| Module / Feature | Tasks / Add task |
| Test Scenario | TS-TSK-006 |
| Preconditions | Add-task drawer open |
| Test Data | Check "تتطلب نموذج فحص معتمداً قبل الإغلاق" |
| Test Steps | 1. Create task with flag checked 2. Open task drawer |
| Expected Result | Task detail shows "يتطلب فحصاً: نعم — اعتماد مطلوب" and inspection CTA block |
| Priority | P1 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-006 — Verify each status filter returns only matching tasks

| Field | Value |
|---|---|
| User Story | US-TSK-002 |
| Acceptance Criteria | AC-TSK-002-03 |
| Module / Feature | Tasks / Filter |
| Test Scenario | TS-TSK-008 |
| Preconditions | Tasks list open |
| Test Data | Statuses: مكتملة، متوقفة، للمراجعة |
| Test Steps | 1. Select each status option 2. Observe table |
| Expected Result | Only tasks with selected status remain; "الكل" restores full list |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-007 — Verify tasks export Excel/CSV downloads

| Field | Value |
|---|---|
| User Story | US-TSK-002 |
| Acceptance Criteria | AC-TSK-002-04 |
| Module / Feature | Tasks / Export |
| Test Scenario | TS-TSK-009 |
| Preconditions | Tasks list open |
| Test Data | — |
| Test Steps | 1. Click تصدير Excel CSV |
| Expected Result | File downloads with expected columns and current filter applied |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Format/columns Requires clarification |

### TC-TSK-008 — Verify "حفظ الحالة" disabled until a status is selected

| Field | Value |
|---|---|
| User Story | US-TSK-003 |
| Acceptance Criteria | AC-TSK-003-01 |
| Module / Feature | Tasks / Status update |
| Test Scenario | TS-TSK-011 |
| Preconditions | Task drawer open (task: استلام حديد تسليح الأعمدة) |
| Test Data | — |
| Test Steps | 1. Open task drawer 2. Observe status select = "اختر…" 3. Observe save button state |
| Expected Result | Save disabled (observed); enables after selection |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-TSK-009 — Verify task status persists after save across dashboard, tables and drawer

| Field | Value |
|---|---|
| User Story | US-TSK-003 |
| Acceptance Criteria | AC-TSK-003-02 |
| Module / Feature | Tasks / Status update |
| Test Scenario | TS-TSK-010 |
| Preconditions | Task drawer open |
| Test Data | Change status from للمراجعة to مكتملة |
| Test Steps | 1. Select مكتملة 2. Click حفظ الحالة 3. Reopen task and check dashboard KPIs |
| Expected Result | Status persisted; counters updated |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-010 — Verify completing an inspection-required task without approved inspection is enforced

| Field | Value |
|---|---|
| User Story | US-TSK-003 |
| Acceptance Criteria | AC-TSK-003-03 |
| Module / Feature | Tasks / Inspection gating |
| Test Scenario | TS-TSK-012 |
| Preconditions | Task flagged "يتطلب فحصاً — اعتماد مطلوب" |
| Test Data | Status change to مكتملة |
| Test Steps | 1. Set status مكتملة 2. Attempt save |
| Expected Result | System enforces inspection requirement (blocks/warns) per rule |
| Priority | P0 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Enforcement Requires Product Owner / Developer Clarification |

### TC-TSK-011 — Verify reassignment changes engineer and due date everywhere

| Field | Value |
|---|---|
| User Story | US-TSK-004 |
| Acceptance Criteria | AC-TSK-004-01 |
| Module / Feature | Tasks / Reassign |
| Test Scenario | TS-TSK-014 |
| Preconditions | Task drawer open; assignment block visible |
| Test Data | Reassign م. أحمد حسن → م. سارة علي; date 2026-11-08 → 2026-11-20 |
| Test Steps | 1. Change engineer and date 2. Click حفظ تفاصيل وإسناد المهمة 3. Reopen task and check tables |
| Expected Result | New assignee/date persisted across task drawer, tables, My tasks |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-012 — Verify required assignment validation when fields cleared

| Field | Value |
|---|---|
| User Story | US-TSK-004 |
| Acceptance Criteria | AC-TSK-004-02 |
| Module / Feature | Tasks / Reassign |
| Test Scenario | TS-TSK-015 |
| Preconditions | Task drawer open |
| Test Data | Clear engineer select and due date |
| Test Steps | 1. Clear fields 2. Attempt save |
| Expected Result | Validation blocks save (fields marked *) |
| Priority | P2 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-013 — Verify comment submit disabled with empty comment

| Field | Value |
|---|---|
| User Story | US-TSK-005 |
| Acceptance Criteria | AC-TSK-005-01 |
| Module / Feature | Tasks / Comments |
| Test Scenario | TS-TSK-017 |
| Preconditions | Task drawer open |
| Test Data | — |
| Test Steps | 1. Observe comment box empty 2. Observe "إرسال التعليق" state |
| Expected Result | Button disabled (observed); enables after typing |
| Priority | P3 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-TSK-014 — Verify posting a comment stores author and timestamp

| Field | Value |
|---|---|
| User Story | US-TSK-005 |
| Acceptance Criteria | AC-TSK-005-02 |
| Module / Feature | Tasks / Comments |
| Test Scenario | TS-TSK-018 |
| Preconditions | Task drawer open |
| Test Data | Comment: "زيارة موقع يوم السبت" |
| Test Steps | 1. Type comment 2. Submit 3. Reload task |
| Expected Result | Comment visible with author and time; persists |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TSK-015 — Design: verify comment field is not vulnerable to stored XSS

| Field | Value |
|---|---|
| User Story | US-TSK-005 |
| Acceptance Criteria | AC-TSK-005-02 |
| Module / Feature | Tasks / Comments |
| Test Scenario | TS-TSK-019 |
| Preconditions | Task drawer open |
| Test Data | <img src=x onerror=alert(1)> |
| Test Steps | 1. Post comment with payload 2. Reopen task |
| Expected Result | Payload rendered inert as text; no execution |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only |

### TC-TSK-016 — Verify task attachment upload with type/size validation

| Field | Value |
|---|---|
| User Story | US-TSK-005 |
| Acceptance Criteria | AC-TSK-005-03 |
| Module / Feature | Tasks / Attachments |
| Test Scenario | TS-TSK-020 |
| Preconditions | Task drawer open |
| Test Data | JPG 2MB; PDF 25MB; .exe 1MB |
| Test Steps | 1. Click إضافة صورة أو مرفق 2. Upload each file |
| Expected Result | Valid file uploaded and listed; oversized/unsupported rejected with message |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Limits inferred from 20MB rule on other forms |

### TC-TSK-017 — Verify My tasks lists cross-project assignments with badge count

| Field | Value |
|---|---|
| User Story | US-TSK-002 |
| Acceptance Criteria | AC-TSK-002-01 |
| Module / Feature | Tasks / My tasks |
| Test Scenario | TS-TSK-023 |
| Preconditions | Sidebar visible |
| Test Data | Badge shows 6 |
| Test Steps | 1. Click My tasks 2. Count rows 3. Compare with badge |
| Expected Result | All visible tasks across projects listed; badge count consistent (6 rows observed) |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-TSK-018 — Design: verify engineer cannot open task records of other projects by ID (IDOR)

| Field | Value |
|---|---|
| User Story | US-SEC-001 |
| Acceptance Criteria | AC-SEC-001-02 |
| Module / Feature | Tasks / Access control |
| Test Scenario | TS-TSK-024 |
| Preconditions | Two engineer sessions |
| Test Data | Task IDs |
| Test Steps | 1. As engineer A, request engineer B's task by URL/API |
| Expected Result | Denied; no data leak |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only; scoped-access rule observed in UI note |


## Projects

### TC-PRJ-016 — Verify end>=start validation, PRJ code generation and tasksGenerated count

| Field | Value |
|---|---|
| User Story | US-PRJ-002 |
| Acceptance Criteria | AC-PRJ-002-11 |
| Module / Feature | Projects / Creation rules |
| Test Scenario | TS-PRJ-020 |
| Preconditions | Valid project payload |
| Test Data | end<start case; valid case with templates=[الهيكل الإنشائي, التشطيبات] and floors=3 |
| Test Steps | 1. POST /projects with end before start 2. POST valid project 3. Inspect response and generated tasks |
| Expected Result | First call 422 (end>=start); valid call 201 with code PRJ-{YEAR}-{seq}, version increment and tasksGenerated matching generated tasks |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Date rule documented; length limits still open (OQ-004) |

### TC-PRJ-001 — Verify project list cards display code, status, owner, engineer, completion and delivery

| Field | Value |
|---|---|
| User Story | US-PRJ-001 |
| Acceptance Criteria | AC-PRJ-001-01 |
| Module / Feature | Projects / Project list |
| Test Scenario | TS-PRJ-001 |
| Preconditions | Demo projects exist |
| Test Data | PRJ-2026-001..003 |
| Test Steps | 1. Click Projects in sidebar 2. Inspect the three project cards |
| Expected Result | Each card shows status badge, code, name, location, owner, engineer, task-completion %, delivery date and "فتح المشروع" |
| Priority | P1 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-PRJ-002 — Verify search by project name filters the list

| Field | Value |
|---|---|
| User Story | US-PRJ-001 |
| Acceptance Criteria | AC-PRJ-001-02 |
| Module / Feature | Projects / Project search |
| Test Scenario | TS-PRJ-002 |
| Preconditions | Projects page open |
| Test Data | "فيلا" (partial of فيلا النخيل) |
| Test Steps | 1. Type "فيلا" in the search box 2. Observe the list |
| Expected Result | Only matching projects remain; clearing the box restores all projects |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Also verify case-insensitivity and Arabic normalization |

### TC-PRJ-003 — Verify search by engineer name returns that engineer’s projects

| Field | Value |
|---|---|
| User Story | US-PRJ-001 |
| Acceptance Criteria | AC-PRJ-001-03 |
| Module / Feature | Projects / Project search |
| Test Scenario | TS-PRJ-003 |
| Preconditions | Projects page open |
| Test Data | "سارة" (engineer م. سارة علي) |
| Test Steps | 1. Type "سارة" in search box |
| Expected Result | PRJ-2026-002 shown; others filtered out |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-PRJ-004 — Verify clicking a project card opens its details page

| Field | Value |
|---|---|
| User Story | US-PRJ-001 |
| Acceptance Criteria | AC-PRJ-001-05 |
| Module / Feature | Projects / Project list |
| Test Scenario | TS-PRJ-001 |
| Preconditions | Projects page open |
| Test Data | PRJ-2026-001 |
| Test Steps | 1. Click the فيلا النخيل card |
| Expected Result | Project details open with 7 tabs (Overview/Tasks/Documents/Inspections/Expenses/Owner/Activity log) |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-PRJ-005 — Verify valid project creation with all required fields

| Field | Value |
|---|---|
| User Story | US-PRJ-002 |
| Acceptance Criteria | AC-PRJ-002-01 |
| Module / Feature | Projects / Create project |
| Test Scenario | TS-PRJ-006 |
| Preconditions | User has create rights; drawer open |
| Test Data | Name=مشروع اختبار QA, Owner=عميل اختبار, Address=القاهرة, Engineer=م. سارة علي, Scope=تشطيب, Floors=1, Start=2026-11-20, Delivery=2027-05-20, Contract=500000, Status=مخطط, Currency=EGP |
| Test Steps | 1. Open "مشروع جديد" 2. Fill all required fields 3. Select no activity templates 4. Click حفظ |
| Expected Result | Project created with code PRJ-YYYY-NNN, appears in list with status مخطط, opens correctly |
| Priority | P0 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Execute only in authorized QA environment |

### TC-PRJ-006 — Verify required-field validation when saving empty create-project form

| Field | Value |
|---|---|
| User Story | US-PRJ-002 |
| Acceptance Criteria | AC-PRJ-002-02 |
| Module / Feature | Projects / Create project |
| Test Scenario | TS-PRJ-007 |
| Preconditions | Create-project drawer open |
| Test Data | Leave all fields empty |
| Test Steps | 1. Open the form 2. Click حفظ directly |
| Expected Result | Submission blocked; validation messages displayed next to each required field (name, owner, address, engineer, scope, floors, dates, contract value, status, currency) |
| Priority | P0 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-PRJ-007 — Verify delivery date earlier than start date is rejected

| Field | Value |
|---|---|
| User Story | US-PRJ-002 |
| Acceptance Criteria | AC-PRJ-002-07 |
| Module / Feature | Projects / Create project |
| Test Scenario | TS-PRJ-008 |
| Preconditions | Create-project drawer open |
| Test Data | Start=2026-11-20, Delivery=2026-11-01 |
| Test Steps | 1. Fill required fields with delivery before start 2. Click حفظ |
| Expected Result | Validation error prevents creation (or clarified rule applied) |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Rule Requires Product Owner clarification |

### TC-PRJ-008 — Verify boundary values on numeric fields (floors, area, contract value)

| Field | Value |
|---|---|
| User Story | US-PRJ-002 |
| Acceptance Criteria | AC-PRJ-002-06 |
| Module / Feature | Projects / Create project |
| Test Scenario | TS-PRJ-009 |
| Preconditions | Create-project drawer open |
| Test Data | Floors=0/1/9999, Area=0/1e6, Contract=0/-5000/999999999 |
| Test Steps | 1. Enter each boundary value 2. Attempt save |
| Expected Result | Behavior defined: accepted or rejected with message; no crash; contract value ≥0 rule clarified |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Limits Requires Product Owner / Developer Clarification |

### TC-PRJ-009 — Verify selected activity templates generate activities repeated per floor

| Field | Value |
|---|---|
| User Story | US-PRJ-002 |
| Acceptance Criteria | AC-PRJ-002-03 |
| Module / Feature | Projects / Activity templating |
| Test Scenario | TS-PRJ-011 |
| Preconditions | Create-project drawer open |
| Test Data | Floors=2; templates: تجهيز وحفر (5) + الهيكل الإنشائي (15) |
| Test Steps | 1. Check the two templates 2. Set floors=2 3. Save project 4. Open project tasks |
| Expected Result | Task set includes the selected templates’ activities for each of the 2 floors (per observed help text) |
| Priority | P0 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (rule text) |
| Notes | Core data-generation logic |

### TC-PRJ-010 — Verify Cancel closes create-project drawer without saving

| Field | Value |
|---|---|
| User Story | US-PRJ-002 |
| Acceptance Criteria | AC-PRJ-002-09 |
| Module / Feature | Projects / Create project |
| Test Scenario | TS-PRJ-013 |
| Preconditions | Create-project drawer open with data typed |
| Test Data | Any partial data |
| Test Steps | 1. Fill some fields 2. Click إلغاء 3. Open Projects list |
| Expected Result | Drawer closes; no project created; fields not retained (or clarified draft behavior) |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-PRJ-011 — Verify project overview shows details, completion card and financial strip

| Field | Value |
|---|---|
| User Story | US-PRJ-003 |
| Acceptance Criteria | AC-PRJ-003-01 |
| Module / Feature | Projects / Project overview |
| Test Scenario | TS-PRJ-015 |
| Preconditions | PRJ-2026-001 open |
| Test Data | — |
| Test Steps | 1. Open project overview tab 2. Inspect detail card, completion card and financial strip |
| Expected Result | Engineer, scope, start, delivery, floors, area, owner phone, email, description shown; completion 40% (2/5); financial strip 125,000/75,000/50,000/100,000 EGP |
| Priority | P1 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | Footnote present: indicator covers tasks only, not physical progress |

### TC-PRJ-012 — Verify activity log lists events with actor and timestamp

| Field | Value |
|---|---|
| User Story | US-PRJ-003 |
| Acceptance Criteria | AC-PRJ-003-04 |
| Module / Feature | Projects / Activity log |
| Test Scenario | TS-PRJ-017 |
| Preconditions | PRJ-2026-001 open |
| Test Data | — |
| Test Steps | 1. Open سجل النشاط tab |
| Expected Result | Entries render with description, actor, date/time (observed: project creation, مدير المشاريع, 1/10/2026 12:00 PM) |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | Only 1 event visible in demo |

### TC-PRJ-013 — Verify "تقرير المشروع" produces a defined report

| Field | Value |
|---|---|
| User Story | US-PRJ-004 |
| Acceptance Criteria | AC-PRJ-004-01 |
| Module / Feature | Projects / Project report |
| Test Scenario | TS-PRJ-018 |
| Preconditions | PRJ-2026-001 open |
| Test Data | — |
| Test Steps | 1. Click تقرير المشروع 2. Observe output |
| Expected Result | Report generated/previewed per defined format |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Behavior Requires Product Owner / Developer Clarification — not opened during discovery |

### TC-PRJ-014 — Design: verify unauthorized user cannot open another project record by direct ID (IDOR/BOLA)

| Field | Value |
|---|---|
| User Story | US-SEC-001 |
| Acceptance Criteria | AC-SEC-001-02 |
| Module / Feature | Projects / Access control |
| Test Scenario | TS-PRJ-019 |
| Preconditions | Two user sessions with different permissions |
| Test Data | Project IDs PRJ-2026-001..003 |
| Test Steps | 1. As restricted user, attempt to open a project not assigned to him (UI + API) |
| Expected Result | Access denied or filtered; no data exposure |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only; execute in authorized test environment |

### TC-PRJ-015 — Design: verify project search field sanitizes XSS/SQLi payloads

| Field | Value |
|---|---|
| User Story | US-PRJ-001 |
| Acceptance Criteria | AC-PRJ-001-04 |
| Module / Feature | Projects / Project search |
| Test Scenario | TS-PRJ-005 |
| Preconditions | Projects page open |
| Test Data | Payloads: <script>alert(1)</script>, ' OR 1=1 -- |
| Test Steps | 1. Enter payload in search box 2. Observe rendering and behavior |
| Expected Result | Input rendered as text, no script execution, no SQL error, results empty or filtered safely |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only; payload execution requires authorization |


## Team & Access

### TC-TM-007 — Verify duplicate display name rejected and passwords never returned

| Field | Value |
|---|---|
| User Story | US-TM-002 |
| Acceptance Criteria | AC-TM-002-04 |
| Module / Feature | Team & Access / Add member |
| Test Scenario | TS-TM-010 |
| Preconditions | Existing member Eng. Ahmed Hassan |
| Test Data | new email with same name; initialPassword provided |
| Test Steps | 1. PUT /members/{email} with duplicate name 2. Update the same member keeping its name 3. Inspect response body |
| Expected Result | Duplicate name for a different email rejected (422); same-email update allowed; no password/hash fields in any response |
| Priority | P1 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Contract §6 business rules |

### TC-TM-001 — Verify members table shows name, email, permission badges

| Field | Value |
|---|---|
| User Story | US-TM-001 |
| Acceptance Criteria | AC-TM-001-01 |
| Module / Feature | Team & Access / Member list |
| Test Scenario | TS-TM-001 |
| Preconditions | Team & access page open |
| Test Data | Member مدير المشاريع / preview@example.test |
| Test Steps | 1. Open Team & access |
| Expected Result | Row shows name, email, badges مسؤول النظام + المالية |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-TM-002 — Verify adding a member with roles makes him selectable in engineer dropdowns

| Field | Value |
|---|---|
| User Story | US-TM-002 |
| Acceptance Criteria | AC-TM-002-01 |
| Module / Feature | Team & Access / Add member |
| Test Scenario | TS-TM-002 |
| Preconditions | Add-member drawer open |
| Test Data | Name=م. اختبار, Email=test.member@example.test, Roles=مهندس |
| Test Steps | 1. Fill fields 2. Save 3. Open Add-task engineer dropdown |
| Expected Result | Member added; appears in engineer select; no invitation email sent (per note) |
| Priority | P1 |
| Test Type | Integration |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TM-003 — Verify email format validation on member creation

| Field | Value |
|---|---|
| User Story | US-TM-002 |
| Acceptance Criteria | AC-TM-002-03 |
| Module / Feature | Team & Access / Add member |
| Test Scenario | TS-TM-003 |
| Preconditions | Add-member drawer open |
| Test Data | Email=invalid-email |
| Test Steps | 1. Enter invalid email 2. Attempt save |
| Expected Result | Validation error on email field |
| Priority | P2 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TM-004 — Verify duplicate login email handling

| Field | Value |
|---|---|
| User Story | US-TM-002 |
| Acceptance Criteria | AC-TM-002-02 |
| Module / Feature | Team & Access / Add member |
| Test Scenario | TS-TM-004 |
| Preconditions | Existing member email known |
| Test Data | preview@example.test |
| Test Steps | 1. Add member with existing email 2. Attempt save |
| Expected Result | Duplicate rejected or clarified behavior |
| Priority | P2 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Requires clarification |

### TC-TM-005 — Verify member creation with no role selected

| Field | Value |
|---|---|
| User Story | US-TM-002 |
| Acceptance Criteria | AC-TM-002-01 |
| Module / Feature | Team & Access / Add member |
| Test Scenario | TS-TM-005 |
| Preconditions | Add-member drawer open |
| Test Data | Uncheck all roles |
| Test Steps | 1. Uncheck مهندس and others 2. Attempt save |
| Expected Result | Defined behavior (blocked or member without roles) |
| Priority | P2 |
| Test Type | Boundary |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Default = مهندس checked |

### TC-TM-006 — Verify restore semantics keep current state as a new backup copy

| Field | Value |
|---|---|
| User Story | US-TM-003 |
| Acceptance Criteria | AC-TM-003-02 |
| Module / Feature | Team & Access / Backups |
| Test Scenario | TS-TM-008 |
| Preconditions | Backups modal text as spec |
| Test Data | — |
| Test Steps | 1. Modify a record (authorized env) 2. Open backups modal/restore UI |
| Expected Result | Pre-change snapshot exists; restore returns selected state and keeps current as new copy |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | Restore UI not present in preview — clarify availability |


## Backups

### TC-BKP-001 — Verify backups list is admin-only

| Field | Value |
|---|---|
| User Story | US-BKP-001 |
| Acceptance Criteria | AC-BKP-001-01 |
| Module / Feature | Backups / Backups API |
| Test Scenario | TS-BKP-001 |
| Preconditions | Backups exist |
| Test Data | admin vs manager vs finance sessions |
| Test Steps | 1. GET /backups as admin 2. Repeat as manager and finance |
| Expected Result | Admin gets the list; others 403 |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Per contract §5 |

### TC-BKP-002 — Verify restore returns a new version and retention keeps up to 30 backups

| Field | Value |
|---|---|
| User Story | US-BKP-001 |
| Acceptance Criteria | AC-BKP-001-02 |
| Module / Feature | Backups / Backups API |
| Test Scenario | TS-BKP-002 |
| Preconditions | At least one backup key |
| Test Data | POST /backups/{key}/restore with current version |
| Test Steps | 1. Perform 31 mutations 2. List backups 3. Restore an older key |
| Expected Result | Oldest backup pruned (max 30); restore returns updated workspace with a new version; current state snapshotted before restore |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | DOCUMENTED (API contract) |
| Notes | Contract §5 |


## Dashboard

### TC-DASH-001 — Verify dashboard KPI cards display counts consistent with projects/tasks data

| Field | Value |
|---|---|
| User Story | US-DASH-001 |
| Acceptance Criteria | AC-DASH-001-01 |
| Module / Feature | Dashboard / KPI summary |
| Test Scenario | TS-DASH-001 |
| Preconditions | User authenticated as Project Manager; demo data present (3 projects, 8 tasks) |
| Test Data | Existing demo dataset |
| Test Steps | 1. Navigate to https://alquds.everonltd.com/ 2. Observe the four KPI cards 3. Open Projects and count active projects 4. Open My tasks and compare status counts |
| Expected Result | Cards show Active projects=2/3, In-progress=2, Late=5, Awaiting review=1, matching underlying data |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (values seen) |
| Notes | Counting rules inferred — confirm definition of "late" |

### TC-DASH-002 — Verify dashboard empty state when no projects exist

| Field | Value |
|---|---|
| User Story | US-DASH-001 |
| Acceptance Criteria | AC-DASH-001-02 |
| Module / Feature | Dashboard / KPI summary |
| Test Scenario | TS-DASH-002 |
| Preconditions | Account with zero projects |
| Test Data | — |
| Test Steps | 1. Log in with a fresh account 2. Open Dashboard |
| Expected Result | KPI cards show zero values and lists show empty states without errors |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-DASH-003 — Verify needs-attention list shows late items with project and due date

| Field | Value |
|---|---|
| User Story | US-DASH-001 |
| Acceptance Criteria | AC-DASH-001-03 |
| Module / Feature | Dashboard / Needs attention |
| Test Scenario | TS-DASH-004 |
| Preconditions | At least one overdue task exists |
| Test Data | Task "استلام حديد تسليح الأعمدة" due 8 Nov (overdue) |
| Test Steps | 1. Open Dashboard 2. Inspect "يحتاج انتباهك" list |
| Expected Result | Each late item shows status chip متأخرة, task title, project name and due date |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-DASH-004 — Verify "الانتقال إلى المهام" button navigates to My tasks

| Field | Value |
|---|---|
| User Story | US-DASH-002 |
| Acceptance Criteria | AC-DASH-002-03 |
| Module / Feature | Dashboard / Needs attention |
| Test Scenario | TS-DASH-005 |
| Preconditions | User on dashboard |
| Test Data | — |
| Test Steps | 1. Click "الانتقال إلى المهام" |
| Expected Result | My tasks page opens |
| Priority | P3 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-DASH-005 — Verify task distribution chart totals equal total task count

| Field | Value |
|---|---|
| User Story | US-DASH-001 |
| Acceptance Criteria | AC-DASH-001-04 |
| Module / Feature | Dashboard / Distribution chart |
| Test Scenario | TS-DASH-006 |
| Preconditions | Demo data present |
| Test Data | 8 tasks total |
| Test Steps | 1. Open Dashboard 2. Sum the six status counts (لم تبدأ/قيد التنفيذ/متوقفة/للمراجعة/مكتملة/ملغاة) |
| Expected Result | Sum equals "إجمالي المهام" (observed 2+2+1+1+2+0 = 8) |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |


## Templates

### TC-TPL-001 — Verify templates library renders 7 activity + 31 inspection templates

| Field | Value |
|---|---|
| User Story | US-TPL-001 |
| Acceptance Criteria | AC-TPL-001-01 |
| Module / Feature | Templates / Library |
| Test Scenario | TS-TPL-001 |
| Preconditions | Templates page open |
| Test Data | — |
| Test Steps | 1. Open Templates & procedures 2. Count cards in both sections |
| Expected Result | 7 activity templates with item counts; 31 inspection pages with page number, title, items, version 1, import badge |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-TPL-002 — Verify source PDF links open the original files

| Field | Value |
|---|---|
| User Story | US-TPL-001 |
| Acceptance Criteria | AC-TPL-001-02 |
| Module / Feature | Templates / Library |
| Test Scenario | TS-TPL-002 |
| Preconditions | Templates page open |
| Test Data | /sources/inspection-forms.pdf, work-activities.pdf, procedures.pdf |
| Test Steps | 1. Click each source link |
| Expected Result | PDFs open/download correctly |
| Priority | P3 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-TPL-003 — Verify editing an inspection template saves name and items

| Field | Value |
|---|---|
| User Story | US-TPL-002 |
| Acceptance Criteria | AC-TPL-002-01 |
| Module / Feature | Templates / Edit template |
| Test Scenario | TS-TPL-003 |
| Preconditions | Template editor open (ص2) |
| Test Data | Name edited; one item line added |
| Test Steps | 1. Edit fields 2. Click حفظ 3. Reopen template |
| Expected Result | Edits persisted; badge/version history per rule; note "applies to new records only" honored |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED (editor) |
| Notes | NOT saved during discovery |

### TC-TPL-004 — Verify empty template name or items rejected

| Field | Value |
|---|---|
| User Story | US-TPL-002 |
| Acceptance Criteria | AC-TPL-002-02 |
| Module / Feature | Templates / Edit template |
| Test Scenario | TS-TPL-004 |
| Preconditions | Template editor open |
| Test Data | Clear name/items |
| Test Steps | 1. Clear fields 2. Attempt save |
| Expected Result | Validation blocks save |
| Priority | P3 |
| Test Type | Negative |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |


## Global UI

### TC-UI-001 — Verify language toggle switches navigation labels

| Field | Value |
|---|---|
| User Story | US-UI-001 |
| Acceptance Criteria | AC-UI-001-01 |
| Module / Feature | Global UI / Language |
| Test Scenario | TS-UI-001 |
| Preconditions | Any page open |
| Test Data | — |
| Test Steps | 1. Click عربي 2. Then click English |
| Expected Result | Sidebar/topbar labels switch AR↔EN (observed both directions) |
| Priority | P3 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-UI-002 — Verify module page content is translated in English mode

| Field | Value |
|---|---|
| User Story | US-UI-001 |
| Acceptance Criteria | AC-UI-001-02 |
| Module / Feature | Global UI / Language |
| Test Scenario | TS-UI-002 |
| Preconditions | English mode active |
| Test Data | Team & access page |
| Test Steps | 1. Open Team & access in EN mode |
| Expected Result | Page content translated; CURRENTLY FAILS (content stays Arabic) — defect candidate |
| Priority | P2 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | i18n gap observed |

### TC-UI-003 — Verify dark-mode toggle applies theme across pages

| Field | Value |
|---|---|
| User Story | US-UI-002 |
| Acceptance Criteria | AC-UI-002-01 |
| Module / Feature | Global UI / Dark mode |
| Test Scenario | TS-UI-003 |
| Preconditions | Any page open |
| Test Data | — |
| Test Steps | 1. Toggle dark mode 2. Navigate across modules |
| Expected Result | Theme consistent on all pages; no data impact; persistence across reload (clarify) |
| Priority | P3 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-UI-004 — Verify notifications drawer lists overdue tasks with due dates

| Field | Value |
|---|---|
| User Story | US-UI-003 |
| Acceptance Criteria | AC-UI-003-01 |
| Module / Feature | Global UI / Notifications |
| Test Scenario | TS-UI-004 |
| Preconditions | Overdue tasks exist |
| Test Data | 5 overdue demo tasks |
| Test Steps | 1. Click the bell icon |
| Expected Result | Drawer "الإشعارات والمتابعة" lists 5 items with "تجاوز موعد الاستحقاق · date" |
| Priority | P1 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | OBSERVED |
| Notes | — |

### TC-UI-005 — Verify clicking a notification opens the related task

| Field | Value |
|---|---|
| User Story | US-UI-003 |
| Acceptance Criteria | AC-UI-003-02 |
| Module / Feature | Global UI / Notifications |
| Test Scenario | TS-UI-005 |
| Preconditions | Notifications drawer open |
| Test Data | Item استلام حديد تسليح الأعمدة |
| Test Steps | 1. Click the notification item |
| Expected Result | Related task drawer/page opens |
| Priority | P2 |
| Test Type | Functional |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

### TC-UI-006 — Verify profile card click behavior

| Field | Value |
|---|---|
| User Story | US-UI-003 |
| Acceptance Criteria | AC-UI-003-03 |
| Module / Feature | Global UI / Profile |
| Test Scenario | TS-UI-006 |
| Preconditions | Any page open |
| Test Data | — |
| Test Steps | 1. Click sidebar profile card |
| Expected Result | Expected menu (profile/logout/switch) — currently no visible response |
| Priority | P3 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Behavior Requires clarification — possible defect |

### TC-UI-007 — Design: verify unauthenticated access redirects to login

| Field | Value |
|---|---|
| User Story | US-SEC-001 |
| Acceptance Criteria | AC-SEC-001-03 |
| Module / Feature | Global UI / Session |
| Test Scenario | TS-UI-007 |
| Preconditions | No active session (fresh browser profile) |
| Test Data | — |
| Test Steps | 1. Open https://alquds.everonltd.com/ without session |
| Expected Result | Redirect to login / access denied |
| Priority | P0 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Login flow not observed during discovery |

### TC-UI-008 — Design: verify session expiry prompts re-authentication without data loss

| Field | Value |
|---|---|
| User Story | US-UI-001 |
| Acceptance Criteria | AC-UI-001-01 |
| Module / Feature | Global UI / Session |
| Test Scenario | TS-UI-008 |
| Preconditions | Active session expired |
| Test Data | — |
| Test Steps | 1. Let session expire 2. Attempt an action |
| Expected Result | Re-auth prompt; no silent failure or data loss |
| Priority | P1 |
| Test Type | Security |
| Execution Status | NOT RUN |
| Evidence | UNKNOWN |
| Notes | Design only |

### TC-UI-009 — Verify responsive layout on tablet/mobile widths

| Field | Value |
|---|---|
| User Story | US-UI-003 |
| Acceptance Criteria | AC-UI-003-01 |
| Module / Feature | Global UI / Responsive |
| Test Scenario | TS-UI-010 |
| Preconditions | Browser resized |
| Test Data | 1024px, 768px, 390px widths |
| Test Steps | 1. Resize and navigate key pages |
| Expected Result | Layout adapts; tables/drawers usable; no overlap |
| Priority | P3 |
| Test Type | UI |
| Execution Status | NOT RUN |
| Evidence | INFERRED |
| Notes | — |

