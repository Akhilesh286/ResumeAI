# State Management

The application uses **Zustand** (`create` from `zustand`) as its single state management library. All application state lives in one store defined at `src/store/index.ts`.

## Store Structure

```typescript
interface ResumeStore {
  // ── Data ──────────────────────────────────────────
  resumes: Resume[];
  currentResumeId: string | null;
  ui: UIState;
  history: HistoryEntry[];
  historyIndex: number;

  // ── Resume CRUD Actions ──────────────────────────
  setResumes(resumes: Resume[]): void;
  setCurrentResumeId(id: string | null): void;
  getCurrentResume(): Resume | undefined;
  createResume(title: string, templateId: TemplateId): string;
  deleteResume(id: string): void;
  renameResume(id: string, title: string): void;
  duplicateResume(id: string): void;

  // ── Resume Mutation Actions ──────────────────────
  updateResume(id: string, updates: Partial<Resume>): void;
  updateSections(sections: ResumeSection[]): void;
  updateSection(sectionId: string, updates: Partial<ResumeSection>): void;
  updateSectionData(sectionId: string, data: ResumeSection['data']): void;
  updateCustomization(updates: Partial<CustomizationSettings>): void;

  // ── Section Management ───────────────────────────
  addSection(section: ResumeSection): void;
  removeSection(sectionId: string): void;
  reorderSections(fromIndex: number, toIndex: number): void;
  duplicateSection(sectionId: string): void;

  // ── UI State ─────────────────────────────────────
  setUI(updates: Partial<UIState>): void;
  markSaved(): void;
  hasUnsavedChanges(): boolean;

  // ── History / Undo-Redo ──────────────────────────
  pushHistory(): void;
  undo(): void;
  redo(): void;
}
```

## Store Slices (Logical)

### 1. Resumes Slice (`resumes`, `currentResumeId`)

Holds the array of all resume objects and tracks which resume is currently open.

**Key actions:**
- `createResume(title, templateId)` — Generates a new `Resume` with empty sections, defaults from `DEFAULT_CUSTOMIZATION`, sets it as current.
- `deleteResume(id)` — Removes from array; clears `currentResumeId` if the deleted resume was active.
- `renameResume(id, title)` — Updates the title field.
- `duplicateResume(id)` — Deep copies a resume with a new ID and "(Copy)" suffix.

### 2. Current Resume Mutation Slice

All actions that modify the currently active resume.

**Key actions:**
- `updateResume(id, updates)` — Merges partial updates onto the resume and sets `updatedAt` to now.
- `updateSections(sections)` — Replaces the entire sections array.
- `updateSection(sectionId, updates)` — Merges partial updates onto a single section.
- `updateSectionData(sectionId, data)` — Replaces the data payload of a section.
- `updateCustomization(updates)` — Merges partial customization settings.
- `addSection(section)` — Appends a new section.
- `removeSection(sectionId)` — Filters out a section.
- `reorderSections(fromIndex, toIndex)` — Moves a section within the array and resets all `order` fields.
- `duplicateSection(sectionId)` — Deep copies a section, appends it after the original, sets "(Copy)" on title.

**Side effect:** All mutation actions set `ui.unsavedChanges = true` and update `updatedAt`.

### 3. UI State Slice (`ui`)

```typescript
interface UIState {
  activeTab: 'content' | 'customization';
  zoom: number;
  isFullscreen: boolean;
  isPreviewMode: boolean;
  isMobilePreview: boolean;
  collapsedSections: string[];
  unsavedChanges: boolean;
}
```

All UI-panel state (which tab is active, zoom level, dialog visibility, unsaved changes flag) lives here. Updated via `setUI(partial)`.

### 4. History Slice (`history`, `historyIndex`)

Implements undo/redo via a snapshot stack.

## History / Undo-Redo Implementation

The history system stores **deep copies** of the current resume at each snapshot point.

### `pushHistory()`
- Deep clones the current resume via `JSON.parse(JSON.stringify(resume))`.
- Trims any forward history (if the user undid and then made a new change).
- Pushes the snapshot onto the stack.
- Caps the stack at **50 entries** (oldest are shifted off).

### `undo()`
- Retrieves the entry at `history[historyIndex]`.
- Replaces the current resume with the stored deep copy.
- Decrements `historyIndex`.

### `redo()`
- Retrieves the entry at `history[historyIndex + 1]`.
- Replaces the current resume with the stored deep copy.
- Increments `historyIndex`.

**Important:** Undo/redo restores the full resume object, including customization and sections. The `id` field is preserved (the stored `id` is replaced with the current resume's `id` to avoid ID mismatch).

### When is history pushed?

`pushHistory()` must be called **manually** before making a change if that change should be undoable. Currently, the hooks that call `pushHistory` are set up via keyboard shortcuts (Ctrl+Z triggers undo, but pushHistory is not automatically called by every mutation). The pattern is:

1. User performs an action (e.g., editing a field, adding a section).
2. The component should call `pushHistory()` before applying the mutation.
3. The mutation applies via `updateSectionData`, `addSection`, etc.

In the current implementation, `pushHistory()` is exposed but not automatically wired into every mutation — meaning undo/redo works primarily through manual snapshots and the keyboard shortcut handler. The store does not auto-push history on mutation.

## Store Usage Pattern

Components subscribe to the store using Zustand selectors to avoid unnecessary re-renders:

```typescript
const zoom = useResumeStore((s) => s.ui.zoom);
const updateCustomization = useResumeStore((s) => s.updateCustomization);
```

The `getCurrentResume()` getter is a function (not a selector) and is called imperatively rather than subscribed to reactively.
