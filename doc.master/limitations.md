# Limitations

## Data & Persistence
- **No persistence —** All data is in-memory; page refresh loses everything. No localStorage, IndexedDB, or backend storage.
- **Save is a no-op —** Save button and Ctrl+S only flip an `unsavedChanges` flag; nothing is persisted.
- **No data export/import —** No JSON, DOCX, or other format export/import support.
- **No autosave —** No periodic save or recovery mechanism after accidental navigation.

## Templates & Customization
- **Single layout only —** Only SingleColumnLayout exists; the Modern, Professional, and Minimal templates referenced in docs do not exist on disk.
- **Customization tab missing —** `src/components/customization/customization-tab.tsx` is referenced in docs but does not exist on disk. Font, layout, color, and style controls are not implemented.
- **Basic color controls —** Only native browser color picker; no palette, opacity, or color format conversion.
- **No image upload —** Profile image field accepts URLs only; no file picker integration.

## Rendering & Export
- **No PDF export —** Relies on browser print (Ctrl+P / `window.print()`); no dedicated PDF generation library (e.g., jsPDF, puppeteer).
- **Basic multi-page rendering —** Page splitting works but has no manual page break control and may split sections awkwardly.
- **No drag-and-drop in ContentTab —** Despite docs referencing drag-and-drop, sections display as a flat accordion without drag handles; @dnd-kit is not wired into the content tab.

## Form & Validation
- **Validation not active —** react-hook-form and Zod are dependencies but are not used. No field-level validation, required field enforcement, or format checking exists.
- **No field ordering controls —** Fields within a section cannot be reordered.

## History
- **Manual history pushes —** `pushHistory()` must be called explicitly; mutations do not automatically create undo snapshots.

## Accessibility
- **No comprehensive accessibility audit —** Focus management, ARIA labels, and keyboard navigation may be incomplete.

## Collaboration
- **Single-user only —** No authentication, multi-user support, or collaboration features.
- **No backend —** Entirely client-side with no API, database, or server logic.

## Codebase Drift
- **Old form component references —** Docs reference individual section forms (`experience-form.tsx`, `projects-form.tsx`) that do not exist; a generic SectionForm/EntryForm system is used instead.
- **Unused dependencies —** react-hook-form, @hookform/resolvers, and zod are installed but unused.
