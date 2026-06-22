'use client';

import { Section, Entry, FieldValue } from '@/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { EntryForm } from '@/components/sections/entry-form';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useState } from 'react';

interface SectionFormProps {
  section: Section;
  onUpdateSection: (sectionId: string, updates: Partial<Section>) => void;
  onUpdateEntry: (sectionId: string, entryId: string, fieldId: string, value: FieldValue) => void;
  onAddEntry: (sectionId: string) => void;
  onRemoveEntry: (sectionId: string, entryId: string) => void;
}

export function SectionForm({ section, onUpdateSection, onUpdateEntry, onAddEntry, onRemoveEntry }: SectionFormProps) {
  const [deleteEntryId, setDeleteEntryId] = useState<string | null>(null);

  const handleFieldChange = (fieldId: string, value: FieldValue) => {
    const fields = section.fields.map(f => f.id === fieldId ? { ...f, label: String(value) } : f);
    onUpdateSection(section.id, { fields });
  };

  if (!section.repeatable) {
    return (
      <div className="p-4 space-y-3">
        {section.fields.map(field => (
          <div key={field.id}>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">
              {field.label}
              {field.required && <span className="text-destructive ml-0.5">*</span>}
            </label>
            {section.entries.length > 0 ? (
              <EntryForm
                fields={section.fields}
                entry={section.entries[0]}
                index={0}
                onChange={(entryId, fieldId, val) => onUpdateEntry(section.id, entryId, fieldId, val)}
              />
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onAddEntry(section.id)}
              >
                <Plus className="h-4 w-4 mr-1" /> Add Content
              </Button>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Accordion type="multiple" className="space-y-2">
        {section.entries.map((entry, idx) => (
          <AccordionItem key={entry.id} value={entry.id} className="border border-border/50 rounded-lg overflow-hidden">
            <AccordionTrigger className="px-3 py-2 text-sm hover:no-underline">
              <div className="flex items-center justify-between w-full pr-2">
                <span>{entry.values[section.fields[0]?.id] ? String(entry.values[section.fields[0]?.id]) : `Entry ${idx + 1}`}</span>
                <AlertDialog open={deleteEntryId === entry.id} onOpenChange={open => !open && setDeleteEntryId(null)}>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 shrink-0"
                      onClick={e => { e.stopPropagation(); setDeleteEntryId(entry.id); }}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Entry?</AlertDialogTitle>
                      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel onClick={() => setDeleteEntryId(null)}>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => { onRemoveEntry(section.id, entry.id); setDeleteEntryId(null); }}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <EntryForm
                fields={section.fields}
                entry={entry}
                index={idx}
                onChange={(entryId, fieldId, val) => onUpdateEntry(section.id, entryId, fieldId, val)}
              />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <Button
        variant="outline"
        size="sm"
        onClick={() => onAddEntry(section.id)}
      >
        <Plus className="h-4 w-4 mr-1" /> Add {section.title}
      </Button>
    </div>
  );
}
