# Folder Structure

```
resume-builder/
├── docs/                          # Project documentation
│   ├── PROJECT_OVERVIEW.md
│   ├── ARCHITECTURE.md
│   ├── FOLDER_STRUCTURE.md
│   ├── STATE_MANAGEMENT.md
│   ├── ROUTING.md
│   ├── COMPONENTS.md
│   ├── DRAG_AND_DROP.md
│   ├── CUSTOMIZATION_SYSTEM.md
│   ├── TEMPLATE_SYSTEM.md
│   ├── RESPONSIVE_DESIGN.md
│   ├── KEYBOARD_SHORTCUTS.md
│   ├── KNOWN_LIMITATIONS.md
│   └── FUTURE_IMPROVEMENTS.md
│
├── public/                        # Static assets (favicon, images, etc.)
│
├── src/                           # Application source code
│   ├── app/                       # Next.js App Router pages
│   │   ├── layout.tsx             # Root layout (font, theme script, metadata)
│   │   ├── page.tsx               # Dashboard page (/)
│   │   ├── globals.css            # Global styles + Tailwind directives
│   │   └── resume/
│   │       └── [id]/
│   │           └── page.tsx       # Resume editor page (/resume/[id])
│   │
│   ├── components/                # React components
│   │   ├── customization/         # Customization tab panel
│   │   │   └── customization-tab.tsx
│   │   ├── dashboard/             # Dashboard page components
│   │   │   └── dashboard.tsx
│   │   ├── editor/                # Content tab (section editor)
│   │   │   └── content-tab.tsx
│   │   ├── preview/               # Preview panel
│   │   │   └── resume-preview.tsx
│   │   ├── sections/              # Per-section form components
│   │   │   ├── personal-info-form.tsx
│   │   │   ├── experience-form.tsx
│   │   │   ├── projects-form.tsx
│   │   │   ├── skills-form.tsx
│   │   │   ├── education-form.tsx
│   │   │   ├── languages-form.tsx
│   │   │   ├── certifications-form.tsx
│   │   │   ├── references-form.tsx
│   │   │   └── custom-section-form.tsx
│   │   ├── shared/                # Shared components
│   │   │   └── theme-toggle.tsx
│   │   ├── templates/             # Resume template renderers
│   │   │   ├── modern-template.tsx
│   │   │   ├── professional-template.tsx
│   │   │   └── minimal-template.tsx
│   │   └── ui/                    # Radix UI primitive wrappers
│   │       ├── accordion.tsx
│   │       ├── button.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── switch.tsx
│   │       ├── tabs.tsx
│   │       └── textarea.tsx
│   │
│   ├── constants/                 # Application constants
│   │   └── index.ts
│   ├── data/                      # Mock data
│   │   └── mockResumes.ts
│   ├── hooks/                     # Custom React hooks
│   │   └── index.ts
│   ├── lib/                       # Utility functions
│   │   └── utils.ts
│   ├── store/                     # Zustand store
│   │   └── index.ts
│   └── types/                     # TypeScript type definitions
│       └── index.ts
│
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Directory Descriptions

| Directory / File               | Purpose                                                      |
| ------------------------------ | ------------------------------------------------------------ |
| `src/app/`                     | Next.js App Router pages, layout, and global styles.         |
| `src/app/resume/[id]/`         | Dynamic route for the resume editor.                         |
| `src/components/customization/`| Customization tab UI: font, layout, color, style controls.   |
| `src/components/dashboard/`    | Dashboard page with resume cards and creation flow.          |
| `src/components/editor/`       | Content tab: sortable section list, forms, add-section flow. |
| `src/components/preview/`      | Preview panel that renders the selected template.            |
| `src/components/sections/`     | Individual form components for each resume section type.     |
| `src/components/shared/`       | Components used across multiple pages (ThemeToggle).         |
| `src/components/templates/`    | Renderer components for each resume design template.         |
| `src/components/ui/`           | Styled wrappers around Radix UI primitives.                  |
| `src/constants/`               | Shared constants: font options, zoom levels, section types, etc. |
| `src/data/`                    | Mock resume data for initial state and development.          |
| `src/hooks/`                   | Custom hooks: keyboard shortcuts, beforeunload, theme.       |
| `src/lib/`                     | Pure utility functions: classname merging, ID generation, date formatting. |
| `src/store/`                   | Zustand store definition with all state and actions.         |
| `src/types/`                   | TypeScript interfaces for Resume, sections, customization, etc. |
