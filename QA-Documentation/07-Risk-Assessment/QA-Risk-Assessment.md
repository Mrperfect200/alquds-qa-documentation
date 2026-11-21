# QA Risk Assessment — Alquds PM

Risk scoring: Impact × Likelihood (H/M/L). Priorities drive test-order planning for the QA environment.

---

## Risk Heat Map (by module)

| Rank | Module | Business Impact | Failure Likelihood | Overall Risk | Rationale |
|---|---|---|---|---|---|
| 1 | M06 Financial (expenses, approve/pay/reverse) | **H** — direct money movement | **H** — approval/reversal cascades, double-submission | **CRITICAL** | Wrong approvals corrupt project cost; reversal cascades are error-prone |
| 2 | M07 Owner Account (claims, payments, allocation) | **H** — owner receivables | **H** — allocation math, over-advance, corrections | **CRITICAL** | Payment allocation and correction flows define cash reconciliation |
| 3 | M09 Team & Access + RBAC | **H** — security & privacy | **M** — role enforcement unverified | **HIGH** | Finance scope explicitly promised in UI; enforcement unknown |
| 4 | M03 Tasks (status lifecycle, inspection gating) | **H** — operational core | **M** — transition rules undefined | **HIGH** | Task data feeds dashboard, %, invoices of work |
| 5 | M02 Projects (creation, activity templating) | **H** — foundational | **M** — per-floor generation logic | **HIGH** | Errors propagate to every downstream module |
| 6 | M04 Inspections | **M/H** — quality gate | **M** — round/approval semantics unknown | **HIGH** | Compliance gate for task closure |
| 7 | M05 Documents (upload security, versions) | **M** — records | **M** — file handling | **MEDIUM** | Upload abuse & versioning correctness |
| 8 | M08 Templates | **M** — configuration | **L/M** — edit-isolation rule | **MEDIUM** | Retro-editing risk to historical records |
| 9 | M01 Dashboard | **M** — visibility | **L** — derived counters | **MEDIUM** | Wrong KPIs mislead decisions |
| 10 | M10 Global UI (i18n, notifications, theme) | **L/M** | **M** — observed i18n gap | **MEDIUM** | Observed defect (EN mode content untranslated) |

## Priority Classification & Justification

### P0 — Critical (test first; release blockers)
- **Financial integrity (TC-FIN-001/002, TC-FIN-006, TC-OWN-001/004/005):** approved-cost rule and payment allocation math have direct monetary impact; a wrong figure misstates cash owed by/to owners.
- **RBAC / access control (TC-FIN-010, TC-OWN-010, TC-PRJ-014, TC-TSK-018, TC-UI-007):** the app promises scoped access ("engineer sees task docs, not owner account"); IDOR/BOLA and unauthenticated access must be verified before any release.
- **Project creation + activity templating (TC-PRJ-005/006/009):** projects are the root entity; bad creation data poisons tasks, inspections, and financials.
- **Task status & inspection gating (TC-TSK-009/010):** closure compliance is the app's core quality promise.

### P1 — High
- Expense payment/reversal flows; owner claim issuance/correction; reassignment propagation; notification reliability; inspection start flow and template isolation; attachments security; session expiry; export correctness.
- Justification: significant business impact, frequent use, cross-module dependencies.

### P2 — Medium
- Documents registry/versioning; template editing; dashboard counters; backups claims; i18n gap fix verification; boundary validations with clarified limits.
- Justification: supporting workflows; lower frequency; recoverable.

### P3 — Low
- Dark mode, language toggle shell, profile menu, responsive polish, source-PDF links.
- Justification: minor UI impact, no data risk.

## Top Risks Requiring Clarification Before Test Execution
1. Status transition matrix (tasks/projects) undefined → blocks negative workflow tests (OQ-009/005).
2. Financial figure formulas undefined (overdue, owner due) → blocks verification of the most critical numbers (OQ-021).
3. Permission matrix undefined → blocks all negative-access tests (OQ-002).
4. Inspection round lifecycle undefined → blocks quality-gate tests (OQ-013).
5. No login/logout discovered → session/security suite cannot start without credentials (OQ-001, OQ-029).

## Recommended Regression Set (P0-heavy, ~25 cases)
TC-PRJ-005, TC-PRJ-006, TC-PRJ-009, TC-TSK-002, TC-TSK-009, TC-TSK-010, TC-INS-002, TC-FIN-001, TC-FIN-002, TC-FIN-003, TC-FIN-004, TC-FIN-006, TC-FIN-010, TC-OWN-001, TC-OWN-004, TC-OWN-005, TC-OWN-010, TC-TM-002, TC-TM-006, TC-PRJ-014, TC-TSK-018, TC-UI-007, TC-TSK-015, TC-FIN-011, TC-OWN-006.

---

## Contract-driven risk additions (API Contract v1.0, 17 Nov 2026)

The original heat map reflects the UI-only discovery. The contract introduces a new critical surface (authentication) and formalizes rules that were previously unknown.

| Rank | Area | Business Impact | Failure Likelihood | Overall Risk | Rationale |
|---|---|---|---|---|---|
| 0 | M11 Authentication (OTP, reset, logout, rate limits) | **H** — gate to every module | **H** — new flow, OTP delivery, brute-force surface | **CRITICAL** | A broken or bypassable login exposes all financial data; OTP delivery is a new external dependency |
| 1 | Optimistic locking & version conflicts | **H** — data loss | **M/H** — concurrent finance edits | **CRITICAL** | Silent overwrite of approvals/payments would corrupt money figures |
| 2 | Role matrix enforcement (server-side) | **H** — privacy | **M** — matrix newly defined | **HIGH** | UI promises scoping; only server enforcement is real |
| 3 | Inspection lifecycle (submit/approve/return/reinspect) | **H** — compliance gate | **M** — multi-step state machine | **HIGH** | Task closure depends on an approved round |
| 4 | File upload security (blocklist, 15 MB) | **H** — malware/abuse | **M** — client-side-only checks are common | **HIGH** | Direct upload endpoint is publicly reachable |
| 5 | Financial reversals/credits (reason required) | **H** — money | **M** — cascades | **HIGH** | Reversal without audit breaks reconciliation |

### New P0 set (contract) — execute before release
TC-AUTH-001, TC-AUTH-002, TC-AUTH-003, TC-AUTH-004, TC-AUTH-005, TC-AUTH-010, TC-API-001, TC-API-003, TC-API-004, TC-INS-010, TC-DOC-011, TC-FIN-012, TC-TSK-020, TC-TSK-021.

### Regression additions
TC-AUTH-001, TC-AUTH-003, TC-AUTH-010, TC-API-001, TC-API-002, TC-API-003, TC-INS-008, TC-INS-009, TC-DOC-009, TC-FIN-013, TC-FIN-014, TC-TSK-019.
