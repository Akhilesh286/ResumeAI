import { SectionPreset, Field, RendererType, Section } from '@/types';
import { SECTION_TYPE_DEFINITIONS } from './section-types';
import { generateId } from '@/lib/utils';

function preset(type: string, title: string, repeatable: boolean, renderer: RendererType, fields: Omit<Field, 'id'>[]): SectionPreset {
  return { type, title, repeatable, renderer, fields };
}

export const BUILT_IN_SECTION_PRESETS: SectionPreset[] = SECTION_TYPE_DEFINITIONS
  .filter(d => d.type !== 'custom')
  .map(d => preset(d.type, d.title, d.repeatable, d.renderer, d.fields.map(f => ({ label: f.label, type: f.type, required: f.required, displayAs: f.displayAs as Field['displayAs'], options: f.options }))));

export function getPresetByType(type: string): SectionPreset | undefined {
  return BUILT_IN_SECTION_PRESETS.find(p => p.type === type);
}

export function createSectionFromPreset(type: string, title?: string): Section {
  const preset = getPresetByType(type);
  if (!preset) throw new Error(`Unknown preset type: ${type}`);
  const fields: Field[] = preset.fields.map(f => ({ ...f, id: generateId() }));
  return {
    id: generateId(),
    type: type,
    title: title || preset.title,
    hidden: false,
    repeatable: preset.repeatable,
    renderer: preset.renderer,
    fields,
    entries: [],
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
    fields: [
      { id: generateId(), label: 'Value', type: 'text', required: false },
    ],
    entries: [],
  };
}
