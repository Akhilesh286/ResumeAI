# Changelog

## 2026-06-22

### 1. Custom Section System Redesign

**What changed**: Replaced comma-separated field input with a proper field-builder UI.

**Why**: The previous approach was too limited — all fields were typed as `text` with no type selection.

**Files modified**:
- `src/components/editor/content-tab.tsx` - Custom section dialog now shows per-field name input + type selector
- `src/components/sections/custom-section-form.tsx` - FieldRenderer now uses AlertDialog for list item deletion

**Migration notes**: Custom sections created with the old comma-separated system still work. All fields default to `text` type as before.

### 2. Accordion Improvements

**What changed**: Sections in the Content tab are now collapsible accordions. Entry-level accordions already existed.

**Why**: Better UX for managing many sections — users can collapse sections they aren't editing.

**Files modified**:
- `src/components/editor/content-tab.tsx` - Sections wrapped in `Accordion` with collapsible triggers

### 3. Personal Information Improvements

**What changed**: Added "+ Custom Link" button (already existed, now fully functional).

**Why**: Users can add unlimited custom links (LinkedIn, GitHub, Portfolio, etc.)

**Files modified**: N/A (feature already existed)

### 4. Hyperlink Support

**What changed**: All URL fields render as clickable labels with `target="_blank" rel="noopener noreferrer"`.

**Why**: Better UX — users see labels instead of raw URLs.

**Files modified**: N/A (feature already existed in templates)

### 5. Global Delete Confirmation

**What changed**: All delete actions now require AlertDialog confirmation.

**Why**: Prevents accidental data loss.

**Files modified**:
- `src/components/dashboard/dashboard.tsx` - Resume deletion now has confirmation
- `src/components/editor/content-tab.tsx` - Section deletion has confirmation
- `src/components/sections/experience-form.tsx` - Bullet point deletion has confirmation
- `src/components/sections/custom-section-form.tsx` - List item deletion has confirmation

### 6. Section Reordering Moved to Customization Tab

**What changed**: Drag-and-drop reordering moved from Content tab to Customization tab.

**Why**: Content tab should focus on editing content, not ordering.

**Files modified**:
- `src/components/editor/content-tab.tsx` - Removed DndContext, SortableContext, useSortable
- `src/components/customization/customization-tab.tsx` - Added "Section Order" section with dnd-kit

### 7. Hide vs Delete Clarification

**What changed**: Eye icon toggles visibility (hidden in preview). Trash icon permanently deletes.

**Why**: Clear distinction between hiding and deleting.

**Files modified**: N/A (behavior already existed)

### 8. Dashboard Nested Button Fix

**What changed**: Replaced outer `<button>` with `<div role="button">` to fix nested button HTML error.

**Why**: `<button>` cannot contain nested `<button>` elements (invalid HTML).

**Files modified**:
- `src/components/dashboard/dashboard.tsx` - ResumeCard now uses `div[role="button"]`

### 9. UX Improvements

**What changed**: Added hover states and transitions where missing.

**Why**: Better visual feedback for interactive elements.

**Files modified**:
- `src/components/editor/content-tab.tsx` - Section accordions have hover and transition styles
- `src/components/customization/customization-tab.tsx` - Sortable items have hover and transition styles

### 10. Type Safety

**What changed**: Removed `any` type from ResumeCard component.

**Why**: Proper typing prevents runtime errors.

**Files modified**:
- `src/components/dashboard/dashboard.tsx` - Changed `resume: any` to `resume: Resume`
