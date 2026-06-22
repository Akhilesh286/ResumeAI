# Responsive Design

## Desktop Layout (≥md breakpoint, 768px+)

On desktop, the editor uses a **two-column layout**:

```
┌─────────────────────────────────────────────────────┐
│  Header Toolbar (sticky, h-14)                       │
│  [←] [Untitled Resume...]    [Zoom-] [100%] [Zoom+] │
│                              [🌙] [⛶] [💾 Ctrl+S]  │
├──────────────────────┬──────────────────────────────┤
│  Side Panel (400px)   │  Preview Panel (flex-1)      │
│  ┌──────────────────┐ │  ┌────────────────────────┐  │
│  │ [Content][Custom] │ │  │                        │  │
│  │                   │ │  │   Resume Preview        │  │
│  │  Section 1        │ │  │   (scaled via zoom)     │  │
│  │  Section 2        │ │  │                        │  │
│  │  Section 3        │ │  │                        │  │
│  └──────────────────┘ │  └────────────────────────┘  │
└──────────────────────┴──────────────────────────────┘
```

- **Side panel**: Fixed width of `400px` (expand to `460px` on `xl` screens). Scrolls independently (`overflow-y-auto`).
- **Preview panel**: Fills remaining width (`flex-1`). Background is `bg-muted/30`. Content is centered with padding.
- **Zoom**: The preview element is wrapped in a container that applies a CSS `transform: scale()` based on the current zoom level (50%–150%).

## Mobile/Small Screen Layout (<md breakpoint, <768px)

On mobile, the editor adapts to a **single-column layout**:

```
┌───────────────────────────┐
│  Header Toolbar           │
│  [←] [Title]  [🌙] [⛶]  │
│                    [Preview] [Save] │
├───────────────────────────┤
│  Side Panel (full width)  │
│  ┌───────────────────────┐│
│  │ [Content][Custom]     ││
│  │                       ││
│  │  Section 1            ││
│  │  Section 2            ││
│  └───────────────────────┘│
└───────────────────────────┘
```

- The **preview panel** is hidden on mobile (`hidden md:flex`).
- A **Preview button** (`Monitor` icon) is shown (`md:hidden`) in the header for mobile users.
- Tapping Preview opens a `<Dialog>` overlay (`sm:max-w-[90vw]`) with the `ResumePreview`.
- All Zoom controls are also hidden on mobile (`hidden md:flex`).

## Fullscreen Preview

A fullscreen preview mode is available on all screen sizes via the **Maximize** button (`Maximize` icon) in the toolbar.

```
┌──────────────────────────────────┐
│  [Close Preview]                 │
│                                  │
│  ┌────────────────────────────┐  │
│  │                            │  │
│  │   Resume Preview           │  │
│  │   (max-w-[210mm] centered)  │  │
│  │                            │  │
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

- Rendered as a `fixed inset-0 z-50` overlay with `bg-background`.
- The preview is capped at `max-w-[210mm]` (A4 width) for accurate print representation.
- Close via the button, Escape key (keyboard shortcut), or the `isFullscreen` state toggle.

## Mobile Preview Dialog

```
┌─────────────────────────────┐
│  Dialog overlay              │
│  ┌───────────────────────┐  │
│  │ Preview          [X]  │  │
│  │                       │  │
│  │  Resume Preview       │  │
│  │  (full width)         │  │
│  │                       │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

- Triggered by the mobile Preview button (visible only on `<md` screens).
- Uses the Radix `Dialog` component (`sm:max-w-[90vw] max-h-[90vh]`).
- Full-width resume preview suitable for mobile viewing.

## Zoom Controls

Zoom controls are available in the toolbar on desktop:

| Control     | Action                                    |
| ----------- | ----------------------------------------- |
| Zoom In (+) | Increases zoom to next level in `ZOOM_LEVELS` array |
| Zoom Out (-)| Decreases zoom to previous level          |
| Percentage  | Current zoom level displayed between buttons |

**Zoom levels**: `[50, 75, 100, 125, 150]` (defined in `src/constants/index.ts`)

**Implementation**:
```tsx
<div style={{ transform: `scale(${ui.zoom / 100})`, transformOrigin: 'top center' }}>
  <ResumePreview resume={resume} />
</div>
```

The zoom is a CSS `scale` transform applied to the preview container. `transformOrigin: 'top center'` keeps the top of the resume anchored while zooming. Only the preview scales — the editor panel remains unaffected.

## Responsive Utilities Used

- `hidden md:flex` — Desktop-only elements (preview panel, zoom controls)
- `md:hidden` — Mobile-only elements (preview button)
- `w-[400px] xl:w-[460px]` — Responsive side panel width
- `w-48 md:w-64` — Responsive title input width
- `container mx-auto` — Dashboard container
- `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` — Dashboard responsive grid
