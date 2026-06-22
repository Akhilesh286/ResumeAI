# Resume Builder — Project Overview

## Purpose

Resume Builder is a frontend-only, client-side web application that enables users to create, edit, customize, and preview professional resumes. It provides a drag-and-drop interface for organizing resume sections, real-time preview with multiple templates, and extensive typography/layout/color customization — all running entirely in the browser with no backend dependency.

## Tech Stack

| Category          | Technology                                     |
| ----------------- | ---------------------------------------------- |
| Framework         | Next.js 16.2.9 (App Router)                    |
| UI Library        | React 19.2.4                                   |
| Language          | TypeScript 5                                   |
| Styling           | Tailwind CSS 4                                 |
| State Management  | Zustand 5                                      |
| Drag & Drop       | dnd-kit (core, sortable, utilities)            |
| Component Primitives | Radix UI (tabs, dialog, select, switch, etc.) |
| Icons             | Lucide React                                   |
| Form Helpers      | react-hook-form, @hookform/resolvers, Zod      |
| Utility           | clsx, tailwind-merge (cn helper)               |
| Font              | Inter (via next/font)                          |

## Key Features

- **Dashboard** — List, rename, duplicate, and delete resumes from a grid layout.
- **Template Selection** — Choose from three templates (Modern, Professional, Minimal) when creating a new resume.
- **Modular Section Editor** — Add, remove, reorder, duplicate, and toggle visibility of resume sections (Personal Info, About, Experience, Projects, Skills, Education, Languages, Certifications, References, Custom).
- **Drag-and-Drop Reordering** — Sections within the editor can be rearranged via drag-and-drop (dnd-kit).
- **Rich Customization Panel** — Adjust font family, font size, line height, section spacing, page margins, resume width, header alignment, primary/secondary colors, section title style, divider style, border radius, and boolean toggles (icons, dates, section separators).
- **Real-Time Preview** — The editing panel and preview panel update simultaneously. Zoom in/out, fullscreen preview, and mobile preview dialog are supported.
- **Dark Mode** — Theme toggle with localStorage persistence and system preference detection.
- **Keyboard Shortcuts** — Ctrl+Z (undo), Ctrl+Shift+Z (redo), Ctrl+S (save), Ctrl+P (preview), Escape (close modals/preview).
- **History / Undo-Redo** — Zustand-based history stack (up to 50 entries) enabling undo and redo of all resume mutations.
- **Mock Data** — Three pre-seeded resumes demonstrate the application on first load.

## Design Decisions

1. **Frontend-Only Architecture** — All data lives in Zustand state and is initialized from a mock data file. No backend, API routes, or database are used. This keeps the project simple and deployable as a static site.
2. **Zustand over Redux** — Zustand was chosen for its minimal boilerplate, TypeScript-first ergonomics, and straightforward integration with the React component tree.
3. **dnd-kit for Drag-and-Drop** — dnd-kit provides accessible, flexible, and performant drag-and-drop primitives that work well with React 19 and support keyboard-based sorting.
4. **Radix UI Primitives** — Radix provides unstyled, accessible headless UI components (tabs, dialog, select, switch, etc.) that are styled via Tailwind, ensuring full design control and accessibility compliance.
5. **Template as a Component** — Each template (Modern, Professional, Minimal) is a React component that receives the full `Resume` object and renders it. This makes adding new templates straightforward — just create a new component and register it in the preview resolver.
6. **Deep Clone for History** — History snapshots use `JSON.parse(JSON.stringify(...))` for deep cloning. This is simple and effective for the data shapes involved, though it has performance implications for very large resumes.
7. **No PDF Library** — PDF export relies on the browser's native `Ctrl+P` / `window.print()`. This avoids adding a heavy client-side PDF library but means print fidelity depends on the browser's print engine.
