export const SCHEMA_VERSION = 1;

// ─── Field Types ──────────────────────────────────────────────

export type FieldType =
  | 'text'
  | 'textarea'
  | 'date'
  | 'checkbox'
  | 'number'
  | 'email'
  | 'phone'
  | 'hyperlink'
  | 'list'
  | 'select'
  | 'multiselect'
  | 'tags'
  | 'rating'
  | 'file';

export interface HyperlinkValue {
  label: string;
  url: string;
}

export type FieldValue = string | boolean | number | HyperlinkValue | string[];

export interface Field {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[];
  displayAs?: 'title' | 'subtitle' | 'date' | 'description' | 'tags' | 'link';
}

// ─── Renderer Types ───────────────────────────────────────────

export type RendererType = 'list' | 'grid' | 'cards' | 'timeline' | 'table' | 'tags';

// ─── Entries & Sections ───────────────────────────────────────

export interface Entry {
  id: string;
  values: Record<string, FieldValue>;
}

export interface Section {
  id: string;
  type?: string;
  title: string;
  hidden: boolean;
  repeatable: boolean;
  renderer: RendererType;
  fields: Field[];
  entries: Entry[];
}

// ─── Personal Information ─────────────────────────────────────

export interface CustomLink {
  id: string;
  label: string;
  url: string;
}

export interface PersonalInfo {
  profileImage?: string;
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  customLinks: CustomLink[];
}

// ─── Resume ───────────────────────────────────────────────────

export interface Resume {
  id: string;
  title: string;
  version: number;
  personalInformation: PersonalInfo;
  sections: Section[];
  createdAt: string;
  updatedAt: string;
}

// ─── Layout Props ─────────────────────────────────────────────

export interface LayoutProps {
  resume: Resume;
  visibleSectionIds?: string[];
}

// ─── Store Types ──────────────────────────────────────────────

export interface HistoryEntry {
  id: string;
  resume: Resume;
  timestamp: number;
}

export interface UIState {
  activeTab: 'content' | 'edit-section';
  zoom: number;
  isFullscreen: boolean;
  isPreviewMode: boolean;
  isMobilePreview: boolean;
  collapsedSections: string[];
  collapsedEntries: Record<string, string[]>;
  unsavedChanges: boolean;
  dirtyEntries: Record<string, boolean>;
}

// ─── Built-in Section Presets ─────────────────────────────────

export interface SectionPreset {
  type: string;
  title: string;
  repeatable: boolean;
  renderer: RendererType;
  fields: Omit<Field, 'id'>[];
}

// ─── Helper ───────────────────────────────────────────────────

export function isHyperlinkValue(value: FieldValue): value is HyperlinkValue {
  return typeof value === 'object' && value !== null && 'label' in value && 'url' in value;
}

export function isStringArray(value: FieldValue): value is string[] {
  return Array.isArray(value);
}
