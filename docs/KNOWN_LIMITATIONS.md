# Known Limitations

## 1. No Backend / Persistence

The application is entirely frontend-only. All resume data is stored in-memory via a Zustand store. Currently:

- **No database** — Resumes are not persisted to any server or database.
- **No localStorage** — Resumes are not saved to the browser's localStorage or IndexedDB.
- **Page refresh loses data** — Refreshing the browser tab resets all state to the initial mock data.
- **Mock data seed** — On first load, three mock resumes are loaded into the store. Any changes made during the session are lost on refresh.

## 2. No Autosave

The "Save" button and `Ctrl+S` shortcut only flip a `unsavedChanges` flag to `false`:

- There is no actual persistence mechanism behind the save action.
- The save action does not write to disk, localStorage, or an API.
- The `markSaved()` action simply sets `ui.unsavedChanges = false`, which only affects the unsaved-changes navigation guard and the `beforeunload` dialog.

## 3. No PDF Generation

The application relies on the browser's native print functionality (`Ctrl+P` / `window.print()`) for PDF export:

- There is no client-side PDF generation library (e.g., jsPDF, PDF-lib, or @react-pdf/renderer).
- Print fidelity depends entirely on the browser's print engine and the CSS `@media print` styles.
- Results may vary across browsers (Chrome, Firefox, Safari).
- There is no "Export as PDF" button — users must use the browser's print dialog and select "Save as PDF".
- No control over PDF page breaks, margins, or header/footer content.

## 4. Image Upload Not Implemented

The `PersonalInfo` interface includes a `profileImage` field, and templates have conditional rendering for profile images (`<img src={data.profileImage} ... />`), but:

- There is no image upload mechanism (no file picker dialog integrated with the form).
- The `profileImage` field can only be populated by manually entering a URL.
- If a URL is provided, the image is displayed; otherwise, nothing renders.

## 5. Multi-Page Rendering Is Basic

The resume preview renders as a single continuous page:

- There is no automatic page-break logic for multi-page resumes.
- Content exceeding the A4 height will overflow visually rather than flowing to a second page.
- Template implementations do not use CSS `page-break-before`, `page-break-after`, or `page-break-inside` properties.
- For printing, the browser handles page breaks automatically, which may split sections awkwardly.

## 6. No History Auto-Push

The undo/redo system stores manual snapshots via `pushHistory()`:

- Mutations do not automatically call `pushHistory()` — it must be called explicitly before a mutation.
- Currently, undo/redo is primarily wired via keyboard shortcuts (Ctrl+Z/Ctrl+Shift+Z) rather than being tied to every store mutation.
- This means undo may not capture all user actions unless the component implementing the action also calls `pushHistory()`.

## 7. Limited Color Input

The color picker uses the native browser `<input type="color">`:

- No custom color palette or swatch selection.
- No color opacity/alpha channel support.
- No color format conversion (only hex input is supported).

## 8. No Data Validation

There is minimal data validation on form inputs:

- No field-level validation (email format, phone format, URL validation).
- No required field enforcement.
- No character limits or size constraints.
- react-hook-form and Zod are listed as dependencies but are not actively used for validation in the current implementation.

## 9. No Accessibility Audit

While Radix UI provides accessible primitives, the application has not undergone a comprehensive accessibility audit:

- Keyboard navigation through the editor may have gaps.
- Focus management after dialog open/close may not be fully handled.
- ARIA labels may be incomplete for some interactive elements.

## 10. Single-User Only

The application is designed for a single user on a single device:

- No multi-user support.
- No sharing or collaboration features.
- No user authentication or authorization.
