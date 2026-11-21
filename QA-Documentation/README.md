# QA Documentation Package — Alquds Project Management

**Application:** https://alquds.everonltd.com/ — Construction Project Management (bilingual AR/EN)
**Discovery session:** 15 Nov 2026 · read-only · role: Project Manager (SysAdmin + Finance)
**Mode:** DISCOVERY + TEST DESIGN ONLY — no business action was executed; every test case is **NOT RUN**.

> Note on file formats: Excel workbooks are provided as **UTF-8 CSV files** (open directly in Excel; Arabic preserved via BOM) because the environment has no spreadsheet library. Markdown twins contain the same data in readable form.

## Package Contents

| Folder | File | Contents |
|---|---|---|
| 00-Application-Overview | Application-Overview.md | Purpose, roles, workflows, dependencies, demo data |
| 00-Application-Overview | Application-Structure.md | Full structure tree + 9 form inventories |
| 01-Module-Inventory | Module-Feature-Inventory.md / .csv | 10 modules, 54 features with evidence classification |
| 02-User-Stories | User-Stories.md | 34 user stories, ~130 acceptance criteria |
| 03-Test-Scenarios | Test-Scenarios.md | 163 scenarios across P/N/B/U/F/I/S/E categories (128 UI + 35 contract-driven) |
| 04-Test-Cases | Detailed-Test-Cases.md / .csv | 128 detailed test cases, all NOT RUN |
| 05-Traceability | RTM.csv / RTM-Summary.md | Requirement→scenario→test-case mapping |
| 06-Requirements | Open-Questions.md | 35 open questions & requirement gaps (answered ones removed after API Contract v1.0) |
| 07-Risk-Assessment | QA-Risk-Assessment.md | Risk heat map, priorities, regression set (+ contract-driven additions) |
| 08-Discovery-Evidence | Discovery-Log.md | 26 pages inspected, dropdowns, assumptions, defect candidates, API contract evidence |

**Source documents:** `API-CONTRACT.md` (v1.0, 17 Nov 2026) — documented backend contract; its content is tagged **[DOCUMENTED]** and adds 35 test cases.

## Progress Tracker

| Module | Discovery | User Stories | Scenarios | Test Cases | RTM | Status |
|---|---|---|---|---|---|---|
| M01 Dashboard | Completed | Completed | Completed | Completed | Completed | Ready for Review |
| M02 Projects | Completed | Completed | Completed | Completed | Completed | Ready for Review |
| M03 Tasks | Completed | Completed | Completed | Completed | Completed | Ready for Review |
| M04 Inspections | Completed (UI) | Completed | Completed | Completed | Completed | Ready for Review — round lifecycle documented in contract §11 |
| M05 Documents & Drawings | Completed (UI) | Completed | Completed | Completed | Completed | Ready for Review — registry columns unknown (OQ-015) |
| M06 Financial | Completed (UI) | Completed | Completed | Completed | Completed | Ready for Review — approval flows not executed by policy |
| M07 Owner Account | Completed (UI) | Completed | Completed | Completed | Completed | Ready for Review — figure formulas pending spec (OQ-021) |
| M08 Templates & Procedures | Completed | Completed | Completed | Completed | Completed | Ready for Review |
| M09 Team & Access | Completed | Completed | Completed | Completed | Completed | Ready for Review |
| M10 Global UI/Session | Partially Discovered | Completed | Completed | Completed | Completed | In Progress — login/logout & profile menu unknown (OQ-001/029) |
| M11 Auth & API | Documented (contract) | Completed | Completed | Completed | Completed | Ready for Review — OTP channel & rate limits pending (OQ-037) |

## Headline Numbers

- 11 modules · 79 features inventoried
- 41 user stories · ~171 acceptance criteria
- 163 test scenarios · 128 detailed test cases (all NOT RUN)
- Coverage types: Functional 49 · UI 18 · Security 19 · Negative 12 · Integration 22 · Boundary 7 · Error-handling 1 (per-case types in RTM.csv)
- 35 open questions (7 answered by API Contract v1.0 were removed from the register; 5 flagged business-critical ❗)
- 9 defect candidates logged (5 UI-observed, 4 UI↔contract mismatches)

## Next Steps for the QA Team

1. Get answers to OQ-009 (remaining task transitions), OQ-020/023 (reversal & refund cascades), OQ-021 (financial formulas) and OQ-037/038 (OTP limits, upload limit) before executing the security/financial suites.
2. Execute the P0 regression set (25 cases listed in the risk assessment) in the authorized QA environment.
3. Re-run discovery with engineer-role and (if available) owner-role credentials to close restricted-view gaps.
4. Confirm real API base URLs per environment (OQ-042) to enable API/security execution.
