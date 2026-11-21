# API Contract — Binaa Project Management

Integration contract between the **current frontend** (`Binaa-Vue3-Frontend`) and the backend. Goal: same **UX/design**, same **business rules**, and production readiness without changing the user experience.

---

## 1) Platform overview

| Item | Description |
| --- | --- |
| Domain | Construction and fit-out projects from planning through handover |
| Language / layout | Arabic default (RTL) + English |
| Default currency | `EGP` |
| Roles | `admin` · `manager` · `finance` · `engineer` |
| Current storage (temporary) | `localStorage` — to be replaced by this API |

### Business module order

1. Team & permissions → 2. Templates → 3. Projects → 4. Documents → 5. Tasks → 6. Inspections → 7. Finance → 8. Dashboard (+ profile)

---

## 2) General conventions

### Base URL

```http
https://api.example.com/v1
```

### Authentication

```http
Authorization: Bearer <access_token>
```

- Session is created after: email + password + **6-digit OTP**.
- All business routes (except login and forgot-password flows) require a valid token.

### Format

- `Content-Type: application/json; charset=utf-8`
- Dates: `YYYY-MM-DD`
- Timestamps: ISO-8601 UTC (e.g. `2026-11-20T10:15:00Z`)
- IDs: `UUID` or fixed strings (e.g. `p1`) — prefer UUID in production.

### Optimistic locking

Every workspace mutation must send the current version:

```json
{
  "version": 42
}
```

| HTTP | Meaning |
| --- | --- |
| `409 Conflict` | Stale `version` — refetch workspace |
| `403 Forbidden` | Insufficient permission |
| `422 Unprocessable Entity` | Business rule violated |
| `401 Unauthorized` | Expired session or invalid token |

**Standard error body:**

```json
{
  "error": {
    "code": "VERSION_CONFLICT",
    "message": "Data was updated. Reload and try again.",
    "details": {}
  }
}
```

> The frontend today shows the Arabic equivalent of this message when `saveAction` detects a version mismatch.

### Workspace response (matches current frontend)

The UI calls `loadWorkspace()` and expects:

```json
{
  "version": 12,
  "user": {
    "name": "Project Manager",
    "email": "preview@example.test",
    "roles": ["admin", "manager", "finance"]
  },
  "members": [
    {
      "email": "engineer@example.test",
      "name": "Eng. Ahmed Hassan",
      "roles": ["engineer"]
    }
  ],
  "state": {
    "projects": [],
    "tasks": [],
    "documents": [],
    "inspections": [],
    "expenses": [],
    "charges": [],
    "receipts": [],
    "history": [],
    "templates": [],
    "stages": {},
    "sourceActivities": [],
    "sourceProcedures": []
  }
}
```

> **Integration tip:** Phase 1 can ship a single `GET /workspace` with this shape; split resources later without breaking the UI.

### Permission summary

| Operation | admin | manager | finance | engineer |
| --- | --- | --- | --- | --- |
| Project / task / document / template | ✓ | ✓ | — | — |
| Inspection on own task | ✓ | ✓ | — | ✓ (own task or project) |
| Record expense | ✓ | ✓ | ✓ | ✓ (assigned project) |
| Approve expense / full finance | ✓ | — | ✓ | — |
| Members / backups | ✓ | — | — | — |

---

## 3) Enumerations (stored values)

The UI persists **Arabic string literals** for statuses and labels. The API must return and accept these exact values (or the frontend must map them—prefer exact match for v1).

### Project status

`مخطط` (planned) · `نشط` (active) · `متوقف` (on hold) · `مكتمل` (completed) · `مؤرشف` (archived)

### Task status

`لم تبدأ` · `قيد التنفيذ` · `متوقفة` · `للمراجعة` · `مكتملة` · `ملغاة`

### Inspection status

`مسودة` · `للمراجعة` · `معتمد` · `مطلوب تصحيح`

### Expense status

`للمراجعة` · `معتمد` · `معكوس`

### Document status

`مسودة` · `معتمد` · `مستبدل`

### Inspection item response

