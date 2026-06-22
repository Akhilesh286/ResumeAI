# Template System

## Architecture

Templates are React components that receive a `Resume` object and render it visually. The correct template is selected at runtime by the `ResumePreview` component based on `resume.templateId`.

```
ResumePreview
  │
  ├── resume.templateId === 'modern'      →  ModernTemplate
  ├── resume.templateId === 'professional' →  ProfessionalTemplate
  └── resume.templateId === 'minimal'     →  MinimalTemplate
```

## Template Interface

All templates share the same prop interface:

```typescript
interface TemplateProps {
  resume: Resume;
}
```

The `Resume` object contains everything needed to render:

- `sections` — Array of `ResumeSection`, each with `type`, `data`, `visible`, and `order`.
- `customization` — `CustomizationSettings` with font, color, layout, and style options.
- `templateId` — Identifies which template to use (though by the time the component is selected, this is already known).

## How Templates Consume Resume Data

### Section Filtering

Each template decides which sections to render and where:

| Template         | Layout Strategy                                           |
| ---------------- | --------------------------------------------------------- |
| **Modern**       | Two-column: sidebar (colored) renders personal-info, technical-skills, languages, education, certifications, references; main content renders about, experience, projects |
| **Professional** | Single-column: all visible sections rendered in order, with personal-info displayed as full-width header |
| **Minimal**      | Single-column: all visible sections rendered in order, with minimal styling |

### Visibility Check

Each template respects the `visible` flag on sections:

```typescript
const visibleSections = resume.sections.filter(s => s.visible);
```

Section-specific sub-renderers also guard against missing or empty data (e.g., `if (!data.entries?.length) return null`).

### Data Type Narrowing

Because `SectionData` is a discriminated union, templates narrow the type before access:

```typescript
if (section.data.type !== 'experience') return null;
return <ExperienceSection data={section.data.data.entries} ... />;
```

### Customization Application

Templates read `resume.customization` to apply user preferences:

- `fontFamily`, `fontSize`, `lineHeight` → root container styles
- `primaryColor` → accent elements (underlines, borders, bullet points)
- `secondaryColor` → body text, metadata
- `showIcons` → conditional icon rendering
- `showDates` → conditional date display
- `sectionTitleStyle` → heading rendering variant
- `dividerStyle` → horizontal rule CSS
- `showSectionSeparators` → separator visibility
- `headerAlignment` → text alignment of personal info
- `pageMargins` → container padding
- `sectionSpacing` → margin between sections
- `resumeWidth` → container width

## Available Templates

### 1. Modern (`modern-template.tsx`)
- **Layout**: Two-column with a colored sidebar (240px).
- **Sidebar content**: Personal info, skills, languages, education, certifications, references — all rendered with white/light text on the `primaryColor` background.
- **Main content**: About, experience, projects.
- **Distinctive**: Large profile image, colored sidebar, bold accent underlines.

### 2. Professional (`professional-template.tsx`)
- **Layout**: Single-column, traditional resume layout.
- **Content**: All sections rendered in order. Personal info is a full-width header with contact details inline.
- **Distinctive**: Clean layout with the `primaryColor` used for job titles and accent lines. Sections separated by horizontal rules. Two-column reference grid.

### 3. Minimal (`minimal-template.tsx`)
- **Layout**: Single-column with generous whitespace.
- **Content**: All sections rendered in order. Light font weights, thin separators, muted colors.
- **Distinctive**: Light font-weight headings, secondary color for all body text, `0.5px` thin separators, subtle styling.

## Adding New Templates

To add a new template:

1. **Create the component file** in `src/components/templates/`:
   ```tsx
   'use client';
   import { Resume } from '@/types';

   export default function NewTemplate({ resume }: { resume: Resume }) {
     // Render resume.sections using resume.customization
   }
   ```

2. **Register the template ID** in `src/types/index.ts`:
   ```typescript
   export type TemplateId = 'modern' | 'professional' | 'minimal' | 'new-template';
   ```

3. **Add the template** to the `ResumePreview` component map in `src/components/preview/resume-preview.tsx`:
   ```typescript
   import NewTemplate from '@/components/templates/new-template';

   const TemplateComponent = {
     modern: ModernTemplate,
     professional: ProfessionalTemplate,
     minimal: MinimalTemplate,
     'new-template': NewTemplate,
   }[resume.templateId];
   ```

4. **Add to the template picker** in the dashboard (`src/components/dashboard/dashboard.tsx`):
   ```typescript
   const TEMPLATES = [
     // ...existing templates...
     { id: 'new-template' as TemplateId, name: 'New Template', description: 'Description' },
   ];
   ```

5. **Update mock data** (optional) to include an example using the new template.

### Template Development Guidelines

- Templates should handle **all section types** (render something or return `null` for unsupported types).
- Templates must handle **empty/missing data** gracefully (null checks, optional chaining).
- Static SVG icons should be defined **inline** within the template file (no external dependencies).
- Use inline `style` for dynamic values (colors, fonts, spacing) — Tailwind classes cannot use runtime values.
- The root container **must** have `className="resume-page"` for print styles.
- Container `width` should be set to `customization.resumeWidth` with `minWidth: '210mm'`.
