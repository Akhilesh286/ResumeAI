'use client';

import { Section } from '@/types';

interface TagsRendererProps {
  section: Section;
  badgeStyle?: 'badge' | 'inline' | 'comma';
}

export function TagsRenderer({ section, badgeStyle = 'badge' }: TagsRendererProps) {
  if (section.entries.length === 0) return null;

  const catField = section.fields.find(f => f.displayAs === 'title');
  const tagField = section.fields.find(f => f.displayAs === 'tags');

  if (badgeStyle === 'comma') {
    const allTags = section.entries.flatMap(e => {
      if (!tagField) return [];
      const val = e.values[tagField.id];
      return Array.isArray(val) ? val as string[] : [];
    });
    if (allTags.length === 0) return null;
    return (
      <p className="text-sm text-muted-foreground">
        {allTags.join(', ')}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {section.entries.map(cat => {
        const catTitle = catField ? String(cat.values[catField.id] ?? '') : '';
        const rawSkills = tagField ? cat.values[tagField.id] : undefined;
        const skills: string[] = Array.isArray(rawSkills) ? rawSkills : [];
        if (skills.length === 0) return null;

        return (
          <div key={cat.id}>
            {catTitle && <h4 className="text-xs font-medium mb-1">{catTitle}</h4>}
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, i) => (
                <span
                  key={`${cat.id}-${i}`}
                  className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-[10px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
