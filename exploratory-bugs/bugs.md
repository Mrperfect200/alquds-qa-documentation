# Bugs

**Date:** 2026-12-10  
**Application:** https://mprojects.everonltd.com/  
**Project under test:** `QA-EXPLORATION-DEC10-001` / PRJ-2026-010  
**Count:** 15  
**Order:** Severity, then module.

These bugs were found on work executed during QA. Findings that existed only on older pre-seeded data are excluded.

Each bug has an evidence image in `evidence/`, named by bug ID.

## Index

| # | ID | Severity | Module | Bug | Status |
|---|---|---|---|---|---|
| 1 | EVR-EXP-015 | High | Tasks | Selectable engineer is rejected as inactive, with no message | Still present |
| 2 | EVR-EXP-016 | High | Tasks | Selected engineers do not match the submitted payload | Still present |
| 3 | EVR-EXP-020 | High | Team / Tasks | Newly added members are missing from task assignment | Still present |
| 4 | EVR-EXP-018 | High | Inspections | Task and template lists stay empty | Still present |
| 5 | EVR-EXP-024 | High | Documents | Saving a new revision returns VERSION_CONFLICT | Confirmed |
| 6 | EVR-EXP-028 | High | Documents | Preview of the uploaded image is broken | Still present |
| 7 | EVR-EXP-004 | High | Financial | Expense date renders as Invalid Date | Still present |
| 8 | EVR-EXP-017 | High | Financial / Project | Project expenses tab stays empty | Still present |
| 9 | EVR-EXP-023 | High | Overview | Finance cards stay at zero on first project load | Still present |
| 10 | EVR-EXP-027 | Medium | Financial | Invoice number is stored as `0` | Still present |
| 11 | EVR-EXP-029 | Medium | Activity log | Claims, receipts, expenses, and approvals are missing | Still present |
| 12 | EVR-EXP-026 | Medium | Dashboard | Created projects are missing from the current-projects strip | Still present |
| 13 | EVR-EXP-030 | Medium | Dashboard | Latest updates feed stays empty | Still present |
| 14 | EVR-EXP-021 | Medium | Team | Add-member form is prefilled with the current user's email and password | Still present |
| 15 | EVR-EXP-031 | Low | Team | Form stays on "جارٍ الحفظ" after a successful add | Observed once |

| Severity | Count |
|---|---|
| High | 9 |
| Medium | 5 |
| Low | 1 |

---

## High

### 1. EVR-EXP-015 — Task create rejects the selected engineer as inactive, with no message

- **Module:** Tasks
- **Status:** Still present
- **Steps:**
  1. Open Tasks, then New task.
  2. Select project `QA-EXPLORATION-DEC10-001`.
  3. Enter `QA-EXPLORATION-DEC10-TASK-001` and check `م. أحمد حسن`.
  4. Save.
- **Actual result:** `POST /v1/tasks` returns 422: `المهندس غير صالح أو غير نشط: م. أحمد حسن`. The form shows no message and stays open. The same engineer can be selected as the responsible engineer when the project is created.
- **Expected result:** An engineer offered in the list is accepted, or the form shows why the save was rejected.
- **Impact:** A new project cannot receive tasks through the engineer list shown on the form.
- **Evidence:**

![EVR-EXP-015](evidence/EVR-EXP-015.png)

### 2. EVR-EXP-016 — Selected engineers do not match the data that is submitted

- **Module:** Tasks
- **Status:** Still present
- **Steps:**
  1. On a new task for `QA-EXPLORATION-DEC10-001`, leave only `م. عمر محمود` checked.
  2. Save.
  3. Compare the checked engineers with the submitted payload.
- **Actual result:** The screen showed only Omar checked, but the request sent `assignee: "م. أحمد حسن"` and `assignees: ["م. أحمد حسن","م. عمر محمود"]`.
- **Expected result:** The submitted engineers match the engineers currently checked.
- **Impact:** Changing the selection does not change what is saved.
- **Evidence:**

![EVR-EXP-016](evidence/EVR-EXP-016.png)

### 3. EVR-EXP-020 — Newly added engineers do not appear in the task assignment list

- **Module:** Team and Tasks
- **Status:** Still present
- **Steps:**
  1. Add an engineer from Team.
  2. Confirm the member appears in the members table.
  3. Open New task and read the responsible engineers list.
