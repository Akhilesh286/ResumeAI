# Accordion Structure

## Overview

The editor uses a two-level nested accordion system:

```
Sections (Level 1 - Radix Accordion)
 ├─ Section 1
 │    └─ Entries (Level 2 - Radix Accordion)
 │         ├─ Entry 1
 │         └─ Entry 2
 └─ Section 2
      └─ ...
```

## Section-Level Accordion (Content Tab)

Each section in the Content tab is a collapsible `AccordionItem`.

**Trigger area**: Section title + action buttons (eye, duplicate, delete)

**Content area**: The section's form component

**Implementation**: `SectionAccordion` in `content-tab.tsx`

```tsx
<Accordion type="multiple">
  <AccordionItem value={section.id}>
    <AccordionTrigger>...</AccordionTrigger>
    <AccordionContent>{form}</AccordionContent>
  </AccordionItem>
</Accordion>
```

## Entry-Level Accordion (Within Forms)

Repeatable entries within sections use nested Accordion components.

### Sections with Entry Accordions

| Section | Entry Title Display | Collapsible |
|---------|-------------------|-------------|
| Experience | Company name | Yes |
| Projects | Project name | Yes |
| Education | Institution | Yes |
| Languages | Language | Yes |
| Certifications | Title | Yes |
| References | Name | Yes |
| Custom Sections | Entry title | Yes |

### Pattern

```tsx
<Accordion type="multiple" className="space-y-2">
  {data.entries.map((entry) => (
    <AccordionItem value={entry.id} key={entry.id} className="border rounded-lg">
      <AccordionTrigger className="px-3 py-2 text-sm font-medium hover:no-underline">
        <div className="flex items-center justify-between w-full pr-2">
          <span>{entry.title || 'New Entry'}</span>
          <AlertDialog>...
            <button onClick={(e) => { e.stopPropagation(); setId(entry.id); }}>
              <Trash2 className="h-4 w-4 text-destructive" />
            </button>
          </AlertDialog>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-3 pb-3 space-y-4">
        {/* Form fields */}
      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>
```

Key implementation note: `e.stopPropagation()` is called on delete button clicks within accordion triggers to prevent the accordion from toggling when the user intends to delete.

## Files

- `src/components/ui/accordion.tsx` - Radix Accordion wrapper
- `src/components/editor/content-tab.tsx` - Section-level accordion
- `src/components/sections/*-form.tsx` - Entry-level accordions