`مطابق` · `غير مطابق` · `لا ينطبق`

### Owner charge kind

`عقد` (contract) · `إضافي` (variation)

---

## 4) Module 0 — Auth & profile

### `POST /auth/login`

Step 1: validate email + password; issue OTP.

**Request**

```json
{
  "email": "preview@example.test",
  "password": "Admin@1234",
  "rememberMe": true
}
```

**Response `200`**

```json
{
  "step": "otp_required",
  "email": "preview@example.test",
  "otpExpiresInSec": 600,
  "message": "Password verified. Enter the verification code."
}
```

### `POST /auth/login/verify-otp`

**Request**

```json
{
  "email": "preview@example.test",
  "otp": "566544",
  "rememberMe": true
}
```

**Response `200`**

```json
{
  "accessToken": "eyJ...",
  "expiresInSec": 86400,
  "user": {
    "name": "Project Manager",
    "email": "preview@example.test",
    "roles": ["admin", "manager", "finance"]
  }
}
```

### `POST /auth/forgot-password`

**Request:** `{ "email": "user@example.test" }`  
**Response `200`:** Always the same generic message (do not reveal whether the account exists).

### `POST /auth/reset-password`

**Request**

```json
{
  "email": "user@example.test",
  "otp": "123456",
  "newPassword": "NewPass@123"
}
```

**Response `200`:** `{ "ok": true }`

### `POST /auth/change-password` (authenticated)

**Request:** `currentPassword`, `newPassword`

### `POST /auth/logout`

**Response `204`**

### `GET /me` (profile)

**Response `200`**

```json
{
  "name": "Project Manager",
  "email": "preview@example.test",
  "roles": ["admin", "manager", "finance"],
  "stats": {
    "activeTasks": 6
  }
}
```

---

## 5) Module 1 — Workspace & backups

### `GET /workspace`

Full state + `version` + `user` + `members` (see §2).

### Gradual alternative (when ready)

| Route | Purpose |
| --- | --- |
| `GET /dashboard/summary` | Dashboard metrics |
| `GET /projects` | Project list |
| … | Other resources per module |

### `GET /backups` (admin)

**Response**

```json
{
  "backups": [
    {
      "key": "backups/41.json",
      "version": "41",
      "date": "2026-11-20T08:00:00Z"
    }
  ]
}
```

### `POST /backups/{key}/restore`

**Request:** `{ "version": 42 }`  
**Response:** Updated workspace + new `version`.

> Before each mutation the server should snapshot state (keep up to 30 backups), mirroring `saveAction` in `localStore.ts`.

---

## 6) Module 2 — Team & permissions

### `GET /members`

**Response**

```json
{
  "items": [
    {
      "email": "engineer@example.test",
      "name": "Eng. Ahmed Hassan",
      "roles": ["engineer"]
    }
  ]
}
```

> Local storage uses `roles` as a JSON string on members; API should return a **string array**.

### `PUT /members/{email}` (admin)

Create or update a member (email is the login key).

**Request**

```json
{
  "name": "Eng. Sara Ali",
  "roles": ["engineer"],
  "initialPassword": "Optional@123"
}
```

**Response `200`:** Updated member (never return password fields).

**Business rules**

- Display name must be unique among members (except when updating the same email).
- No invitation email in v1; members use the same app URL.
- Engineers see only their tasks and related documents — **no** owner financial ledger.

---

## 7) Module 3 — Templates & procedures

### `GET /templates/inspections`

Inspection / handover templates (sourced from PDF import).

**Item**

```json
{
  "id": "tpl-1",
  "page": 1,
  "title": "Handover checklist …",
  "version": 3,
  "items": ["Item 1", "Item 2"]
}
```

### `PATCH /templates/inspections/{id}` (admin)

**Request:** `{ "title": "...", "items": ["..."] }`  
**Response:** Template with incremented `version` — **does not** rewrite past inspections.

### `GET /templates/stages`

Activity stage map (`stages` from seed data: site prep, foundations, etc.).

### `PATCH /templates/stages/{stageName}` (admin)