- **Actual result:** The list still contains only `م. أحمد حسن`, `م. سارة علي`, and `م. عمر محمود`. `QA Dec10 Engineer` and `QA Dec10 Manager` are absent.
- **Expected result:** Engineers on the team roster are available for assignment.
- **Impact:** People added by the project owner cannot be assigned work.
- **Evidence:**

![EVR-EXP-020](evidence/EVR-EXP-020.png)

### 4. EVR-EXP-018 — Inspection task and template lists stay empty

- **Module:** Inspections
- **Status:** Still present
- **Steps:**
  1. Open Inspections, then Create inspection.
  2. Select project `QA-EXPLORATION-DEC10-001`.
  3. Open the task list and the inspection template list.
- **Actual result:** Task stays on "اختر المهمة", and the template stays on "اختر نموذج الاستلام". Selecting the project does not fill either list.
- **Expected result:** Available templates are listed, and the project's tasks appear when any exist.
- **Impact:** A new inspection cannot be started from the form.
- **Evidence:**

![EVR-EXP-018](evidence/EVR-EXP-018.png)

### 5. EVR-EXP-024 — Saving a new document revision returns VERSION_CONFLICT

- **Module:** Documents
- **Status:** Confirmed. Rechecking it needs another file upload.
- **Steps:**
  1. Open Documents.
  2. On `QA-EXPLORATION-DOC-001`, click New revision.
  3. Set the revision to `B`, upload a file, and save.
- **Actual result:** The upload succeeded and returned `fileId`. Save returned 409 `VERSION_CONFLICT` with `Data was updated. Reload and try again.` The card stayed on Rev. A.
- **Expected result:** The new revision is saved, or the form refreshes its version and asks the user to retry.
- **Impact:** A completed upload may fail to become a new revision.
- **Evidence:**

![EVR-EXP-024](evidence/EVR-EXP-024.png)

### 6. EVR-EXP-028 — Preview of the uploaded image is broken

- **Module:** Documents
- **Status:** Still present
- **Steps:**
  1. Open Documents.
  2. Click preview on `QA-EXPLORATION-DEC10-DOC-001`.
- **Actual result:** The file opens as `image/png` and does not render. The first bytes are `0D 0A 89 50 4E 47 0D 0A 1A 0A` instead of `89 50 4E 47 0D 0A 1A 0A`.
- **Expected result:** Preview returns the same bytes as the uploaded file.
- **Impact:** Uploaded site photos cannot be reviewed.
- **Evidence:**

![EVR-EXP-028](evidence/EVR-EXP-028.png)

### 7. EVR-EXP-004 — A newly saved expense date renders as Invalid Date

- **Module:** Financial
- **Status:** Still present
- **Steps:**
  1. Create an expense dated `2026-12-10` on `QA-EXPLORATION-DEC10-001`.
  2. Open Financial and find EXP-013 on page 2.
  3. Read the date column.
- **Actual result:** The screen shows Invalid Date. The stored value is `"date":"0000-00-00"`. The same zero date was stored for EXP-009 through EXP-012.
- **Expected result:** The date entered on create is stored and displayed correctly.
- **Impact:** Expense order cannot be audited from the register.
- **Evidence:**

![EVR-EXP-004](evidence/EVR-EXP-004.png)

### 8. EVR-EXP-017 — The project expenses tab stays empty

- **Module:** Financial and project details
- **Status:** Still present
- **Steps:**
  1. Create expense EXP-013 on `QA-EXPLORATION-DEC10-001`.
  2. Confirm it exists in the financial register.
  3. Open the expenses tab inside the project.
- **Actual result:** On `QA-EXPLORATION-PROJECTS-001`, the tab shows "لا توجد مصروفات مسجلة" and the totals stay 0 / 0 / 0 / 0, while EXP-009 and EXP-010 for that project exist in the financial register. The same empty tab was observed earlier for expenses created on `QA-EXPLORATION-DEC10-001`.
- **Expected result:** Expenses that belong to the project appear on its expenses tab.
- **Impact:** Project cost cannot be managed from the project workspace.
- **Evidence:**

![EVR-EXP-017](evidence/EVR-EXP-017.png)

### 9. EVR-EXP-023 — Overview finance cards stay at zero when the project first opens

- **Module:** Project details
- **Status:** Still present
- **Steps:**
  1. Open the project URL so Overview loads first.
  2. Wait at least 4 seconds.
  3. Read approved cost, paid amount, unpaid expenses, and the amount due from the owner.
  4. Compare with the owner account.
