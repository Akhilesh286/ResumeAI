# Drag and Drop

## Library

The project uses **dnd-kit** (`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`) for all drag-and-drop functionality.

## Implementation Details

Drag-and-drop is used exclusively for **reordering resume sections** within the ContentTab editor panel. There is no drag-to-preview, drag-from-palette, or cross-container dragging.

### Entry Point: `ContentTab` (`src/components/editor/content-tab.tsx`)

The `ContentTab` component wraps the section list in a `<DndContext>` and `<SortableContext>`:

```tsx
<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
  <SortableContext items={resume.sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
    {resume.sections.map((section) => (
      <SortableSection key={section.id} ... />
    ))}
  </SortableContext>
</DndContext>
```

### `handleDragEnd`

When a drag ends, the handler computes the old and new indices and calls `reorderSections(fromIndex, toIndex)` on the store:

```typescript
const handleDragEnd = (event: DragEndEvent) => {
  const { active, over } = event;
  if (!over || active.id === over.id) return;
  const oldIdx = resume.sections.findIndex(s => s.id === active.id);
  const newIdx = resume.sections.findIndex(s => s.id === over.id);
  if (oldIdx !== -1 && newIdx !== -1) {
    reorderSections(oldIdx, newIdx);
  }
};
```

### `SortableSection`

Each section is wrapped in the `useSortable` hook provided by `@dnd-kit/sortable`:

```typescript
const {
  attributes, listeners, setNodeRef, transform, transition, isDragging,
} = useSortable({ id: section.id });

const style = {
  transform: CSS.Transform.toString(transform),
  transition,
  opacity: isDragging ? 0.5 : 1,
};
```

- The `setNodeRef` is attached to the section container `div`.
- The drag handle is a `<button>` with `{...attributes} {...listeners}` attached.
- While dragging, the section becomes semi-transparent (`opacity: 0.5`).
- The `transform` and `transition` CSS properties provide smooth animated reordering.

## Sortable Context Usage

- **`SortableContext`** wraps the list of sortable items.
- `items` prop receives an array of section IDs (strings).
- `strategy={verticalListSortingStrategy}` ensures items only sort vertically (up/down), not into a grid.

## Section Reordering — Store Action

The `reorderSections` action in the Zustand store:

```typescript
reorderSections: (fromIndex, toIndex) => {
  const sections = [...resume.sections];
  const [moved] = sections.splice(fromIndex, 1);
  sections.splice(toIndex, 0, moved);
  const reordered = sections.map((s, i) => ({ ...s, order: i }));
  // updates store with reordered sections
};
```

Key behaviors:
- Mutates a copy of the sections array.
- Moves the section from `fromIndex` to `toIndex`.
- Recalculates all `order` properties to be sequential (0, 1, 2, ...).
- Sets `unsavedChanges = true` and updates `updatedAt`.

## Sensor Configuration

Sensors define what input methods can trigger a drag:

```typescript
const sensors = useSensors(
  useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
);
```

### PointerSensor
- `activationConstraint: { distance: 8 }` — The user must drag at least 8 pixels before the drag activates. This prevents accidental drags when clicking into form fields or buttons within the section header.

### KeyboardSensor
- `sortableKeyboardCoordinates` — Enables keyboard-based reordering via arrow keys for accessibility.
- Users can focus a drag handle and use Up/Down arrow keys to move the section.

## Visual Feedback

- **Drag handle** (`GripVertical` icon) with `cursor-grab` / `active:cursor-grabbing` classes.
- **During drag**: The active item has `opacity: 0.5` and the rest of the list animates to make space (handled by dnd-kit's SortableContext with `verticalListSortingStrategy`).