**Request:** `{ "items": ["Activity 1", "Activity 2"] }`

### `GET /templates/sources`

**Response**

```json
{
  "sourceProcedures": ["Page 1 text", "..."],
  "sourceActivities": ["Page 1 text", "..."]
}
```

---

## 8) Module 4 — Projects

### `GET /projects`

List for cards and dashboard.

### `GET /projects/{id}`

Project detail and tabs (overview / tasks / …).

### `POST /projects`

**Request (abbreviated)**

```json
{
  "version": 12,
  "name": "Palm Villa — Fifth Settlement",
  "owner": "Ahmed Mansour",
  "phone": "01000000000",
  "email": "",
  "location": "New Cairo",
  "map": "",
  "lead": "Eng. Ahmed Hassan",
  "scope": "Construction and fit-out",
  "floors": 3,
  "area": 420,
  "start": "2026-10-01",
  "end": "2027-04-30",
  "contract": 1500000,
  "budget": 1200000,
  "currency": "EGP",
  "status": "نشط",
  "description": "...",
  "templates": ["الهيكل الإنشائي", "التشطيبات"]
}
```

**Response `201`**

```json
{
  "version": 13,
  "project": {
    "id": "p4",
    "code": "PRJ-2026-004",
    "name": "...",
    "status": "نشط"
  },
  "tasksGenerated": 87
}
```

**Rules**

- `end >= start`
- `code` generated as `PRJ-{YEAR}-{seq}`
- `templates` selects stage bundles and generates tasks (repeat floors for structural / building stages).

### `GET /projects/{id}/finance-summary`

Same semantics as `finance()` in the frontend:

```json
{
  "cost": 125000,
  "paid": 75000,
  "unpaid": 50000,
  "charged": 300000,
  "received": 200000,
  "balance": 100000,
  "extra": 0,
  "remaining": 1200000,
  "overdue": 0,
  "advance": 0
}
```

### `GET /projects/{id}/history`

Activity log (`history[]`).

---

## 9) Module 5 — Documents & drawings

### `GET /documents?projectId=&q=`

### `POST /documents`

**Request**

```json
{
  "version": 13,
  "project": "p1",
  "title": "Architectural drawing",
  "number": "A-101",
  "revision": "R2",
  "visibility": "عام",
  "task": null,
  "previous": null,
  "fileId": "file-uuid"
}
```

**Response:** Document with status `مسودة`.

### `POST /documents/{id}/approve`

Approves revision; prior approved doc with same `number` becomes `مستبدل`.

### `GET /files/{id}/download`

Download uploaded binary (replaces local `dataUrl` / `fileHref`).

### `POST /files/upload`

`multipart/form-data` — field `file`  
**Suggested limits:** 15 MB max; block `exe|html|js|sh|bat|svg`  
**Response**

```json
{
  "id": "file-uuid",
  "name": "drawing.pdf",
  "type": "application/pdf",
  "url": "/v1/files/file-uuid/download"
}
```

---

## 10) Module 6 — Tasks

### `GET /tasks?projectId=&status=&assignee=&q=`

### `POST /tasks`

**Request**

```json
{
  "version": 13,
  "project": "p1",
  "title": "Rebar delivery inspection",
  "stage": "الهيكل الإنشائي",
  "floor": "الدور الأول",
  "assignee": "Eng. Ahmed Hassan",
  "due": "2026-11-08",
  "priority": "متوسطة",
  "inspection": true,
  "description": ""
}
```

### `PATCH /tasks/{id}`

Manager updates: `assignee`, `due`, `priority`, `floor`, `stage`, permit fields (`authority`, `reference`, `submissionDate`, `requiredDocuments`, `followUp`, `procedureStatus`, `ownerConfirmation`, …).

### `PATCH /tasks/{id}/status`

**Request**

```json
{
  "version": 14,
  "status": "مكتملة",
  "reason": null
}
```

**Rules**

