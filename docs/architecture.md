# Resume Builder v2 — Architecture & Documentation

## Overview

A client-side resume builder built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4. Users fill out form sections (contact, experience, education, skills, etc.) in a sidebar editor, see a live A4-sized preview, and export the resume as a PDF.

---

## Tech Stack

| Layer        | Technology                                |
| ------------ | ----------------------------------------- |
| Framework    | Next.js 15 (App Router, `"use client"`)   |
| UI Library   | React 19                                  |
| Language     | TypeScript 5 (strict mode)                |
| Styling      | Tailwind CSS v4 (via `@tailwindcss/postcss`) |
| State Mgmt   | React Context + `useState` (no external lib) |
| PDF Export   | `html2canvas` + `jsPDF`                   |
| Linting      | ESLint 9 with `eslint-config-next`        |
| Font         | Inter (system font)                       |

---

## Directory Structure

```
src/
├── app/
│   ├── globals.css            # Tailwind imports, global styles, scrollbar
│   ├── layout.tsx             # Root layout (<html>, <body>, metadata)
│   └── page.tsx               # Home page: <ResumeProvider> → Sidebar + Preview
├── components/
│   ├── Editor/
│   │   ├── Preview.tsx        # A4 preview canvas + zoom controls + PDF export button
│   │   ├── Sidebar.tsx        # Tabbed sidebar (10 tabs: Contact → Customize)
│   │   ├── customization/
│   │   │   └── CustomizationPanel.tsx  # Color, font, spacing, section visibility toggles
│   │   └── sections/
│   │       ├── ContactForm.tsx
│   │       ├── SummaryForm.tsx
│   │       ├── ExperienceForm.tsx
│   │       ├── EducationForm.tsx
│   │       ├── SkillsForm.tsx
│   │       ├── CertificationsForm.tsx
│   │       ├── LanguagesForm.tsx
│   │       ├── ProjectsForm.tsx
│   │       └── ReferencesForm.tsx
│   └── templates/
│       └── ClassicSingleColumn.tsx  # The only resume template
├── data/
│   └── resume.ts              # TypeScript interfaces + defaultResume object
└── lib/
    ├── ResumeProvider.tsx      # Context provider with all state setters
    ├── exportPdf.ts           # html2canvas → jsPDF export logic
    └── useResumeStore.ts      # Context definition + consumer hook
```

---

## Features

### ✅ Implemented (What Works)

- **Tabbed form editor** — 10 tabs: Contact, Summary, Experience, Education, Skills, Certifications, Languages, Projects, References, Customize
- **All CRUD operations** — Add, update, remove entries for every list-based section (experience, education, skills, etc.)
- **Dynamic bullet points** — Add/remove bullet items per experience and project entry
- **"Current" checkbox** — Marks experience as present, disables end date field
- **Live A4 preview** — Renders a full-page (794×1123px) preview of the resume with `ClassicSingleColumn` template
- **Zoom controls** — Zoom in/out of the preview (30%–100%)
- **PDF export** — Captures the preview via `html2canvas` (2x scale) and generates a multi-page A4 PDF via `jsPDF`
- **Customization panel:**
  - Primary color (color picker + hex input)
  - Font family (8 options: Inter, Arial, Helvetica, Georgia, Times New Roman, Courier New, Calibri, Segoe UI)
  - Font size (8–14pt, 0.5pt steps)
  - Section spacing (8–32px)
  - Page margin (20–80px)
  - Line height (1.0–2.0)
  - Per-section visibility toggles
- **Dark theme UI** — Dark gray sidebar + black preview background
- **TypeScript strict mode** — Full type safety across all components
- **ESLint** — Configured with Next.js core-web-vitals + TypeScript rules

### ❌ Not Implemented / Missing

