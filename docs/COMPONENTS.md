# Components

## Component Categories

| Category        | Directory                       | Description                                       |
| --------------- | ------------------------------- | ------------------------------------------------- |
| **Pages**       | `src/app/`                      | Next.js page components (entry points for routes) |
| **Dashboard**   | `src/components/dashboard/`     | Resume list, cards, create flow                   |
| **Editor**      | `src/components/editor/`        | Section list, drag-and-drop, form rendering       |
| **Templates**   | `src/components/templates/`     | Resume visual renderers                           |
| **Preview**     | `src/components/preview/`       | Preview panel wrapper                             |
| **Customization**| `src/components/customization/` | Customization controls panel                      |
| **Sections**    | `src/components/sections/`      | Per-section form components                       |
| **Shared**      | `src/components/shared/`        | Cross-page components (theme toggle)              |
| **UI Primitives**| `src/components/ui/`           | Styled Radix UI wrappers                          |

## Major Components

### `Dashboard` (`src/components/dashboard/dashboard.tsx`)
- **Purpose**: Main landing page displaying all user resumes in a grid.
- **Subcomponents**:
  - `CreateResumeCard` — Dashed-border card with "+" icon that opens the template selection dialog.
  - `ResumeCard` — Card for each existing resume with title, last-updated date, and a dropdown for rename/duplicate/delete.
- **State**: Reads `resumes` from Zustand store. Loads mock data on first render if store is empty.

### `ResumeEditor` (`src/app/resume/[id]/page.tsx`)
- **Purpose**: The full editor page with a toolbar, a side panel (tabs), and a preview area.
- **Layout**: Header toolbar → two-column layout (400px side panel + flex preview).
- **Toolbar**: Back button, title input, zoom controls, theme toggle, fullscreen button, mobile preview button (md:hidden), save button with Ctrl+S hint.
- **Dialogs**: Mobile preview (slide over), fullscreen preview (fixed overlay), unsaved changes guard.

### `ContentTab` (`src/components/editor/content-tab.tsx`)
- **Purpose**: Manages the list of resume sections with drag-and-drop reordering.
- **Subcomponents**:
  - `SortableSection` — A single section card with drag handle, visibility toggle, duplicate, delete, and the appropriate form renderer.
  - `AboutForm` — Inline textarea for about section content.
  - `createDefaultData(type)` — Factory function that returns empty data for each section type.
- **Modals**: "Add Section" dialog (grid of available types), "Custom Section" dialog (title + field names).

### `CustomizationTab` (`src/components/customization/customization-tab.tsx`)
- **Purpose**: Provides all resume appearance controls.
- **Sections**:
  - Typography: Font family select, font size slider, line height select.
  - Layout: Section spacing slider, page margins slider, resume width select, header alignment select.
  - Colors: Primary and secondary color pickers (native `<input type="color">` + text input).
  - Style: Section title style select, divider style select, border radius slider.
  - Toggles: Show icons, show dates, show section separators switches.

### `ResumePreview` (`src/components/preview/resume-preview.tsx`)
- **Purpose**: Routes to the correct template component based on `resume.templateId`.
- **Behavior**: Looks up `resume.templateId` in the component map (`{ modern, professional, minimal }`) and renders the matching template.
- **Edge case**: Returns `null` if template ID is unknown.

### `ThemeToggle` (`src/components/shared/theme-toggle.tsx`)
- **Purpose**: Light/dark mode toggle button.
- **Behavior**: Uses the `useTheme` hook to toggle and persist theme via `localStorage`.

### Templates (`src/components/templates/`)

| Component            | Layout            | Description                                     |
| -------------------- | ----------------- | ----------------------------------------------- |
| `ModernTemplate`     | Two-column        | Left sidebar (colored) for personal info + sidebar sections; main content area for experience, projects, about |
| `ProfessionalTemplate` | Single-column   | Traditional single-column layout with section headers and separators |
| `MinimalTemplate`    | Single-column     | Minimalist design with light fonts, thin separators, lots of whitespace |

### UI Primitives (`src/components/ui/`)

All are thin wrappers around Radix UI primitives with Tailwind styling:

| Component         | Radix Primitive       |
| ----------------- | --------------------- |
| `accordion.tsx`   | `@radix-ui/react-accordion` |
| `button.tsx`      | `@radix-ui/react-slot` (via class-variance-authority) |
| `dialog.tsx`      | `@radix-ui/react-dialog` |
| `dropdown-menu.tsx` | `@radix-ui/react-dropdown-menu` |
| `input.tsx`       | Native input (styled) |
| `label.tsx`       | `@radix-ui/react-label` |
| `select.tsx`      | `@radix-ui/react-select` |
| `separator.tsx`   | `@radix-ui/react-separator` |
| `switch.tsx`      | `@radix-ui/react-switch` |
| `tabs.tsx`        | `@radix-ui/react-tabs` |
| `textarea.tsx`    | Native textarea (styled) |

### Section Forms (`src/components/sections/`)

Each section type has a dedicated form component:

- `PersonalInfoForm` — Full name, job title, email, phone, location, portfolio, github, linkedin, website, summary
- `ExperienceForm` — Company, role, location, dates, currently working, description, bullet points
- `ProjectsForm` — Project name, description, tech stack, URLs, dates, highlights
- `SkillsForm` — Skill categories with title + skill list
- `EducationForm` — Institution, degree, location, dates, description
- `LanguagesForm` — Language + proficiency pairs
- `CertificationsForm` — Title, issuer, date, credential URL
- `ReferencesForm` — Name, company, role, contact
- `CustomSectionForm` — Dynamic form based on `fieldNames` array

## Component Hierarchy (Editor Page)

```
ResumeEditor
├── Header (toolbar)
│   ├── BackButton
│   ├── TitleInput
│   ├── ZoomControls
│   ├── ThemeToggle
│   ├── FullscreenButton
│   └── SaveButton
├── SidePanel (400px)
│   └── Tabs (Content | Customization)
│       ├── ContentTab
│       │   ├── DndContext > SortableContext
│       │   │   └── SortableSection (×N)
│       │   │       ├── DragHandle
│       │   │       ├── VisibilityToggle
│       │   │       ├── DuplicateButton
│       │   │       ├── DeleteButton
│       │   │       └── SectionForm (one of PersonalInfoForm, etc.)
│       │   └── AddSectionButton
│       └── CustomizationTab
│           ├── TypographySection
│           ├── LayoutSection
│           ├── ColorsSection
│           ├── StyleSection
│           └── TogglesSection
├── PreviewPanel (desktop)
│   └── ResumePreview
│       └── TemplateComponent
└── Dialogs (MobilePreview, Fullscreen, UnsavedChanges)
```
