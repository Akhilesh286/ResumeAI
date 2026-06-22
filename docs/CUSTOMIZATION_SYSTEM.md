# Customization System

## Overview

The customization system allows users to control the visual appearance of their resume in real time. All customization settings are stored in the `CustomizationSettings` interface on each `Resume` object and updated via the `updateCustomization` Zustand action.

## Customization Settings

```typescript
interface CustomizationSettings {
  fontFamily: string;          // 'Inter' | 'Roboto' | 'Poppins'
  fontSize: number;            // 8–14 (step 0.5)
  lineHeight: number;          // 1.0, 1.15, 1.25, 1.35, 1.5, 1.75, 2.0
  sectionSpacing: number;      // 4–32px (step 2)
  pageMargins: number;         // 10–50px (step 2)
  primaryColor: string;        // Hex color (e.g., '#2563eb')
  secondaryColor: string;      // Hex color (e.g., '#64748b')
  resumeWidth: string;         // '210mm' | '190mm' | '230mm'
  headerAlignment: string;     // 'left' | 'center'
  sectionTitleStyle: string;   // 'underline' | 'border-left' | 'uppercase'
  borderRadius: number;        // 0–16px (step 1)
  dividerStyle: string;        // 'solid' | 'dashed' | 'dotted' | 'none'
  showIcons: boolean;          // Show inline icons in contact info
  showDates: boolean;          // Show date ranges on entries
  showSectionSeparators: boolean; // Show horizontal rules between sections
}
```

## Control Panel (`CustomizationTab`)

The customization panel is organized into five sections with `<Separator />` dividers:

### 1. Typography
| Control         | Type   | Values                                        |
| --------------- | ------ | --------------------------------------------- |
| Font Family     | Select | Inter, Roboto, Poppins                        |
| Font Size       | Slider | 8–14px (step 0.5)                             |
| Line Height     | Select | 1.0, 1.15, 1.25, 1.35, 1.5, 1.75, 2.0       |

### 2. Layout
| Control          | Type   | Values                                 |
| ---------------- | ------ | -------------------------------------- |
| Section Spacing  | Slider | 4–32px (step 2)                        |
| Page Margins     | Slider | 10–50px (step 2)                       |
| Resume Width     | Select | A4 (210mm), Narrow (190mm), Wide (230mm) |
| Header Alignment | Select | Left, Center                           |

### 3. Colors
| Control         | Type          | Description                          |
| --------------- | ------------- | ------------------------------------ |
| Primary Color   | Color picker + text input | Native `<input type="color">` + hex text field |
| Secondary Color | Color picker + text input | Same as primary                     |

The color picker uses the native browser `<input type="color">` which opens the OS color picker dialog. A companion text input allows manual hex entry.

### 4. Style
| Control             | Type   | Values                                   |
| ------------------- | ------ | ---------------------------------------- |
| Section Title Style | Select | Underline, Border Left, Uppercase        |
| Divider Style       | Select | Solid, Dashed, Dotted, None              |
| Border Radius       | Slider | 0–16px (step 1)                          |

### 5. Toggles
| Control               | Type   | Description                     |
| --------------------- | ------ | ------------------------------- |
| Show Icons            | Switch | Toggles icon visibility in templates |
| Show Dates            | Switch | Toggles date ranges on entries  |
| Show Section Separators | Switch | Toggles horizontal rules       |

## How Customization Affects Templates

Each template component receives the full `Resume` object and reads `resume.customization` to apply styles:

### Template Integration

```tsx
// Example from ProfessionalTemplate
export default function ProfessionalTemplate({ resume }: { resume: Resume }) {
  const { customization } = resume;
  return (
    <div style={{
      width: customization.resumeWidth,
      fontFamily: customization.fontFamily,
      fontSize: `${customization.fontSize}px`,
      lineHeight: customization.lineHeight,
      padding: `${customization.pageMargins}px`,
    }}>
      {/* Section rendering uses customization values */}
    </div>
  );
}
```

### Style Application Points

- **Font**: Applied via inline `style` on the root container (`fontFamily`, `fontSize`, `lineHeight`).
- **Colors**: `primaryColor` used for section title underlines/borders, bullet points, accent text. `secondaryColor` used for secondary text, descriptions.
- **Section Titles**: Rendered differently based on `sectionTitleStyle` (underline with primary color border, left border, or uppercase text).
- **Dividers**: `dividerStyle` controls CSS `border-top-style` between sections (solid/dashed/dotted/none).
- **Icons**: Conditional rendering of SVG icons next to contact info based on `showIcons`.
- **Dates**: Conditional rendering of date ranges based on `showDates`.
- **Spacing**: `sectionSpacing` applied as `margin-bottom` on section content; `pageMargins` as padding on the container.
- **Width**: `resumeWidth` controls the container width (typically A4-sized for print).
- **Header Alignment**: Sets `text-align` and flex `justify-content` on the personal info header.
- **Border Radius**: Applied sparingly; currently defined in settings but may extend to section cards in future.

## Real-Time Preview Updates

Because both the `CustomizationTab` and `ResumePreview` subscribe to the same Zustand store, every change to customization settings propagates instantly:

1. User drags a slider or selects a new font.
2. `updateCustomization({ fontSize: 12 })` is called.
3. Zustand updates the `resume.customization` object and sets `unsavedChanges = true`.
4. React re-renders the `ResumePreview` component with the new customization values.
5. The preview reflects the change immediately (no save or refresh needed).

## Constants

Font options, line heights, and font sizes are defined in `src/constants/index.ts`:

```typescript
export const FONT_OPTIONS = [
  { value: 'Inter', label: 'Inter' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Poppins', label: 'Poppins' },
] as const;

export const LINE_HEIGHTS = [1.0, 1.15, 1.25, 1.35, 1.5, 1.75, 2.0] as const;
export const FONT_SIZES = [9, 10, 11, 12, 13, 14] as const;
```

## Default Values

Defined as `DEFAULT_CUSTOMIZATION` in `src/types/index.ts`:

```typescript
export const DEFAULT_CUSTOMIZATION: CustomizationSettings = {
  fontFamily: 'Inter',
  fontSize: 11,
  lineHeight: 1.5,
  sectionSpacing: 16,
  pageMargins: 20,
  primaryColor: '#1a1a2e',
  secondaryColor: '#4a4a6a',
  resumeWidth: '210mm',
  headerAlignment: 'left',
  sectionTitleStyle: 'underline',
  borderRadius: 4,
  dividerStyle: 'solid',
  showIcons: false,
  showDates: true,
  showSectionSeparators: true,
};
```
