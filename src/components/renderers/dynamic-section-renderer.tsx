'use client';

import { Section } from '@/types';
import { ListRenderer } from '@/components/renderers/list-renderer';
import { GridRenderer } from '@/components/renderers/grid-renderer';
import { CardsRenderer } from '@/components/renderers/cards-renderer';
import { TimelineRenderer } from '@/components/renderers/timeline-renderer';
import { TableRenderer } from '@/components/renderers/table-renderer';
import { TagsRenderer } from '@/components/renderers/tags-renderer';

interface DynamicSectionRendererProps {
  section: Section;
  badgeStyle?: 'badge' | 'inline' | 'comma';
}

export function DynamicSectionRenderer({ section, badgeStyle }: DynamicSectionRendererProps) {
  if (section.entries.length === 0 && section.fields.length === 0) return null;

  switch (section.renderer) {
    case 'grid':
      return <GridRenderer section={section} />;
    case 'cards':
      return <CardsRenderer section={section} />;
    case 'timeline':
      return <TimelineRenderer section={section} />;
    case 'table':
      return <TableRenderer section={section} />;
    case 'tags':
      return <TagsRenderer section={section} badgeStyle={badgeStyle} />;
    case 'list':
    default:
      return <ListRenderer section={section} />;
  }
}