- **Actual result:** Overview stays 0 / 0 / 0 / 0. The owner account shows approved 3,200, paid 3,200, and unpaid 0.
- **Expected result:** The cards show the same project figures on first load.
- **Impact:** The project home screen hides cost and the owner balance.
- **Evidence:**

![EVR-EXP-023](evidence/EVR-EXP-023.png)
- **Expected result:** The cards show the same project figures on first load.
- **Impact:** The project home screen hides cost and the owner balance.

---

## Medium

### 10. EVR-EXP-027 — Expense invoice number is stored and displayed as 0

- **Module:** Financial
- **Status:** Still present
- **Steps:**
  1. Create the expense with invoice number `QA-DEC10-INV-001`.
  2. Read EXP-013 from the register.
- **Actual result:** The number is stored as `"receipt":"0"`. The row shows `EXP-013 · QA Dec10 Supplier · 0`.
- **Expected result:** The invoice number entered on create is stored and displayed.
- **Impact:** An expense cannot be matched to the supplier invoice from the register.
- **Evidence:**

![EVR-EXP-027](evidence/EVR-EXP-027.png)

### 11. EVR-EXP-029 — Activity log omits claims, receipts, expenses, and approvals

- **Module:** Project details
- **Status:** Still present
- **Steps:**
  1. Create a claim, a receipt, a correction, and an expense, then approve and pay the expense, and upload and approve a document on `QA-EXPLORATION-DEC10-001`.
  2. Open the activity log.
- **Actual result:** The log contains only two entries: document `QA-EXPLORATION-DEC10-DOC-001` was added, and the project was created.
- **Expected result:** Financial actions and approvals appear in the log.
- **Impact:** The project audit trail is incomplete.
- **Evidence:**

![EVR-EXP-029](evidence/EVR-EXP-029.png)

### 12. EVR-EXP-026 — Current projects strip does not show projects that were created

- **Module:** Dashboard
- **Status:** Still present
- **Steps:**
  1. Open the dashboard.
  2. Read Current projects and the visible cards.
  3. Compare with the projects list.
- **Actual result:** The heading shows 8. The visible cards are Palm Villa, TEST project, amr project, and RECHECK Project 7268. `QA-EXPLORATION-DEC10-001` and `QA-EXPLORATION-PROJECTS-001` are absent, although they are in the projects list.
- **Expected result:** Projects included in the count appear in the strip, including newly created ones.
- **Impact:** A new project can look missing from the dashboard.
- **Evidence:**

![EVR-EXP-026](evidence/EVR-EXP-026.png)

### 13. EVR-EXP-030 — Latest updates on the dashboard stay empty

- **Module:** Dashboard
- **Status:** Still present
- **Steps:**
  1. Make updates on `QA-EXPLORATION-DEC10-001`.
  2. Open the dashboard and read Latest updates.
- **Actual result:** The section shows "سجل متصل بكل ما يحدث" with no activity rows.
- **Expected result:** Recent project actions appear in the list.
- **Impact:** Recent changes are not visible from the home screen.
- **Evidence:**

![EVR-EXP-030](evidence/EVR-EXP-030.png)

### 14. EVR-EXP-021 — Add-member form is prefilled with the current user's email and password

- **Module:** Team
- **Status:** Still present
- **Steps:**
  1. Open Team.
  2. Click Add member.
  3. Inspect the login email and the initial password before typing.
- **Actual result:** The email is filled with the signed-in admin email, and the initial password field is already filled.
- **Expected result:** The form opens empty.
- **Impact:** Session credentials appear on a form used to create another person, and saving without clearing them can target the wrong account.
- **Evidence:**

![EVR-EXP-021](evidence/EVR-EXP-021.png)

---

## Low

### 15. EVR-EXP-031 — Add-member form stays on "جارٍ الحفظ" after the member is created

- **Module:** Team
- **Status:** Observed once
- **Steps:**
  1. Open Add member.
  2. Create `QA Dec10 Manager`.
  3. Save and watch the form after the request succeeds.
- **Actual result:** The request returned 200. The form stayed on disabled "جارٍ الحفظ…". After reload, the member was present with the manager and engineer roles.
- **Expected result:** The form closes or returns to a saved state after success.
- **Impact:** The user cannot tell that the member was created without reloading.
- **Evidence:**

![EVR-EXP-031](evidence/EVR-EXP-031.png)
