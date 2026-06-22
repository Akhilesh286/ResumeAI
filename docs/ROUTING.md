# Routing

## Route Definitions

| Route             | File                          | Type | Purpose                      |
| ----------------- | ----------------------------- | ---- | ---------------------------- |
| `/`               | `src/app/page.tsx`            | RSC  | Dashboard — list of resumes  |
| `/resume/[id]`    | `src/app/resume/[id]/page.tsx`| C   | Resume editor + preview      |

- `RSC` = React Server Component (no `'use client'` directive).
- `C` = Client Component (`'use client'` directive).

## Dynamic Routing for Editor

The route `/resume/[id]` uses Next.js's dynamic segment feature:

- `[id]` is a dynamic parameter that matches any value after `/resume/`.
- The editor page reads the parameter via `useParams()`:

```typescript
const params = useParams();
const id = params.id as string;
```

- It then finds the matching resume in the Zustand store:

```typescript
const resume = useResumeStore((s) => s.resumes.find(r => r.id === id));
```

- If no resume matches the `id`, a "Resume not found" fallback is displayed.
- The `currentResumeId` in the Zustand store is set via `useEffect` when the page loads:

```typescript
useEffect(() => {
  if (!resume) return;
  useResumeStore.getState().setCurrentResumeId(id);
}, [id, resume]);
```

## Navigation Flow

```
┌─────────────┐
│   /         │  Dashboard
│  Dashboard  │
│  Page       │
└──────┬──────┘
       │
       │ Click resume card
       │ router.push(`/resume/${id}`)
       ▼
┌──────────────────────────────┐
│   /resume/[id]               │  Editor
│  Resume Editor               │
│                              │
│  ┌────────┐  ┌────────────┐ │
│  │Content │  │ Customiz.  │ │
│  │ Tab    │  │ Tab        │ │
│  └────────┘  └────────────┘ │
│  ┌────────────────────────┐ │
│  │   Preview Panel        │ │
│  └────────────────────────┘ │
└──────────────────────────────┘
       │
       │ Click back arrow
       │ router.push('/')
       ▼
┌─────────────┐
│   /         │  Back to Dashboard
│  Dashboard  │
│  Page       │
└─────────────┘
```

### Navigation Guards

When navigating from the editor (`/resume/[id]`) back to the dashboard (`/`):

1. The handler checks `hasUnsavedChanges()`.
2. If there are unsaved changes, a dialog ("Unsaved Changes") appears with three options: Cancel, Discard, or Save.
3. Only after the user's choice does navigation proceed.

The `useBeforeUnload` hook also prevents accidental tab/window closure when unsaved changes exist.

### Navigation to New Resumes

When creating a new resume from the dashboard:

1. The user selects a template from the dialog.
2. `createResume()` creates a new resume and sets it as current.
3. `router.push(`/resume/${id}`)` navigates to the new editor.

### Unsaved Changes on Dashboard

If the user has unsaved changes (e.g., they navigated to the dashboard via the browser back button), the dashboard also shows an unsaved changes dialog before allowing navigation to a new editor.
