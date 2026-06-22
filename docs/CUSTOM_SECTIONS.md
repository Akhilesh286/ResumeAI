# Custom Sections

## Overview

Custom sections allow users to create arbitrary sections with user-defined fields, similar to built-in sections like Projects, Experience, etc.

## Architecture

Custom sections use a field-builder system. When creating a custom section, the user defines:

- **Section Title**: Display name for the section
- **Fields**: Individual fields with name and type

### Supported Field Types

| Type | Description | Storage |
|------|-------------|---------|
| Text | Single-line text input | `string` |
| Textarea | Multi-line text input | `string` |
| Date | Date picker | `string` |
| Checkbox | Boolean toggle | `boolean` |
| Number | Numeric input | `string` |
| Email | Email input | `string` |
| Phone | Phone input | `string` |
| Hyperlink | Label + URL pair | `HyperlinkValue` |
| List | Dynamic array of strings | `string[]` |

### Type Definitions

```typescript
type CustomFieldType = 'text' | 'textarea' | 'date' | 'checkbox' | 'number' | 'email' | 'phone' | 'hyperlink' | 'list';

interface CustomFieldDef {
  name: string;
  type: CustomFieldType;
}

interface HyperlinkValue {
  label: string;
  url: string;
}

interface CustomFieldEntry {
  id: string;
  title: string;
  fieldValues: Record<string, string | boolean | HyperlinkValue | string[]>;
}

interface CustomSection {
  id: string;
  sectionTitle: string;
  entries: CustomFieldEntry[];
  fields: CustomFieldDef[];
}
```

## Template Rendering

All three templates (Modern, Professional, Minimal) include a `CustomSectionRenderer` component that:

- Iterates over `data.entries`
- For each entry, renders `data.fields` using the field definitions
- Handles special types: hyperlink (clickable link), list (bulleted), checkbox (Yes/No)
- Falls back to `String(value)` for text-based types

## Field Builder UI

The custom section creation dialog (`content-tab.tsx`) provides:

- Section title input
- Dynamic field list with add/remove buttons
- Per-field name input and type selector dropdown
- Validation: requires at least one field and a title

## Files

- `src/components/sections/custom-section-form.tsx` - Form component for editing custom section entries
- `src/components/editor/content-tab.tsx` - Custom section creation dialog
- `src/types/index.ts` - Type definitions