- `متوقفة` requires `reason`
- Engineers cannot jump to `مكتملة`; must go through `للمراجعة` (manager completes)
- Task with `inspection: true` cannot complete until the latest inspection is `معتمد`
- Task title containing issuance of drawings requires `ownerConfirmation`

### `POST /tasks/{id}/comments`

```json
{ "text": "Reviewed on site." }
```

### Task attachments

`POST /tasks/{id}/attachments` (multipart) — appends metadata + `history` entry.

---

## 11) Module 7 — Inspections & handover

### `GET /inspections?projectId=`

### `POST /inspections`

**Request**

```json
{
  "version": 14,
  "project": "p1",
  "task": "t1",
  "template": "tpl-5",
  "date": "2026-11-08",
  "location": "Site",
  "representative": "Owner",
  "drawing": "A-101-R2"
}
```

**Response:** Inspection `مسودة`, `round: 1`, `items[]` cloned from template.

### `PUT /inspections/{id}` (maps to `inspectionSave`)

Update items and header fields — only when `status === مسودة`.

**Item shape**

```json
{
  "title": "Rebar acceptance …",
  "response": "غير مطابق",
  "note": "",
  "action": "Re-supply",
  "responsible": "Contractor",
  "target": "2026-11-12",
  "resolved": false
}
```

### `POST /inspections/{id}/submit`

→ `للمراجعة` after validating all items.

### `POST /inspections/{id}/approve` (manager)

→ `معتمد` + `approval { name, email, date }`

### `POST /inspections/{id}/return` (manager)

**Request:** `{ "reason": "..." }` → `مطلوب تصحيح`

### `POST /inspections/{id}/reinspect`

New round `round++`; previous round retained.

### Inspection attachments

`POST /inspections/{id}/attachments` — **only** while `مسودة`.

---

## 12) Module 8 — Financial management

> Nav item visible to `admin` and `finance` only; recording an expense may still be allowed for manager/engineer on eligible projects.

### `GET /expenses?projectId=`

### `POST /expenses`

```json
{
  "version": 14,
  "project": "p1",
  "category": "مواد",
  "description": "Steel supply",
  "payee": "Steel Co.",
  "date": "2026-11-02",
  "amount": 125000,
  "paid": 75000,
  "method": "تحويل بنكي",
  "receipt": "INV-1024",
  "chargeable": false,
  "fileId": null
}
```

**Response:** `ref` e.g. `EXP-003`, `status: للمراجعة`

### `POST /expenses/{id}/approve` · `POST /expenses/{id}/reverse`

Reverse requires `reason` → status `معكوس`

### `POST /expenses/{id}/pay`

```json
{
  "amount": 50000,
  "method": "تحويل بنكي",
  "reference": "PAY-99"
}
```

### `POST /charges` (owner claim)

```json
{
  "project": "p1",
  "description": "Mobilization payment",
  "kind": "عقد",
  "amount": 300000,
  "date": "2026-10-01",
  "due": "2026-10-05",
  "expense": null
}
```

### `POST /charges/{id}/credit`

Credit note (negative amount linked via `creditFor`).

### `POST /receipts` (owner payment)

```json
{
  "project": "p1",
  "amount": 200000,
  "date": "2026-10-02",
  "method": "تحويل بنكي",
  "reference": "TRX-1001",
  "charge": "c1",
  "allocations": [{ "charge": "c1", "amount": 200000 }]
}
```

### `POST /receipts/{id}/reverse`

**Request:** `{ "reason": "..." }` → `reversed: true`

### `POST /receipts/{id}/refund`

Refund to owner with allocation adjustments.

### `GET /financial/export?projectId=`

CSV export for project expenses (same as UI).

---

## 13) Module 9 — Dashboard

### `GET /dashboard`

**Response**

```json
{
  "activeProjects": 2,
  "tasksInProgress": 2,
  "overdueTasks": 1,
  "pendingReview": 3,
  "projects": [],
  "attention": [],
  "taskDistribution": [],
  "recentHistory": []
}
```

Phase 1 may derive this client-side from `GET /workspace`; later add a dedicated endpoint.

---

## 14) Frontend bridge (current code)

