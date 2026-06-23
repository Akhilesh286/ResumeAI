'use client';

import {
  DndContext, closestCenter, KeyboardSensor,
  PointerSensor, useSensor, useSensors, DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, sortableKeyboardCoordinates,
  verticalListSortingStrategy, useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { useResumeStore } from '@/store';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { FONT_OPTIONS, LINE_HEIGHTS } from '@/constants';

function SortableSectionItem({ id, title }: { id: string; title: string }) {
  const {
    attributes, listeners, setNodeRef, transform, transition, isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-2 px-3 py-2 rounded-md border border-border bg-card hover:bg-accent/50 transition-colors">
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing" aria-label="Drag to reorder">
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </button>
      <span className="text-sm">{title}</span>
    </div>
  );
}

export function CustomizationTab() {
  const { getCurrentResume, updateCustomization, reorderSections } = useResumeStore();
  const resume = getCurrentResume();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  if (!resume) return null;

  const c = resume.customization;

  const set = (field: string, value: any) => {
    updateCustomization({ [field]: value });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = resume.sections.findIndex(s => s.id === active.id);
    const newIdx = resume.sections.findIndex(s => s.id === over.id);
    if (oldIdx !== -1 && newIdx !== -1) {
      reorderSections(oldIdx, newIdx);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-3">Section Order</h3>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={resume.sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-1">
              {resume.sections.map((section) => (
                <SortableSectionItem key={section.id} id={section.id} title={section.title} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Document</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Page Format</Label>
            <Select value={c.pageFormat} onValueChange={(v) => set('pageFormat', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="A4">A4</SelectItem>
                <SelectItem value="Letter">Letter</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Page Margins ({c.pageMargins}px)</Label>
            <input
              type="range"
              min={10}
              max={50}
              step={2}
              value={c.pageMargins}
              onChange={(e) => set('pageMargins', parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Layout</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Layout Style</Label>
            <Select value={c.layout} onValueChange={(v) => set('layout', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="single-column">Single Column</SelectItem>
                <SelectItem value="two-column">Two Column</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Header Alignment</Label>
            <Select value={c.headerAlignment} onValueChange={(v) => set('headerAlignment', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Section Spacing ({c.sectionSpacing}px)</Label>
            <input
              type="range"
              min={4}
              max={40}
              step={2}
              value={c.sectionSpacing}
              onChange={(e) => set('sectionSpacing', parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Font</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Font Family</Label>
            <Select value={c.fontFamily} onValueChange={(v) => set('fontFamily', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {FONT_OPTIONS.map((f) => (
                  <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Font Size ({c.fontSize}px)</Label>
            <input
              type="range"
              min={8}
              max={16}
              step={0.5}
              value={c.fontSize}
              onChange={(e) => set('fontSize', parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>8px</span><span>16px</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Line Height</Label>
            <Select value={String(c.lineHeight)} onValueChange={(v) => set('lineHeight', parseFloat(v))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {LINE_HEIGHTS.map((lh) => (
                  <SelectItem key={lh} value={String(lh)}>{lh}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Colors</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Primary Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={c.primaryColor}
                onChange={(e) => set('primaryColor', e.target.value)}
                className="h-9 w-12 rounded border border-input cursor-pointer"
              />
              <Input value={c.primaryColor} onChange={(e) => set('primaryColor', e.target.value)} className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Accent Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={c.accentColor}
                onChange={(e) => set('accentColor', e.target.value)}
                className="h-9 w-12 rounded border border-input cursor-pointer"
              />
              <Input value={c.accentColor} onChange={(e) => set('accentColor', e.target.value)} className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Secondary Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={c.secondaryColor}
                onChange={(e) => set('secondaryColor', e.target.value)}
                className="h-9 w-12 rounded border border-input cursor-pointer"
              />
              <Input value={c.secondaryColor} onChange={(e) => set('secondaryColor', e.target.value)} className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Major Text Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={c.majorTextColor}
                onChange={(e) => set('majorTextColor', e.target.value)}
                className="h-9 w-12 rounded border border-input cursor-pointer"
              />
              <Input value={c.majorTextColor} onChange={(e) => set('majorTextColor', e.target.value)} className="flex-1" />
            </div>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Section Title</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Style</Label>
            <Select value={c.sectionTitleStyle} onValueChange={(v) => set('sectionTitleStyle', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="underline">Underline</SelectItem>
                <SelectItem value="border-left">Border Left</SelectItem>
                <SelectItem value="uppercase">Uppercase</SelectItem>
                <SelectItem value="box">Box</SelectItem>
                <SelectItem value="line">Line</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Size</Label>
            <Select value={c.sectionTitleFontSize} onValueChange={(v) => set('sectionTitleFontSize', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="sm">Small</SelectItem>
                <SelectItem value="base">Medium</SelectItem>
                <SelectItem value="lg">Large</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Entries</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Title Placement</Label>
            <Select value={c.entryTitlePlacement} onValueChange={(v) => set('entryTitlePlacement', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="above">Above subtitle</SelectItem>
                <SelectItem value="same-line">Same line as subtitle</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>List Style</Label>
            <Select value={c.listStyle} onValueChange={(v) => set('listStyle', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="bullet">Bullet</SelectItem>
                <SelectItem value="dash">Dash</SelectItem>
                <SelectItem value="circle">Circle</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Skill Display</Label>
            <Select value={c.skillStyle} onValueChange={(v) => set('skillStyle', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="grid">Grid</SelectItem>
                <SelectItem value="level">Level</SelectItem>
                <SelectItem value="text">Text</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Language Display</Label>
            <Select value={c.languageStyle} onValueChange={(v) => set('languageStyle', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="grid">Grid</SelectItem>
                <SelectItem value="level">Level</SelectItem>
                <SelectItem value="text">Text</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Toggles</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Show Icons</Label>
            <Switch checked={c.showIcons} onCheckedChange={(v) => set('showIcons', v)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Show Link Icon</Label>
            <Switch checked={c.showLinkIcon} onCheckedChange={(v) => set('showLinkIcon', v)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Show Dates</Label>
            <Switch checked={c.showDates} onCheckedChange={(v) => set('showDates', v)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Show Section Separators</Label>
            <Switch checked={c.showSectionSeparators} onCheckedChange={(v) => set('showSectionSeparators', v)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Show Page Numbers</Label>
            <Switch checked={c.showPageNumbers} onCheckedChange={(v) => set('showPageNumbers', v)} />
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium mb-3">Footer</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Footer Text</Label>
            <Input
              value={c.footerText}
              onChange={(e) => set('footerText', e.target.value)}
              placeholder="e.g. References available upon request"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
