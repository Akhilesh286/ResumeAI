import { SectionPreset, Field, SectionPlacement, RendererType, Section } from '@/types';
import { generateId } from '@/lib/utils';

function preset(type: string, title: string, repeatable: boolean, renderer: RendererType, fields: Omit<Field, 'id'>[], placement?: SectionPlacement): SectionPreset {
  return { type, title, repeatable, renderer, columns: 1, fields, placement };
}

export const BUILT_IN_SECTION_PRESETS: SectionPreset[] = [
  preset('about', 'About', false, 'list', [
    { label: 'Content', type: 'textarea', required: false, displayAs: 'description' },
  ]),
  preset('skills', 'Skills', false, 'tags', [
    { label: 'Category', type: 'text', required: false, displayAs: 'title' },
    { label: 'Skills', type: 'list', required: false, displayAs: 'tags' },
  ], 'sidebar'),
  preset('experience', 'Experience', true, 'timeline', [
    { label: 'Company', type: 'text', required: true, displayAs: 'subtitle' },
    { label: 'Role', type: 'text', required: true, displayAs: 'title' },
    { label: 'Location', type: 'text', required: false },
    { label: 'Start Date', type: 'date', required: true, displayAs: 'date' },
    { label: 'End Date', type: 'date', required: false, displayAs: 'date' },
    { label: 'Currently Working', type: 'checkbox', required: false },
    { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
    { label: 'Bullet Points', type: 'list', required: false, displayAs: 'description' },
  ]),
  preset('projects', 'Projects', true, 'cards', [
    { label: 'Project Name', type: 'text', required: true, displayAs: 'title' },
    { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
    { label: 'Tech Stack', type: 'text', required: false, displayAs: 'tags' },
    { label: 'GitHub URL', type: 'hyperlink', required: false, displayAs: 'link' },
    { label: 'Live URL', type: 'hyperlink', required: false, displayAs: 'link' },
    { label: 'Start Date', type: 'date', required: false, displayAs: 'date' },
    { label: 'End Date', type: 'date', required: false, displayAs: 'date' },
    { label: 'Highlights', type: 'textarea', required: false, displayAs: 'description' },
  ]),
  preset('education', 'Education', true, 'list', [
    { label: 'Institution', type: 'text', required: true, displayAs: 'title' },
    { label: 'Degree', type: 'text', required: true, displayAs: 'subtitle' },
    { label: 'Location', type: 'text', required: false },
    { label: 'Start Date', type: 'date', required: true, displayAs: 'date' },
    { label: 'End Date', type: 'date', required: false, displayAs: 'date' },
    { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
  ]),
  preset('languages', 'Languages', true, 'list', [
    { label: 'Language', type: 'text', required: true, displayAs: 'title' },
    { label: 'Proficiency', type: 'select', required: false, options: ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'] },
  ], 'sidebar'),
  preset('certifications', 'Certifications', true, 'cards', [
    { label: 'Title', type: 'text', required: true, displayAs: 'title' },
    { label: 'Issuer', type: 'text', required: true, displayAs: 'subtitle' },
    { label: 'Date', type: 'date', required: true, displayAs: 'date' },
    { label: 'Credential URL', type: 'hyperlink', required: false, displayAs: 'link' },
  ], 'sidebar'),
  preset('references', 'References', true, 'list', [
    { label: 'Name', type: 'text', required: true, displayAs: 'title' },
    { label: 'Company', type: 'text', required: false, displayAs: 'subtitle' },
    { label: 'Role', type: 'text', required: false },
    { label: 'Contact', type: 'text', required: false },
  ], 'sidebar'),
];

export function getPresetByType(type: string): SectionPreset | undefined {
  return BUILT_IN_SECTION_PRESETS.find(p => p.type === type);
}

export function createSectionFromPreset(type: string, title?: string): Section {
  const preset = getPresetByType(type);
  if (!preset) throw new Error(`Unknown preset type: ${type}`);
  const fields: Field[] = preset.fields.map(f => ({ ...f, id: generateId() }));
  return {
    id: generateId(),
    title: title || preset.title,
    hidden: false,
    repeatable: preset.repeatable,
    renderer: preset.renderer,
    columns: preset.columns,
    fields,
    entries: [],
    placement: preset.placement,
  };
}

export function createBlankSection(title: string): Section {
  const id = generateId();
  return {
    id: generateId(),
    title,
    hidden: false,
    repeatable: false,
    renderer: 'list',
    columns: 1,
    fields: [
      { id: generateId(), label: 'Value', type: 'text', required: false },
    ],
    entries: [],
  };
}
