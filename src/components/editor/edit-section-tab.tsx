'use client';

import { useResumeStore } from '@/store';
import { Field, FieldType, Section } from '@/types';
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
import { Plus, GripVertical, X, Eye, EyeOff } from 'lucide-react';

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
  { value: 'tags', label: 'Tags' },
  { value: 'rating', label: 'Rating' },
  { value: 'file', label: 'File' },
];

export function EditSectionTab() {
  const getCurrentResume = useResumeStore(s => s.getCurrentResume);
  const updateSection = useResumeStore(s => s.updateSection);
  const addField = useResumeStore(s => s.addField);
  const removeField = useResumeStore(s => s.removeField);
  const updateField = useResumeStore(s => s.updateField);

  const resume = getCurrentResume();
  if (!resume) return null;

  const handleAddField = (sectionId: string) => {
    const section = resume.sections.find(s => s.id === sectionId);
    if (!section) return;
    const label = `Field ${section.fields.length + 1}`;
    const field: Field = { id: generateId(), label, type: 'text', required: false };
    addField(sectionId, field);
  };

  const handleRemoveField = (sectionId: string, fieldId: string) => {
    removeField(sectionId, fieldId);
  };

  const handleFieldTypeChange = (sectionId: string, fieldId: string, type: FieldType) => {
    updateField(sectionId, fieldId, { type });
  };

  const handleFieldLabelChange = (sectionId: string, fieldId: string, label: string) => {
    updateField(sectionId, fieldId, { label });
  };

  const handleFieldRequiredChange = (sectionId: string, fieldId: string, required: boolean) => {
    updateField(sectionId, fieldId, { required });
  };

  const handleFieldDisplayAsChange = (sectionId: string, fieldId: string, displayAs: Field['displayAs']) => {
    updateField(sectionId, fieldId, { displayAs });
  };

  if (resume.sections.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Edit Sections</h2>
        <p className="text-sm text-muted-foreground">No sections to edit. Add sections in the Content tab first.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Edit Sections</h2>
      <Accordion type="multiple" className="space-y-2">
        {resume.sections.map(section => (
          <AccordionItem key={section.id} value={section.id} className="border border-border/50 rounded-lg overflow-hidden">
            <AccordionTrigger className="px-3 py-2 text-sm hover:no-underline">
              <div className="flex items-center gap-2">
                {!section.hidden && <Eye className="h-3.5 w-3.5 text-muted-foreground" />}
                {section.hidden && <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />}
                <span className={section.hidden ? 'text-muted-foreground line-through' : ''}>
                  {section.title}
                </span>
                <span className="text-xs text-muted-foreground ml-1">
                  {section.fields.length} fields
                </span>
              </div>
            </AccordionTrigger>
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
                  {section.repeatable && (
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
                  )}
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
                  <div>
                    <Label className="text-xs">Layout Column</Label>
                    <Select
                      value={section.column}
                      onValueChange={v => updateSection(section.id, { column: v as 'left' | 'right' })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="left">Left Column</SelectItem>
                        <SelectItem value="right">Right Column</SelectItem>
                      </SelectContent>
                    </Select>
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
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <Input
                                value={field.label}
                                onChange={e => handleFieldLabelChange(section.id, field.id, e.target.value)}
                                className="h-8 text-sm flex-1"
                                placeholder="Field label"
                              />
                              <Select
                                value={field.type}
                                onValueChange={v => handleFieldTypeChange(section.id, field.id, v as FieldType)}
                              >
                                <SelectTrigger className="h-8 w-[120px] text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {FIELD_TYPE_OPTIONS.map(opt => (
                                    <SelectItem key={opt.value} value={opt.value} className="text-xs">
                                      {opt.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <div className="flex items-center gap-1">
                                <Switch
                                  checked={field.required}
                                  onCheckedChange={checked => handleFieldRequiredChange(section.id, field.id, checked)}
                                  id={`req-${field.id}`}
                                />
                                <Label htmlFor={`req-${field.id}`} className="text-[10px] whitespace-nowrap">Req</Label>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Label className="text-[10px] text-muted-foreground">Display as:</Label>
                              <Select
                                value={field.displayAs || 'none'}
                                onValueChange={v => handleFieldDisplayAsChange(section.id, field.id, v === 'none' ? undefined : v as Field['displayAs'])}
                              >
                                <SelectTrigger className="h-7 w-[110px] text-[10px]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="none" className="text-xs">Default</SelectItem>
                                  <SelectItem value="title" className="text-xs">Title</SelectItem>
                                  <SelectItem value="subtitle" className="text-xs">Subtitle</SelectItem>
                                  <SelectItem value="date" className="text-xs">Date</SelectItem>
                                  <SelectItem value="description" className="text-xs">Description</SelectItem>
                                  <SelectItem value="tags" className="text-xs">Tags</SelectItem>
                                  <SelectItem value="link" className="text-xs">Link</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 shrink-0"
                            onClick={() => handleRemoveField(section.id, field.id)}
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                    ))}
                  </div>
                </div>

              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
