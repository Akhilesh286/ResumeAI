# Delete Confirmation System

## Overview

All destructive delete actions now require confirmation via shadcn AlertDialog.

## Pattern

Each delete action follows this pattern:

```tsx
const [showDeleteAlert, setShowDeleteAlert] = useState(false);

<button onClick={() => setShowDeleteAlert(true)}>
  <Trash2 />
</button>

<AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

## Actions with Confirmation

| Action | Component | File |
|--------|-----------|------|
| Delete Resume | ResumeCard | `dashboard.tsx` |
| Delete Section | SectionAccordion | `content-tab.tsx` |
| Delete Experience Entry | ExperienceForm | `experience-form.tsx` |
| Delete Project Entry | ProjectsForm | `projects-form.tsx` |
| Delete Education Entry | EducationForm | `education-form.tsx` |
| Delete Skill Category | SkillsForm | `skills-form.tsx` |
| Delete Skill | SkillsForm | `skills-form.tsx` |
| Delete Language | LanguagesForm | `languages-form.tsx` |
| Delete Certification | CertificationsForm | `certifications-form.tsx` |
| Delete Reference | ReferencesForm | `references-form.tsx` |
| Delete Custom Section Entry | CustomSectionForm | `custom-section-form.tsx` |
| Delete Custom Link | PersonalInfoForm | `personal-info-form.tsx` |
| Delete Bullet Point | ExperienceForm | `experience-form.tsx` |
| Delete List Item | CustomSectionForm/FieldRenderer | `custom-section-form.tsx` |

## Implementation Details

- Uses Radix UI's AlertDialog primitive via `@/components/ui/alert-dialog`
- Each component manages its own `deleteId` or `showDeleteAlert` state
- The `onOpenChange` handler clears state when dialog closes
- Delete action only executes when user clicks "Delete" in the confirmation dialog
- "Cancel" or clicking outside the dialog dismisses without action
