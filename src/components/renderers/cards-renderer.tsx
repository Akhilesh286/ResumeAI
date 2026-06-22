'use client';

import { Section } from '@/types';
import { FieldValueDisplay } from '@/components/fields/field-value';

interface CardsRendererProps {
  section: Section;
}

export function CardsRenderer({ section }: CardsRendererProps) {
  const titleField = section.fields.find(f => f.displayAs === 'title');
  const subtitleField = section.fields.find(f => f.displayAs === 'subtitle');
  const dateFields = section.fields.filter(f => f.displayAs === 'date');
  const descField = section.fields.find(f => f.displayAs === 'description');
  const linkFields = section.fields.filter(f => f.displayAs === 'link');
  const tagFields = section.fields.filter(f => f.displayAs === 'tags');
  const otherFields = section.fields.filter(f =>
    !['title', 'subtitle', 'date', 'description', 'link', 'tags'].includes(f.displayAs || '')
  );

  const cols = section.columns || 2;
  const colsClass = cols === 3 ? 'md:grid-cols-3' : cols === 2 ? 'md:grid-cols-2' : 'grid-cols-1';

  return (
    <div className={`grid grid-cols-1 ${colsClass} gap-4`}>
      {section.entries.map(entry => (
        <div key={entry.id} className="border border-border rounded-lg p-4 space-y-2">
          {titleField && entry.values[titleField.id] && (
            <h3 className="font-semibold text-sm">
              <FieldValueDisplay value={entry.values[titleField.id]} type={titleField.type} />
            </h3>
          )}
          {subtitleField && entry.values[subtitleField.id] && (
            <div className="text-xs text-muted-foreground">
              <FieldValueDisplay value={entry.values[subtitleField.id]} type={subtitleField.type} />
            </div>
          )}
          {dateFields.length > 0 && (
            <div className="text-xs text-muted-foreground flex gap-2">
              {dateFields.map(df => (
                <span key={df.id}>
                  <FieldValueDisplay value={entry.values[df.id]} type="date" />
                </span>
              ))}
            </div>
          )}
          {descField && entry.values[descField.id] && (
            <div className="text-xs">
              <FieldValueDisplay value={entry.values[descField.id]} type={descField.type} />
            </div>
          )}
          {linkFields.map(f => entry.values[f.id] && (
            <div key={f.id} className="text-xs">
              <FieldValueDisplay value={entry.values[f.id]} type="hyperlink" />
            </div>
          ))}
          {tagFields.map(f => {
            const val = entry.values[f.id];
            if (!val || !Array.isArray(val)) return null;
            return (
              <div key={f.id} className="flex flex-wrap gap-1">
                {(val as string[]).map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-[10px]">
                    {tag}
                  </span>
                ))}
              </div>
            );
          })}
          {otherFields.map(f => entry.values[f.id] && (
            <div key={f.id} className="text-xs">
              <FieldValueDisplay value={entry.values[f.id]} type={f.type} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