### Replace `localStore.ts` calls

| Today (local) | Target (API) |
| --- | --- |
| `loadWorkspace()` | `GET /workspace` or `GET /me` + resources |
| `saveAction(type, data, version)` | REST per mapping below |
| `uploadLocalFile()` | `POST /files/upload` |
| `listBackups()` / `restoreBackup()` | `/backups` |
| `auth.ts` | `/auth/*` |

### `saveAction` → REST mapping

| Current `action` | Suggested HTTP |
| --- | --- |
| `project` | `POST /projects` |
| `task` | `POST /tasks` |
| `taskStatus` | `PATCH /tasks/{id}/status` |
| `taskUpdate` | `PATCH /tasks/{id}` |
| `comment` | `POST /tasks/{id}/comments` |
| `expense` | `POST /expenses` |
| `expenseApprove` / `expenseReverse` | `POST /expenses/{id}/approve` · `.../reverse` |
| `expensePay` | `POST /expenses/{id}/pay` |
| `charge` | `POST /charges` |
| `chargeCredit` | `POST /charges/{id}/credit` |
| `receipt` | `POST /receipts` |
| `receiptReverse` | `POST /receipts/{id}/reverse` |
| `receiptRefund` | `POST /receipts/{id}/refund` |
| `inspection` | `POST /inspections` |
| `inspectionSave` | `PUT /inspections/{id}` |
| `inspectionSubmit` | `POST /inspections/{id}/submit` |
| `inspectionApprove` | `POST /inspections/{id}/approve` |
| `inspectionReturn` | `POST /inspections/{id}/return` |
| `reinspect` | `POST /inspections/{id}/reinspect` |
| `document` | `POST /documents` |
| `documentApprove` | `POST /documents/{id}/approve` |
| `template` | `PATCH /templates/inspections/{id}` |
| `stageTemplate` | `PATCH /templates/stages/{name}` |
| `member` | `PUT /members/{email}` |

---

## 15) Integration phases

| Phase | Backend deliverable | Frontend |
| --- | --- | --- |
| **1** | Auth + `GET /workspace` + `version` | Swap `localStorage` for HTTP, same JSON |
| **2** | Projects, tasks, documents, files | Gradually replace `saveAction` |
| **3** | Inspections + attachments | Draft autosave |
| **4** | Full finance + exports | Enforce `finance` role |
| **5** | Backups, monitoring, production deploy | Server cutover |

---

## 16) Non-functional requirements (production)

- HTTPS only
- OTP via email/SMS (never return OTP in API responses in production)
- File storage: object store or disk with signed URLs
- Password hashing: PBKDF2 or bcrypt (frontend prototype uses PBKDF2 locally today)
- Audit: every mutation appends a `history` row
- CORS: frontend origin only
- Rate limits on `/auth/*` and OTP endpoints

---

## 17) Entity field reference

### Project

`id`, `code`, `name`, `owner`, `phone`, `email`, `location`, `map`, `lead`, `scope`, `floors`, `area`, `start`, `end`, `contract`, `budget`, `currency`, `status`, `description`, `color`

### Task

`id`, `project`, `title`, `stage`, `floor`, `assignee`, `status`, `due`, `priority`, `inspection`, `description`, `comments[]`, `attachments[]`, `reason?`, `completedAt?`, permit-related fields

### Inspection

`id`, `project`, `task`, `template`, `templateName`, `templateVersion`, `status`, `round`, `previous?`, `items[]`, `inspector`, `approval?`, `attachments[]`, `location`, `representative`, `date`, `drawing`

### Expense / Charge / Receipt

See seed data in `lib/domain.ts` and business logic in `src/localStore.ts`.

### History item

```json
{
  "id": "uuid",
  "project": "p1",
  "task": "t1",
  "text": "Assigned task to …",
  "user": "Project Manager",
  "date": "2026-11-20T10:00:00Z"
}
```

---

**Document version:** 1.0 — based on `Binaa-Vue3-Frontend` (app version `1.1.0`).  
**Audience:** Backend and frontend teams for integration before production deployment.