| Item | Notes |
|------|-------|
| **Import resume (JSON)** | `importResume` exists in the store but **no UI** to trigger it (no file picker, no drag-and-drop) |
| **Export resume as JSON** | No export/save button for the data |
| **Multiple templates** | Only `ClassicSingleColumn` — no template switcher |
| **Profile image** | `showProfileImage` flag exists in types but **no image upload UI** and not rendered in template |
| **Rich text / WYSIWYG** | Summary is a plain `<textarea>` |
| **Auto-save / localStorage** | No persistence — all data resets on refresh |
| **Undo / Redo** | Not implemented |
| **Form validation** | No required-field validation or error states |
| **Date pickers** | Date fields are plain text inputs |
| **Proficiency dropdown** | Languages proficiency is a free-text field (not a dropdown) |
| **Description field** | `Experience.description` is typed but **not rendered** in the template (only bullets are shown); also **not editable** via the form UI |
| **Project URL / description** | `Project.url` and `Project.description` are typed but **not rendered** in the template; `description` is **not editable** in the form |
| **Certification URL** | `Certification.url` is typed but **not rendered** in the template and **not editable** in the form |
| **Multi-page pagination** | PDF export splits by A4 height, but there's no page-break logic in the preview itself |
| **Tests** | No test files or test framework configured |
| **CI/CD** | No GitHub Actions or pipeline config |
| **Mobile responsive** | Sidebar + preview layout assumes a wide screen |
| **i18n** | English only, hardcoded strings |
| **Section description header** | Experience form lacks a `description` textarea field (the typed field is not surfaced in the UI) |

---

## Data Model

All types are defined in `src/data/resume.ts`. The root type is `ResumeData`:

```
ResumeData
├── contact: Contact           (fullName, email, phone, location, linkedin, website)
├── summary: Summary           (content)
├── experience: Experience[]   (id, company, position, location, startDate, endDate, current, description, bullets)
├── education: Education[]     (id, institution, degree, field, startDate, endDate, gpa)
├── skills: Skill[]            (id, category, items)
├── certifications: Certification[] (id, name, issuer, date, url)
├── languages: Language[]      (id, name, proficiency)
├── projects: Project[]        (id, name, role, description, bullets, url, startDate, endDate)
├── references: Reference[]    (id, name, position, company, email, phone)
└── customization: ResumeCustomization
    ├── primaryColor, fontFamily, fontSize, sectionSpacing, pageMargin, lineHeight
    └── showSummary, showExperience, showEducation, showSkills, showCertifications,
        showLanguages, showProjects, showReferences, showProfileImage
```

---

## State Management

Built with **React Context + `useState`** (no Zustand/Redux).

- `ResumeContext` (`src/lib/useResumeStore.ts`) defines the shape: `{ resume, setContact, addExperience, ... }`
- `ResumeProvider` (`src/lib/ResumeProvider.tsx`) wraps `useState<ResumeData>` and exposes memoized `useCallback` setters
- `useResumeStore()` hook — shorthand for `useContext(ResumeContext)`

No persistence layer — state resets on page refresh.

---

## PDF Export Flow

```
User clicks "Download PDF"
  → Preview.tsx finds the [data-resume-preview] DOM element
  → exportPdf.ts:
      1. html2canvas renders the element to a canvas (2x scale, white bg)
      2. Canvas → PNG data URL
      3. jsPDF creates an A4 document
      4. Image is added; if taller than A4 height, additional pages are created
      5. PDF is saved as "{fullName}.pdf"
```

**Known limitation:** Multi-page export splits the single captured image across pages rather than rendering natural page breaks, so content may be cut mid-line.

---

## Template System

Currently only one template: `ClassicSingleColumn` (`src/components/templates/ClassicSingleColumn.tsx`).

- Renders using **inline styles** (not Tailwind) for accurate print/PDF output
- Fixed width: 794px (A4 width at 96dpi)
- All customization values (color, font, spacing, margins, section visibility) are applied via inline styles
- Sections conditionally render based on `customization.show*` flags and data availability
- The `scale` prop is applied via CSS `transform: scale()` for preview zoom

---

## Build & Run

```bash
npm install        # Install dependencies
npm run dev        # Start dev server on http://localhost:3000
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint
```

---

## Future Improvements (Unresolved Issues)

1. **localStorage auto-save** — Persist `ResumeData` to `localStorage` and rehydrate on load
2. **JSON import/export** — Add file picker UI for `importResume` and an export/download button for the data
3. **Multiple templates** — Extract template interface and add a template selector
4. **Profile image upload** — Add image input and render in template header
5. **Rich-text summary** — Replace `<textarea>` with a simple rich-text editor
6. **Multi-page preview** — Implement true page-break logic in the preview so it matches PDF output
7. **Form validation** — Mark required fields and show inline errors
8. **Description fields** — Surface `Experience.description` and `Project.description` in forms and template
9. **Tests** — Add Vitest/Jest + React Testing Library
10. **Better PDF export** — Use `jsPDF` HTML plugin or a print-based approach for cleaner pagination
