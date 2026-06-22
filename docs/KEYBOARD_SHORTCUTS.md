# Keyboard Shortcuts

## Shortcut Table

| Shortcut                | Action                        | Scope                   |
| ----------------------- | ----------------------------- | ----------------------- |
| `Ctrl+Z` / `Cmd+Z`     | Undo                          | Global (editor page)    |
| `Ctrl+Shift+Z` / `Cmd+Shift+Z` | Redo                   | Global (editor page)    |
| `Ctrl+S` / `Cmd+S`     | Save (marks as saved)         | Global (editor page)    |
| `Ctrl+P` / `Cmd+P`     | Enter preview mode            | Global (editor page)    |
| `Escape`                | Close fullscreen/mobile/preview / Blur active input | Global |
| `Escape` (in input)     | Blur current input field       | Input/Textarea focused  |

## How Shortcuts Are Registered

All keyboard shortcuts are registered via a single `useKeyboardShortcuts` hook defined in `src/hooks/index.ts`.

### Registration Mechanism

```typescript
export function useKeyboardShortcuts() {
  const { undo, redo, markSaved, hasUnsavedChanges, setUI } = useResumeStore();

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // ... shortcut logic
  }, [undo, redo, markSaved, setUI]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
```

The hook:
1. Creates a memoized `handleKeyDown` callback with `useCallback`.
2. Adds a `keydown` event listener on `window` when the component mounts.
3. Removes the listener on unmount (cleanup).

The hook is called in the `ResumeEditor` component (`src/app/resume/[id]/page.tsx`):

```typescript
useKeyboardShortcuts();
```

## Priority Handling

### Input/Textarea Focus

When the user is typing in an `<input>` or `<textarea>`, most shortcuts are **suppressed** to allow normal text entry:

```typescript
if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
  // Only allow Escape (blur) and Ctrl+S (save) when in input
  if (e.key === 'Escape') {
    (e.target as HTMLElement).blur();
  }
  if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    markSaved();
  }
  return; // All other shortcuts ignored
}
```

This means:
- `Ctrl+Z` inside a text field performs native undo (text field undo), not the application's resume undo.
- `Escape` blurs the input field (returns focus to the page).
- `Ctrl+S` still saves even when in an input field.

### Global Shortcuts

When no input/textarea is focused, all shortcuts are active globally:

1. **Undo (`Ctrl+Z`)**: Calls `undo()` on the store to restore the previous history snapshot.
2. **Redo (`Ctrl+Shift+Z`)**: Calls `redo()` on the store to advance to the next history snapshot.
3. **Save (`Ctrl+S`)**: Calls `markSaved()` which sets `unsavedChanges = false`.
4. **Preview (`Ctrl+P`)**: Sets `isPreviewMode = true` in the UI state.
5. **Escape**: Closes all overlays by setting `isFullscreen`, `isPreviewMode`, and `isMobilePreview` to `false`.

### `hasUnsavedChanges` Usage

The `hasUnsavedChanges` function is destructured from the store but only used by the `useBeforeUnload` hook (not directly in the keyboard handler). The `markSaved` action simply sets the `unsavedChanges` flag to `false`, which affects the `beforeunload` guard and the unsaved changes dialog.

## BeforeUnload Hook

The `useBeforeUnload` hook (also in `src/hooks/index.ts`) provides an additional guard:

```typescript
export function useBeforeUnload() {
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (useResumeStore.getState().hasUnsavedChanges()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, []);
}
```

This triggers the browser's native "Leave site?" dialog when the user tries to close the tab or navigate away with unsaved changes.
