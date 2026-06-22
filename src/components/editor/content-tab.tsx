'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store';
import { Section, Field, FieldType, Entry, FieldValue } from '@/types';
import { generateId } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { SectionForm } from '@/components/sections/section-form';
import { FieldEditor } from '@/components/fields/field-editor';
import { Eye, EyeOff, Plus, Trash2, Copy, GripVertical, Settings2, X } from 'lucide-react';
import { BUILT_IN_SECTION_PRESETS, createSectionFromPreset, createBlankSection } from '@/data/built-in-sections';

const FIELD_TYPE_OPTIONS: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'date', label: 'Date' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'number', label: 'Number' },
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'hyperlink', label: 'Hyperlink' },
  { value: 'list', label: 'List' },
  { value: 'select', label: 'Select' },
  { value: 'multiselect', label: 'Multi-Select' },
  { value: 'rating', label: 'Rating' },
  { value: 'file', label: 'File' },
];

export function ContentTab() {
  const getCurrentResume = useResumeStore(s => s.getCurrentResume);
  const addSection = useResumeStore(s => s.addSection);
  const removeSection = useResumeStore(s => s.removeSection);
  const updateSection = useResumeStore(s => s.updateSection);
  const duplicateSection = useResumeStore(s => s.duplicateSection);
  const addEntry = useResumeStore(s => s.addEntry);
  const removeEntry = useResumeStore(s => s.removeEntry);
  const updateEntry = useResumeStore(s => s.updateEntry);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showCustomDialog, setShowCustomDialog] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [deleteSectionId, setDeleteSectionId] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<{ sectionId: string; fieldId: string } | null>(null);

  const resume = getCurrentResume();
  if (!resume) return null;

  const collapsedEntries = resume.sections.reduce<Record<string, string[]>>((acc, s) => {
    acc[s.id] = [];
    return acc;
  }, {});

  const handleAddPreset = (type: string) => {
    const section = createSectionFromPreset(type);
    addSection(section);
    setShowAddDialog(false);
  };

  const handleAddCustom = () => {
    if (!customTitle.trim()) return;
    const section = createBlankSection(customTitle.trim());
    addSection(section);
    setCustomTitle('');
    setShowCustomDialog(false);
    setShowAddDialog(false);
  };

  const handleAddField = (sectionId: string) => {
    const section = resume.sections.find(s => s.id === sectionId);
    if (!section) return;
    const label = `Field ${section.fields.length + 1}`;
    const field: Field = { id: generateId(), label, type: 'text', required: false };
    useResumeStore.getState().addField(sectionId, field);
  };

  const handleRemoveField = (sectionId: string, fieldId: string) => {
    const section = resume.sections.find(s => s.id === sectionId);
    if (!section) return;
    const hasEntries = section.entries.length > 0;
    if (hasEntries) return; // Fields with entries cannot be removed
    useResumeStore.getState().removeField(sectionId, fieldId);
  };

  const handleFieldTypeChange = (sectionId: string, fieldId: string, type: FieldType) => {
    const section = resume.sections.find(s => s.id === sectionId);
    if (!section) return;
    const hasEntries = section.entries.length > 0;
    if (hasEntries) return; // Type change not allowed when entries exist
    useResumeStore.getState().updateField(sectionId, fieldId, { type });
  };

  const handleFieldLabelChange = (sectionId: string, fieldId: string, label: string) => {
    useResumeStore.getState().updateField(sectionId, fieldId, { label });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Content</h2>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add Section</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Section</DialogTitle>
              <DialogDescription>Choose a section type or create a custom one.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              {BUILT_IN_SECTION_PRESETS.map(preset => (
                <Button
                  key={preset.type}
                  variant="outline"
                  className="h-auto py-4 flex-col gap-1"
                  onClick={() => handleAddPreset(preset.type)}
                >
                  <span className="text-sm font-medium">{preset.title}</span>
                  <span className="text-xs text-muted-foreground">{preset.renderer}</span>
                </Button>
              ))}
              <Button
                variant="outline"
                className="h-auto py-4 flex-col gap-1 border-dashed"
                onClick={() => { setShowAddDialog(false); setShowCustomDialog(true); }}
              >
                <span className="text-sm font-medium">Custom Section</span>
                <span className="text-xs text-muted-foreground">Define your own fields</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Dialog open={showCustomDialog} onOpenChange={setShowCustomDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Custom Section</DialogTitle>
            <DialogDescription>Enter the section name.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Section Name</Label>
              <Input
                value={customTitle}
                onChange={e => setCustomTitle(e.target.value)}
                placeholder="e.g., Open Source Contributions"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowCustomDialog(false)}>Cancel</Button>
              <Button onClick={handleAddCustom} disabled={!customTitle.trim()}>Create</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {resume.sections.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p>No sections yet. Click "Add Section" to get started.</p>
        </div>
      ) : (
        <Accordion type="multiple" className="space-y-2">
          {resume.sections.map(section => (
            <AccordionItem key={section.id} value={section.id} className="border border-border/50 rounded-lg overflow-hidden">
              <div className="flex items-center">
                <AccordionTrigger className="flex-1 px-3 py-2 text-sm hover:no-underline">
                  <div className="flex items-center gap-2">
                    {!section.hidden && <Eye className="h-3.5 w-3.5 text-muted-foreground" />}
                    {section.hidden && <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />}
                    <span className={section.hidden ? 'text-muted-foreground line-through' : ''}>
                      {section.title}
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">
                      ({section.entries.length} {section.repeatable ? 'entries' : 'entry'})
                    </span>
                  </div>
                </AccordionTrigger>
                <div className="flex items-center gap-1 pr-2">
                  <Switch
                    checked={!section.hidden}
                    onCheckedChange={checked => updateSection(section.id, { hidden: !checked })}
                    title={section.hidden ? 'Show in preview' : 'Hide from preview'}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => duplicateSection(section.id)}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <AlertDialog
                    open={deleteSectionId === section.id}
                    onOpenChange={open => !open && setDeleteSectionId(null)}
                  >
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={e => { e.stopPropagation(); setDeleteSectionId(section.id); }}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-destructive" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Section?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{section.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setDeleteSectionId(null)}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => { removeSection(section.id); setDeleteSectionId(null); }}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
              <AccordionContent>
                <div className="p-3 space-y-4">
                  {/* Section Metadata */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Title</Label>
                      <Input
                        value={section.title}
                        onChange={e => updateSection(section.id, { title: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Renderer</Label>
                      <Select
                        value={section.renderer}
                        onValueChange={v => updateSection(section.id, { renderer: v as Section['renderer'] })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="list">List</SelectItem>
                          <SelectItem value="grid">Grid</SelectItem>
                          <SelectItem value="cards">Cards</SelectItem>
                          <SelectItem value="timeline">Timeline</SelectItem>
                          <SelectItem value="table">Table</SelectItem>
                          <SelectItem value="tags">Tags</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-xs">Columns</Label>
                      <Select
                        value={String(section.columns)}
                        onValueChange={v => updateSection(section.id, { columns: Number(v) as 1 | 2 | 3 })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-end pb-1">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={section.repeatable}
                          onCheckedChange={checked => updateSection(section.id, { repeatable: checked })}
                          id={`repeat-${section.id}`}
                        />
                        <Label htmlFor={`repeat-${section.id}`} className="text-xs">Repeatable Entries</Label>
                      </div>
                    </div>
                  </div>

                  {/* Fields */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label className="text-xs font-medium">Fields</Label>
                      <Button variant="ghost" size="sm" onClick={() => handleAddField(section.id)}>
                        <Plus className="h-3 w-3 mr-1" /> Add Field
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {section.fields.map(field => (
                        <div key={field.id} className="flex items-center gap-2 p-2 border border-border/50 rounded">
                          <GripVertical className="h-4 w-4 text-muted-foreground shrink-0" />
                          <Input
                            value={field.label}
                            onChange={e => handleFieldLabelChange(section.id, field.id, e.target.value)}
                            className="h-8 text-sm flex-1"
                          />
                          <Select
                            value={field.type}
                            onValueChange={v => handleFieldTypeChange(section.id, field.id, v as FieldType)}
                            disabled={section.entries.length > 0}
                          >
                            <SelectTrigger className="h-8 w-[130px] text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {FIELD_TYPE_OPTIONS.map(opt => (
                                <SelectItem key={opt.value} value={opt.value} className="text-xs">
                                  {opt.label}
                                  {section.entries.length > 0 && opt.value !== field.type ? ' (locked)' : ''}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 shrink-0"
                            onClick={() => handleRemoveField(section.id, field.id)}
                            disabled={section.entries.length > 0}
                            title={section.entries.length > 0 ? 'Remove entries first to delete fields' : 'Delete field'}
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Entries */}
                  <SectionForm
                    section={section}
                    onUpdateSection={updateSection}
                    onUpdateEntry={(sectionId, entryId, fieldId, value) =>
                      updateEntry(sectionId, entryId, fieldId, value)
                    }
                    onAddEntry={addEntry}
                    onRemoveEntry={removeEntry}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
