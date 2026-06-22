'use client';

import { Section, FieldValue, isHyperlinkValue, isStringArray } from '@/types';
import { FieldValueDisplay } from '@/components/fields/field-value';
import { formatDate } from '@/lib/utils';

interface ListRendererProps {
  section: Section;
  customization?: { showDates?: boolean; showIcons?: boolean };
}

export function ListRenderer({ section }: ListRendererProps) {
  const titleField = section.fields.find(f => f.displayAs === 'title');
  const subtitleField = section.fields.find(f => f.displayAs === 'subtitle');
  const dateFields = section.fields.filter(f => f.displayAs === 'date');
  const descField = section.fields.find(f => f.displayAs === 'description');
  const otherFields = section.fields.filter(f =>
    !['title', 'subtitle', 'date', 'description'].includes(f.displayAs || '')
  );

  return (
    <div className="space-y-4">
      {section.entries.map(entry => {
        const title = titleField ? entry.values[titleField.id] : undefined;
        const subtitle = subtitleField ? entry.values[subtitleField.id] : undefined;

        return (
          <div key={entry.id}>
            <div className="flex items-start justify-between gap-2">
              <div>
                {title && (
                  <h3 className="font-semibold text-sm">
                    <FieldValueDisplay value={title} type={titleField?.type || 'text'} />
                  </h3>
                )}
                {subtitle && (
                  <div className="text-sm text-muted-foreground">
                    <FieldValueDisplay value={subtitle} type={subtitleField?.type || 'text'} />
                  </div>
                )}
              </div>
              {dateFields.length > 0 && (
                <div className="text-xs text-muted-foreground shrink-0 text-right whitespace-nowrap">
                  {dateFields.map((df, i) => (
                    <span key={df.id}>
                      <FieldValueDisplay value={entry.values[df.id]} type="date" />
                      {i < dateFields.length - 1 && <span> – </span>}
                    </span>
                  ))}
                </div>
              )}
            </div>
            {descField && entry.values[descField.id] && (
              <div className="mt-1 text-sm">
                <FieldValueDisplay value={entry.values[descField.id]} type={descField.type} />
              </div>
            )}
            {otherFields.map(f => entry.values[f.id] && (
              <div key={f.id} className="text-sm mt-0.5">
                <FieldValueDisplay value={entry.values[f.id]} type={f.type} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
