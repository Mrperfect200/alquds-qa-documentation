# Application Overview — Alquds Project Management

**Application URL:** https://alquds.everonltd.com/
**Session role used for discovery:** Project Manager (مدير المشاريع) — permissions observed: System Administrator + Finance (مسؤول النظام، مدير، المالية)
**Application type:** Bilingual (Arabic/English) single-page web application for construction project management
**Discovery date:** 15 November 2026
**Banner observed in UI:** "نسخة أولية تفاعلية · المشاريع الثلاثة الأولى والمهندسون بيانات توضيحية" — *Interactive preliminary version; the first three projects and engineers are illustrative data.* This indicates the environment is a preview/demo build with seeded sample data.

---

## 1. Application Purpose

The Alquds Project Management Application is a construction project management platform that covers the full lifecycle of residential construction projects **"from planning through handover"** (sidebar tagline). It enables a project manager to:

- Track multiple construction projects (villas, apartment finishing, residential buildings).
- Manage activities/tasks per construction stage (e.g., Excavation, Foundations, Structural, Finishing) and per floor/unit.
- Run repeatable inspection & handover rounds using imported inspection form templates.
- Keep a central, versioned repository of documents and drawings.
- Control project costs (expenses per supplier/invoice) and owner receivables (contract claims and collections).

## 2. User Roles Observed

| Role | Evidence | Notes |
|---|---|---|
| Project Manager (مدير المشاريع) | OBSERVED — logged-in session; permission badges "مسؤول النظام" + "المالية" | Full navigation visible: all modules accessible |
| Engineer (مهندس) | INFERRED — engineers (م. أحمد حسن, م. سارة علي, م. عمر محمود) are selectable as responsible engineers and in "add member" the "Engineer" role checkbox is default-checked | Engineers referenced across tasks; their own view NOT observed |
| Finance role (المالية) | OBSERVED as a role badge on current user and a permission checkbox in Add Member | Independent financial permission |
| System Administrator (مسؤول النظام) | OBSERVED as role badge and permission checkbox | — |
| Owner / Client (المالك) | INFERRED — project cards show owner name; documents have availability option "shareable with owner" | No owner-facing UI observed |

**Permission note (OBSERVED, on Team & Access page):** "Assigning an engineer to a task gives him access to the task and its dedicated documents, without the owner account statement" — i.e., task assignment implies scoped access; financial visibility is a separate permission.

## 3. Main Workflows (INFERRED from observed screens)

1. **Project setup:** Create Project (owner, engineer, dates, contract value, floors) → select activity templates → activities are repeated per floor ("ستُكرر أنشطة الهيكل والمباني لكل دور، وفق عدد الأدوار المدخل") → tasks generated per stage/floor.
2. **Execution:** Tasks are assigned to engineers → engineers progress tasks through a 7-state status lifecycle (لم تبدأ / قيد التنفيذ / متوقفة / للمراجعة / مكتملة / ملغاة) → tasks flagged "requires inspection" must have an inspection round completed and approved before closure.
3. **Inspection & handover:** Start inspection (project + task + template + location + date) → fill imported checklist items per round → approve.
4. **Document control:** Upload documents/drawings with classification, version, status (Draft/Submitted), availability; each version retained; one clear approval for current drawings.
5. **Cost control:** Record expense (supplier, amount, paid part) → approve (اعتماد) → approved expenses enter project cost → pay remaining (سداد) → reverse if needed (عكس).
6. **Owner receivables:** Contract value + claims (contract/additional) → register owner payments (bank transfer/cash/cheque/card) with allocation to claims → unallocated remainder becomes advance balance → overdue amounts tracked → statement printable as PDF.

## 4. Module Dependencies (INFERRED)

```
Templates & Procedures (activity templates, inspection templates)
        │
        ▼
Projects ──► Tasks (per stage/floor) ──► Inspections (rounds per task, template-based)
    │                │
    │                └──► Documents & Drawings (linked task option)
    │
    ├──► Financial (expenses per project; approved-only cost)
    │              │
    │              └──► Owner Account (claims/collections separate from expenses)
    │
    └──► Dashboard (aggregated KPIs from projects, tasks, inspections)
Team & Access (members/roles feed engineer dropdowns everywhere)
```

## 5. Currencies & Locales

- Currency: **EGP (ج.م)** only (project creation currency dropdown offers EGP only).
- Language: Arabic/English toggle; **partial i18n observed** — sidebar/topbar translate, but page content remained Arabic when English selected (UI defect candidate).
- Dates displayed in Arabic-Indic numerals (e.g., ٨ نوفمبر); date inputs use ISO format (2026-11-15).

## 6. Sample Data Observed (demo environment)

| Code | Project | Status | Owner | Engineer | Task completion |
|---|---|---|---|---|---|
| PRJ-2026-001 | فيلا النخيل — التجمع الخامس | نشط (Active) | أحمد منصور | م. أحمد حسن | 40% |
| PRJ-2026-002 | تشطيب شقة — مدينة نصر | نشط (Active) | منى عادل | م. سارة علي | 0% |
| PRJ-2026-003 | عمارة سكنية — الشروق | مخطط (Planned) | خالد إبراهيم | م. عمر محمود | 0% |

Members observed: مدير المشاريع (preview@example.test) — permissions: System Administrator, Finance.
