import { TemplateDefinition, TemplateId } from '@/types';

const TEMPLATES: Record<string, TemplateDefinition> = {
  modern: { id: 'modern', name: 'Modern', version: 1, font: 'Inter', layout: 'two-column', sidebarSectionTypes: ['personal-info', 'skills', 'languages', 'certifications', 'references'], colors: { primary: '#1a1a2e', secondary: '#4a4a6a' } },
  professional: { id: 'professional', name: 'Professional', version: 1, font: 'Inter', layout: 'single-column', colors: { primary: '#1a365d', secondary: '#2d3748' } },
  minimal: { id: 'minimal', name: 'Minimal', version: 1, font: 'Inter', layout: 'single-column', colors: { primary: '#000000', secondary: '#4a5568' } },
};

export function getTemplateDefinition(id: TemplateId): TemplateDefinition | undefined {
  return TEMPLATES[id];
}

export function getAllTemplateDefinitions(): TemplateDefinition[] {
  return Object.values(TEMPLATES);
}

export const BLANK_TEMPLATE_DEFINITION: TemplateDefinition = {
  id: 'blank' as TemplateId,
  name: 'Start From Blank',
  version: 1,
  font: 'Inter',
  layout: 'single-column',
  colors: { primary: '#1a1a2e', secondary: '#4a4a6a' },
};
