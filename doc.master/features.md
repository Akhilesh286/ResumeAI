# Features

## Dashboard
- Grid layout listing all resumes with title and last-updated date
- Create new resume via "+" card
- Rename resume via dropdown menu (inline editing)
- Duplicate resume with "(Copy)" suffix
- Delete resume with AlertDialog confirmation
- Navigate to editor by clicking a resume card

## Resume Editor
- Inline editable title in editor header
- Zoom controls: 50%, 75%, 100%, 125%, 150% (CSS scale transform on preview)
- Light/dark theme toggle with localStorage persistence and system preference detection
- Fullscreen preview overlay
- Mobile preview dialog
- Save button (marks `unsavedChanges = false`, no actual persistence)
- Unsaved changes guard on navigation and tab close (`beforeunload`)

## Content Tab (Section Editor)
- **Personal Information Form:** profile image URL, full name, job title, email, phone, location, summary, unlimited custom links (label + URL pairs)
- **Add Sections:** dialog with 12 built-in section presets (Profile, Experience, Education, Skills, Projects, Awards, Certifications, Languages, Interests, Publications, References, Custom) plus blank custom section
- **Section Accordion:** collapsible sections
- **Section Visibility Toggle:** eye icon to show/hide sections in preview
- **Duplicate Section:** deep copy appended after original
- **Delete Section:** AlertDialog confirmation
- **Entry Accordion:** nested accordion for repeatable section entries
- **Add/Delete Entries:** add entries to repeatable sections, delete with confirmation
- **Field-Level Editing:** all field types — text, textarea, date, checkbox, number, email, phone, hyperlink, list, select, multiselect, tags, rating, file
- **List Editor:** dynamic add/remove for list and tags fields
- **Multi-Select Editor:** toggleable option pills
- **Rating Editor:** 5-star clickable rating input
- **Hyperlink Editor:** dual input for label + URL

## Edit Sections Tab (Field Builder)
- Section metadata: title, renderer type, repeatable toggle
- Dynamic field management: add, remove, and edit field definitions per section
- Field properties: label, type (14 types), required toggle, display-as role (title/subtitle/date/description/tags/link)

## Resume Preview
- Real-time preview synced with Zustand store
- Multi-page rendering via ResizeObserver with A4 height (297mm) page splitting and page numbers
- Single-column layout with PersonalInfoHeader, section titles, dynamic section renderers
- Six section renderers: List, Grid, Cards, Timeline, Table, Tags (selected per-section)

## Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| Ctrl+Z / Cmd+Z | Undo |
| Ctrl+Shift+Z / Cmd+Shift+Z | Redo |
| Ctrl+S / Cmd+S | Save |
| Ctrl+P / Cmd+P | Preview mode |
| Escape | Close dialogs / blur inputs |

## History / Undo-Redo
- History stack with up to 50 snapshots via deep clone
- Undo/redo restores full resume state

## Mock Data
Three pre-seeded resumes with rich sample data:
- **Software Engineer — Alex Chen** (senior dev)
- **Full Stack Developer — Sarah Johnson** (mid-level)
- **Student Resume — Jordan Miles** (entry-level)
