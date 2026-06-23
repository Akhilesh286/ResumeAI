'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store';
import { Section } from '@/types';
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
import { PersonalInfoForm } from '@/components/sections/personal-info-form';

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
import { ChevronDown, Eye, EyeOff, Plus, Trash2, Copy } from 'lucide-react';
import { BUILT_IN_SECTION_PRESETS, createSectionFromPreset, createBlankSection } from '@/data/built-in-sections';
import { SECTION_TYPE_DEFINITIONS, getSectionTypeDefinition } from '@/data/section-types';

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

  const resume = getCurrentResume();
  if (!resume) return null;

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
              {SECTION_TYPE_DEFINITIONS.map(def => {
                const Icon = def.icon;
                return (
                  <Button
                    key={def.type}
                    variant="outline"
                    className="h-auto py-3 flex-col gap-1"
                    onClick={() => def.type === 'custom' ? (() => { setShowAddDialog(false); setShowCustomDialog(true); })() : handleAddPreset(def.type)}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{def.title}</span>
                    <span className="text-xs text-muted-foreground">{def.repeatable ? 'Multiple entries' : 'Single entry'}</span>
                  </Button>
                );
              })}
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

      <div className="border border-border/50 rounded-lg overflow-hidden">
        <Accordion type="multiple">
          <AccordionItem value="personal-info" className="border-0">
            <AccordionTrigger className="px-3 py-2 text-sm font-medium hover:no-underline">
              Personal Information
            </AccordionTrigger>
            <AccordionContent>
              <div className="p-3">
                <PersonalInfoForm />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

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
                    {(() => {
                      if (!section.type) return null;
                      const def = getSectionTypeDefinition(section.type);
                      if (!def) return null;
                      const Icon = def.icon;
                      return <Icon className="h-4 w-4 text-muted-foreground shrink-0" />;
                    })()}
                    <span className={section.hidden ? 'text-muted-foreground line-through' : ''}>
                      {section.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <div className="flex items-center gap-1 pr-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => updateSection(section.id, { hidden: !section.hidden })}
                    title={section.hidden ? 'Show in preview' : 'Hide from preview'}
                  >
                    {!section.hidden ? (
                      <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </Button>
                  <span className="text-xs text-muted-foreground mr-1">
                    ({section.entries.length})
                  </span>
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
