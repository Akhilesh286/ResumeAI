# Hyperlink System

## Overview

Fields that represent URLs are rendered as clickable hyperlinks rather than raw URLs. This applies to both form inputs and template rendering.

## Affected Fields

### Personal Information
- Portfolio → "Portfolio"
- GitHub → "GitHub"
- LinkedIn → "LinkedIn"
- Website → "Website"
- Custom Links → user-defined label

### Projects
- GitHub URL → "GitHub"
- Live URL → "Live Site" / "Live"

### Certifications
- Credential URL → "View Credential"

### Custom Sections
- Hyperlink type fields → user-defined label

## Template Rendering

All templates use a `linkify` helper:

```tsx
const linkify = (url: string, label: string) => {
  const href = url.startsWith('http') ? url : `https://${url}`;
  return <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
};
```

- URLs without protocol are automatically prefixed with `https://`
- All links open in a new tab with `rel="noopener noreferrer"` for security
- The label text is displayed instead of the raw URL

## Accessibility

- Links have hover underline styling
- Color contrast follows the resume's primary color
- Links are focusable via keyboard navigation

## Print / PDF

Links use standard `<a>` tags which are preserved in print and PDF output.

## Storage

Hyperlink fields store a `{ label: string; url: string }` object.

## Files

- `src/components/templates/modern-template.tsx` - `linkify()` usage
- `src/components/templates/professional-template.tsx` - `linkify()` usage
- `src/components/templates/minimal-template.tsx` - `linkify()` usage
- `src/components/sections/personal-info-form.tsx` - Form input for hyperlinks
- `src/components/sections/custom-section-form.tsx` - Hyperlink field type handling
