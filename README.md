# Assignment Portal — Student Assignment Dashboard

A responsive, dark-themed student-assignment management dashboard built with **React**, **Vite**, and **Tailwind CSS v4**. It supports two distinct roles—**Student** and **Admin (Professor)**—with strict per-user data isolation and persistent browser storage via `localStorage`.

---

## 1. Setup Steps

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### Install & Run Locally
```bash
# 1. Navigate to the project directory
cd student-assignment

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts
| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the local Vite dev server with HMR |
| `npm run build` | Creates the optimized production bundle in `dist/` |
| `npm run preview` | Serves the production build locally for verification |
| `npm run lint` | Runs ESLint across all `.js` and `.jsx` files |


---

## 2. Folder Structure

```text
student-assignment/
├── index.html                          # HTML shell with dark root class and page title
├── package.json                        # Dependencies and npm scripts
├── vite.config.js                      # Vite + React + Tailwind v4 plugin config
├── eslint.config.js                    # ESLint 10 + React Hooks rules
└── src/
    ├── main.jsx                        # React entry point
    ├── index.css                       # Tailwind v4 import and dark color-scheme base
    ├── App.jsx                         # Top-level state, data loading, role routing, toasts
    ├── data/
    │   └── seedData.js                 # Seeded users (2 admins, 5 students) & assignments
    ├── services/
    │   └── mockApi.js                  # Async localStorage-backed mock API & validation
    ├── utils/
    │   └── dateUtils.js                # Date formatting, due-date urgency, URL validation
    └── components/
        ├── auth/
        │   └── LoginView.jsx           # Role-filtered mock login profile selector
        ├── layout/
        │   └── Navbar.jsx              # Sticky header, role badge, user switcher, reset/logout
        ├── student/
        │   ├── StudentDashboard.jsx    # Overall progress card, filters, search, card grid
        │   ├── StudentAssignmentCard.jsx # Assignment card with Drive link & Step 1 action
        │   └── SubmissionConfirmModal.jsx # Step 2 final confirmation dialog
        ├── admin/
        │   ├── AdminDashboard.jsx      # Professor stats, search, CRUD modal orchestration
        │   ├── AdminAssignmentCard.jsx # Completion progress bar & student submission roster
        │   ├── AssignmentFormModal.jsx # Create/Edit form with All vs. Selected assignment
        │   └── DeleteConfirmModal.jsx  # Delete confirmation dialog
        ├── common/
        │   ├── EmptyState.jsx          # Reusable empty/no-results fallback with CTA
        │   ├── ErrorBanner.jsx         # Error alert with Retry and Reset Demo Data actions
        │   ├── LoadingSkeleton.jsx     # Pulse skeleton cards during initial fetch
        │   ├── Modal.jsx               # Accessible backdrop/Escape-key modal shell
        │   ├── ProgressBar.jsx         # Animated completion bar with percentage
        │   └── StatusBadge.jsx         # Submitted / Pending / Not Submitted status pills
        └── icons/
            └── Icons.jsx               # Lightweight inline SVG icon components
```

---

## 3. Component Architecture

### State & Data Flow (`App.jsx` → Dashboards)
`App.jsx` acts as the single application container:
- Loads initial assignments asynchronously via `fetchAssignments()` inside a cancellable `useEffect` and persists the active `currentUserId` in `localStorage`.
- Owns top-level mutation handlers (`handleMarkSubmitted`, `handleCreateAssignment`, `handleUpdateAssignment`, `handleDeleteAssignment`, `handleResetDemoData`), keeping the `assignments` array synchronized with `localStorage` and triggering status toasts.
- Renders `LoginView` when unauthenticated, or `Navbar` + role-specific dashboard (`AdminDashboard` or `StudentDashboard`) once a user is selected.

### Student Flow
1. **`StudentDashboard`** filters `assignments` down to items where `assignment.assignedTo.includes(currentUser.id)`, computes overall progress (`X of Y submitted`), and provides status tabs (`All`, `Pending`, `Submitted`) plus search.
2. **`StudentAssignmentCard`** presents the professor name, title, description, due-date badge (`Overdue`, `Due today`, `Due in Xd`, or `Due <date>`), external Drive link, and the Step 1 **"Yes, I have submitted"** button.
3. **`SubmissionConfirmModal`** handles Step 2 (**Final Submission Confirmation**) before invoking `onMarkSubmitted` to record `{ submitted: true, submittedAt }` for that student.

### Admin (Professor) Flow
1. **`AdminDashboard`** filters `assignments` strictly to `assignment.createdBy === currentUser.id`, summarizes aggregate counts (`Created`, `Submissions`, `Avg Rate`), and manages modal state for create, edit, and delete actions.
2. **`AdminAssignmentCard`** displays assignment metadata, Edit/Delete controls, a `ProgressBar` for class completion rate, and a collapsible **Student Submission Status** roster showing each assigned student's `Submitted` (with timestamp) or `Not Submitted` status.
3. **`AssignmentFormModal`** handles both creation and editing with client-side validation (required fields, `http://`/`https://` Drive URL check, and at least one student required when **Selected Students** is active).

---

## 4. Key Design Decisions

- **`localStorage` Mock API Layer (`src/services/mockApi.js`):** Rather than calling `localStorage` directly inside components, all reads/writes go through async service functions (`joineazy_assignments_v1` and `joineazy_current_user_v1`) with simulated latency and `try/catch` error wrapping. This exercises realistic loading skeletons and error-recovery UI (`ErrorBanner` with Retry & Reset) while making it straightforward to swap in a real backend later.
- **Strict Role & User Scoping:** Scoping is enforced both in the UI (`StudentDashboard` filters by `assignedTo`; `AdminDashboard` filters by `createdBy`) and in `mockApi.js` (`updateAssignment`, `deleteAssignment`, and `markAssignmentSubmitted` verify ownership/assignment membership before mutating storage).
- **Two-Step Submission Confirmation:** External Drive uploads happen outside the app, so accidental single-click submissions are prevented by requiring **"Yes, I have submitted"** → **"Final Submission Confirmation"** modal (with a Drive verification link) before changing status to `Submitted`.
- **Submission Map Keyed by Student ID:** Each assignment stores `submissions: { [studentId]: { submitted, submittedAt } }`, giving $O(1)$ lookup per student in both dashboards. When an admin edits an assignment and removes a student from `assignedTo`, `updateAssignment` prunes orphaned submission entries so completion metrics stay accurate.
- **Clean Modal Form State Reset:** `AssignmentFormModal` is conditionally mounted only when open and keyed by `editingAssignment?.id ?? 'new'`, avoiding `setState`-in-`useEffect` anti-patterns and ensuring fresh form state between Create and Edit sessions.
- **Dark-Slate Visual System & Zero Icon Dependencies:** Uses a cohesive dark slate palette (`slate-950` / `slate-900` / `slate-800`) paired with `color-scheme: dark` in `src/index.css` so native date pickers and scrollbars match the theme, plus self-contained inline SVG icons in `Icons.jsx` to keep bundle size small and dependency-free.

