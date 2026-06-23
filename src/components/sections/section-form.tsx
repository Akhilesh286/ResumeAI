'use client';

import { Section, FieldValue } from '@/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { EntryForm } from '@/components/sections/entry-form';
import { FieldEditor } from '@/components/fields/field-editor';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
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

  // Non-repeatable: single entry form, fields rendered inline
  if (!section.repeatable) {
    const entry = section.entries[0];
    const hasEntry = !!entry;

    return (
      <div className="p-4 space-y-3">
        {hasEntry ? (
          section.fields.map(field => (
            <div key={field.id}>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                {field.label}
                {field.required && <span className="text-destructive ml-0.5">*</span>}
              </label>
              <FieldEditor
                field={field}
                value={entry.values[field.id]}
                onChange={val => onUpdateEntry(section.id, entry.id, field.id, val)}
              />
            </div>
          ))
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
    );
  }

  // Repeatable: accordion entries
  return (
    <div className="space-y-2">
      <Accordion type="multiple" className="space-y-2">
        {section.entries.map((entry, idx) => (
          <AccordionItem key={entry.id} value={entry.id} className="border border-border/50 rounded-lg overflow-hidden">
            <div className="flex items-center">
              <AccordionTrigger className="flex-1 px-3 py-2 text-sm hover:no-underline">
                <span>{entry.values[section.fields[0]?.id] ? String(entry.values[section.fields[0]?.id]) : `Entry ${idx + 1}`}</span>
              </AccordionTrigger>
              <div className="pr-2 shrink-0">
                <AlertDialog open={deleteEntryId === entry.id} onOpenChange={open => !open && setDeleteEntryId(null)}>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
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
            </div>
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
