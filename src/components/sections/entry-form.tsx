'use client';

import { Field, Entry, FieldValue, HyperlinkValue } from '@/types';
import { FieldEditor } from '@/components/fields/field-editor';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

interface EntryFormProps {
  fields: Field[];
  entry: Entry;
  index: number;
  onChange: (entryId: string, fieldId: string, value: FieldValue) => void;
  onDone?: (entryId: string) => void;
  onCancel?: (entryId: string) => void;
  showDoneCancel?: boolean;
}

export function EntryForm({ fields, entry, index, onChange, onDone, onCancel, showDoneCancel }: EntryFormProps) {
  return (
    <div className="space-y-3 p-4 border border-border/50 rounded-lg">
      <h4 className="text-sm font-medium">Entry {index + 1}</h4>
      {fields.map(field => (
        <div key={field.id}>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">
            {field.label}
            {field.required && <span className="text-destructive ml-0.5">*</span>}
          </label>
          <FieldEditor
            field={field}
            value={entry.values[field.id]}
            onChange={val => onChange(entry.id, field.id, val)}
          />
        </div>
      ))}
      {showDoneCancel && (onDone || onCancel) && (
        <div className="flex gap-2 pt-2">
          {onDone && (
            <Button size="sm" onClick={() => onDone(entry.id)}>
              <Check className="h-4 w-4 mr-1" /> Done
            </Button>
          )}
          {onCancel && (
            <Button size="sm" variant="outline" onClick={() => onCancel(entry.id)}>
              <X className="h-4 w-4 mr-1" /> Cancel
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
