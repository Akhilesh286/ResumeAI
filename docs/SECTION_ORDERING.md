# Section Ordering

## Overview

Section ordering is managed through the Customization tab using drag-and-drop.

## Location

The section order UI is in `CustomizationTab` (`src/components/customization/customization-tab.tsx`).

## Implementation

Uses `@dnd-kit/core` and `@dnd-kit/sortable` for drag-and-drop functionality.

### Configuration

- **PointerSensor**: 8px activation distance (prevents accidental drags)
- **KeyboardSensor**: keyboard accessible via sortableKeyboardCoordinates
- **Collision detection**: closestCenter

### SortableSectionItem

Each section is rendered as a row containing:
- `GripVertical` drag handle
- Section title (text only, no form controls)

### State Updates

On drag end, `reorderSections(fromIndex, toIndex)` is called on the Zustand store, which:
1. Splices the section from its old position
2. Inserts it at the new position
3. Re-indexes all `section.order` values
4. Updates the preview immediately

## Content Tab Changes

The Content tab no longer handles ordering. Its responsibilities are limited to:
- Expand/Collapse sections (via Accordion)
- Edit section content (forms)
- Hide/Show sections (eye icon)
- Delete sections (with confirmation)

## Files

- `src/components/customization/customization-tab.tsx` - Section order UI
- `src/components/editor/content-tab.tsx` - Content editing (no ordering)
