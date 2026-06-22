# Type System

## Overview

All TypeScript types are defined in `src/types/index.ts`. The type system uses discriminated unions for section data.

## Core Types

### Personal Information
```typescript
interface CustomLink { id: string; label: string; url: string; }
interface PersonalInfo { ... customLinks: CustomLink[]; }
```

### Section Types
```typescript
interface Experience { entries: ExperienceEntry[]; }
interface Projects { entries: ProjectEntry[]; }
interface Education { entries: EducationEntry[]; }
interface Languages { entries: LanguageEntry[]; }
interface Certifications { entries: CertificationEntry[]; }
interface References { entries: ReferenceEntry[]; }
```

### Skills
```typescript
interface Skills { categories: SkillCategory[]; }
interface SkillCategory { id: string; title: string; skills: string[]; }
```

## Custom Section Types
```typescript
type CustomFieldType = 'text' | 'textarea' | 'date' | 'checkbox' | 'number' | 'email' | 'phone' | 'hyperlink' | 'list';
interface CustomFieldDef { name: string; type: CustomFieldType; }
interface HyperlinkValue { label: string; url: string; }
interface CustomFieldEntry { id: string; title: string; fieldValues: Record<string, string | boolean | HyperlinkValue | string[]>; }
interface CustomSection { id: string; sectionTitle: string; entries: CustomFieldEntry[]; fields: CustomFieldDef[]; }
```

## Discriminated Union

```typescript
type SectionType = 'personal-info' | 'about' | 'technical-skills' | 'experience' | 'projects' | 'education' | 'languages' | 'certifications' | 'references' | 'custom';

type SectionData =
  | { type: 'personal-info'; data: PersonalInfo }
  | { type: 'about'; data: { content: string } }
  | { type: 'technical-skills'; data: Skills }
  | { type: 'experience'; data: Experience }
  | { type: 'projects'; data: Projects }
  | { type: 'education'; data: Education }
  | { type: 'languages'; data: Languages }
  | { type: 'certifications'; data: Certifications }
  | { type: 'references'; data: References }
  | { type: 'custom'; data: CustomSection };

interface ResumeSection {
  id: string;
  type: SectionType;
  title: string;
  data: SectionData;
  visible: boolean;
  order: number;
}
```

## No `any` Types

The codebase avoids `any` types. All component props, store actions, and template renderers use proper interfaces. The only exception is type-safe `unknown` for custom section field values where runtime type checking is used.
