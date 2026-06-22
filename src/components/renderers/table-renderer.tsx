'use client';

import { Section } from '@/types';
import { FieldValueDisplay } from '@/components/fields/field-value';

interface TableRendererProps {
  section: Section;
}

export function TableRenderer({ section }: TableRendererProps) {
  if (section.fields.length === 0) return null;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {section.fields.map(f => (
              <th key={f.id} className="text-left font-medium text-muted-foreground py-1 px-2 text-xs">
                {f.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {section.entries.map(entry => (
            <tr key={entry.id} className="border-b border-border/50">
              {section.fields.map(f => (
                <td key={f.id} className="py-1 px-2">
                  <FieldValueDisplay value={entry.values[f.id]} type={f.type} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
