# Architecture

## Page Structure (Next.js App Router)

```
/                  -> Dashboard (server component)
/resume/[id]       -> Editor (client component)
```

## Directory Layout

```
src/
├── app/             # Next.js App Router pages and layout
│   ├── layout.tsx
│   ├── page.tsx     # Dashboard
│   └── resume/[id]/
│       └── page.tsx # Editor
├── components/
│   ├── dashboard/   # Dashboard: resume grid, create/resume cards, dropdown menus
│   ├── editor/      # Editor side panel: ContentTab, EditSectionTab
│   ├── fields/      # FieldEditor (form inputs), FieldValueDisplay (preview)
│   ├── layouts/     # SingleColumnLayout, Shared (PersonalInfoHeader, SectionTitle, Separator)
│   ├── preview/     # ResumePreview with ResizeObserver page-splitting
│   ├── renderers/   # List, Grid, Cards, Timeline, Table, Tags + DynamicSectionRenderer
│   ├── sections/    # SectionForm, EntryForm, PersonalInfoForm
│   ├── shared/      # ThemeToggle
│   └── ui/          # Radix UI wrappers (accordion, dialog, select, tabs, etc.)
├── constants/       # Font options, zoom levels, A4 dimensions, proficiency levels, etc.
├── data/            # Mock data and section type definitions
├── hooks/           # useKeyboardShortcuts, useBeforeUnload, useTheme
├── lib/             # cn(), generateId(), formatDate()
├── store/           # Zustand store (resumes, currentResumeId, UI state, history)
└── types/           # TypeScript types (Resume, Section, Entry, Field, PersonalInfo, etc.)
```

## State Management (Zustand)

A single monolithic store holds all application state:
- **resumes:** Record of all resume objects
- **currentResumeId:** Active resume being edited
- **ui:** UI state (active tab, zoom, theme, dialogs)
- **history:** Undo/redo stack (max 50 snapshots)

Data flow is unidirectional: component → store action → Zustand update → React re-render.

## Design Patterns

| Pattern | Usage |
|---------|-------|
| **Component Composition** | UI primitives wrap Radix UI; section forms compose FieldEditor |
| **Dynamic Section/Field** | Sections are generic `{ fields, entries }` objects; section types are presets |
| **Strategy (Renderers)** | DynamicSectionRenderer dispatches to renderer by `renderer` property |
| **Observer** | ResumePreview uses ResizeObserver for page splitting |
| **Memento** | History stores full state snapshots for undo/redo |

## Data Flow

```
User Action
  → Component calls store action
    → Zustand updates state immutably
      → React re-renders all subscribers (editor + preview)
```

## Dark Mode

CSS custom properties (`hsl()` variables) with `.dark` class toggle. Persisted to localStorage with flash-prevention inline script in `<head>`.
