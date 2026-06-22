# Architecture

## High-Level Overview

The application follows a **page-based architecture** using Next.js 14+ App Router. The two primary pages are the Dashboard (/) and the Resume Editor (/resume/[id]). Both are client components that consume a shared Zustand store.

```
┌─────────────────────────────────────────────┐
│                 App Shell                    │
│          RootLayout (globals.css, font)      │
├──────────────────┬──────────────────────────┤
│   Dashboard      │     Resume Editor        │
│   / (page)       │     /resume/[id] (page)  │
│                  │                          │
│  ┌────────────┐  │  ┌────────┐ ┌─────────┐  │
│  │ Dashboard  │  │  │Content │ │Customiz.│  │
│  │ Component  │  │  │ Tab    │ │  Tab    │  │
│  └────────────┘  │  └────────┘ └─────────┘  │
│                  │  ┌──────────────────────┐ │
│                  │  │   Resume Preview     │ │
│                  │  └──────────────────────┘ │
├──────────────────┴──────────────────────────┤
│              Shared Components               │
│   ThemeToggle, UI primitives (button, etc.)  │
├─────────────────────────────────────────────┤
│              Zustand Store                   │
│        (resumes, ui, history)               │
└─────────────────────────────────────────────┘
```

## Component Tree

```
<RootLayout>
  <html>                          — Theme script, font loading
    <body>
      <Dashboard>                 — Page: /
        <CreateResumeCard>        — Opens template dialog
        <ResumeCard>              — Per resume grid card
          <DropdownMenu>          — Rename, duplicate, delete
        <ThemeToggle>
        <Dialog>                  — Template selection modal
        <Dialog>                  — Unsaved changes warning
      </Dashboard>

      <ResumeEditor>              — Page: /resume/[id]
        <header>                  — Title input, zoom, fullscreen, save
          <ThemeToggle>
        <Tabs>                    — Content / Customization tabs
          <ContentTab>            — Tab: Content
            <DndContext>
              <SortableContext>
                <SortableSection> — Per section (draggable)
                  <PersonalInfoForm | ExperienceForm | ...>
              </SortableContext>
            </DndContext>
            <Button>              — Add Section
            <Dialog>              — Add section modal
            <Dialog>              — Custom section modal
          </CustomizationTab>     — Tab: Customization
            Typography controls
            Layout controls
            Color pickers
            Style controls
            Toggle switches
        </ResumePreview>          — Preview panel (desktop sidebar)
          <ModernTemplate | ProfessionalTemplate | MinimalTemplate>
        <Dialog>                  — Mobile preview overlay
        <Dialog>                  — Fullscreen preview
        <Dialog>                  — Unsaved changes warning
      </ResumeEditor>
    </body>
  </html>
</RootLayout>
```

## Data Flow

```
User Action (e.g., typing in a form field)
       │
       ▼
Component calls store action (e.g., updateSectionData)
       │
       ▼
Zustand store updates state immutably
       │
       ├──► Resume state updated, unsavedChanges = true
       │
       ▼
React re-renders subscribers:
  ├── ContentTab (form reflects new value)
  └── ResumePreview (preview reflects new value)
```

Both the editor panel and the preview panel subscribe to the same Zustand store. Any mutation to resume data, section visibility, customization settings, or section ordering instantly propagates to both panels.

## State Management Flow

```
┌────────────────────────────────────────────────────┐
│                  Zustand Store                      │
│                                                    │
│  resumes: Resume[]          ──────── Resume CRUD   │
│  currentResumeId: string    ──────── Active resume  │
│  ui: UIState                ──────── UI controls   │
│  history: HistoryEntry[]    ──────── Undo stack    │
│  historyIndex: number       ──────── Current pos   │
│                                                    │
│  Actions:                                           │
│    createResume, deleteResume, renameResume,        │
│    duplicateResume, updateResume, updateSections,   │
│    updateSection, updateSectionData,                │
│    updateCustomization, addSection, removeSection,  │
│    reorderSections, duplicateSection,               │
│    setUI, markSaved, pushHistory, undo, redo        │
└────────────────────────────────────────────────────┘
```

The store uses a **single monolithic store** rather than slices, keeping the implementation simple. Derived data (e.g., `getCurrentResume`) is computed via a store getter.

## Routing Structure

| Route             | Page Component  | Purpose                      |
| ----------------- | --------------- | ---------------------------- |
| `/`               | `page.tsx`      | Dashboard — list of resumes  |
| `/resume/[id]`    | `page.tsx`      | Resume editor + preview      |

Navigation is handled through Next.js `<Link>` (implicit via `router.push`) and the browser back/forward buttons. The editor page reads `[id]` from `useParams()` and sets it as the `currentResumeId` in the store.

### Unsaved Changes Guard

When navigating away from the editor (back to dashboard), if there are unsaved changes, a confirmation dialog appears. The `useBeforeUnload` hook also prevents accidental tab closure.
