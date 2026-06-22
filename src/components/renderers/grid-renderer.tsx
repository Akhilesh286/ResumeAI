'use client';

import { Section, FieldValue } from '@/types';
import { FieldValueDisplay } from '@/components/fields/field-value';

interface GridRendererProps {
  section: Section;
}

export function GridRenderer({ section }: GridRendererProps) {
  const titleField = section.fields.find(f => f.displayAs === 'title');
  const cols = section.columns || 2;

  return (
    <div className={`grid grid-cols-1 md:grid-cols-${cols} gap-4`}>
      {section.entries.map(entry => (
        <div key={entry.id} className="text-sm">
          {titleField && entry.values[titleField.id] && (
            <h4 className="font-medium">
              <FieldValueDisplay
                value={entry.values[titleField.id]}
                type={titleField.type}
              />
            </h4>
          )}
          {section.fields.filter(f => f.id !== titleField?.id).map(f => (
            entry.values[f.id] && (
              <div key={f.id} className="mt-0.5">
                <FieldValueDisplay value={entry.values[f.id]} type={f.type} />
              </div>
            )
          ))}
        </div>
      ))}
    </div>
  );
}
