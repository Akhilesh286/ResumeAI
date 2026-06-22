'use client';

import { Section } from '@/types';
import { FieldValueDisplay } from '@/components/fields/field-value';

interface TimelineRendererProps {
  section: Section;
}

export function TimelineRenderer({ section }: TimelineRendererProps) {
  const titleField = section.fields.find(f => f.displayAs === 'title');
  const subtitleField = section.fields.find(f => f.displayAs === 'subtitle');
  const dateFields = section.fields.filter(f => f.displayAs === 'date');
  const descField = section.fields.find(f => f.displayAs === 'description');
  const tagFields = section.fields.filter(f => f.displayAs === 'tags');
  const otherFields = section.fields.filter(f =>
    !['title', 'subtitle', 'date', 'description', 'tags', 'link'].includes(f.displayAs || '')
  );

  return (
    <div className="space-y-4">
      {section.entries.map((entry, idx) => {
        const isLast = idx === section.entries.length - 1;

        return (
          <div key={entry.id} className="relative pl-6">
            {!isLast && (
              <div className="absolute left-[7px] top-3 bottom-0 w-px bg-border" />
            )}
            <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-primary bg-background" />

            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  {titleField && entry.values[titleField.id] && (
                    <h3 className="font-semibold text-sm">
                      <FieldValueDisplay value={entry.values[titleField.id]} type={titleField.type} />
                    </h3>
                  )}
                  {subtitleField && entry.values[subtitleField.id] && (
                    <div className="text-sm text-muted-foreground">
                      <FieldValueDisplay value={entry.values[subtitleField.id]} type={subtitleField.type} />
                    </div>
                  )}
                </div>
                {dateFields.length > 0 && (
                  <div className="text-xs text-muted-foreground shrink-0 text-right">
                    {dateFields.map((df, i) => (
                      <span key={df.id}>
                        <FieldValueDisplay value={entry.values[df.id]} type="date" />
                        {i < dateFields.length - 1 && ' – '}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {descField && entry.values[descField.id] && (
                <div className="text-sm text-muted-foreground">
                  <FieldValueDisplay value={entry.values[descField.id]} type={descField.type} />
                </div>
              )}

              {tagFields.map(f => {
                const val = entry.values[f.id];
                if (!val || !Array.isArray(val)) return null;
                return (
                  <div key={f.id} className="flex flex-wrap gap-1.5 mt-1">
                    {(val as string[]).map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                );
              })}

              {otherFields.map(f => entry.values[f.id] && (
                <div key={f.id} className="text-sm">
                  <FieldValueDisplay value={entry.values[f.id]} type={f.type} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
