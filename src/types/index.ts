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

export type SectionPlacement = 'sidebar' | 'main';

export interface Section {
  id: string;
  title: string;
  hidden: boolean;
  repeatable: boolean;
  renderer: RendererType;
  columns: 1 | 2 | 3;
  fields: Field[];
  entries: Entry[];
  placement?: SectionPlacement;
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

// ─── Templates ────────────────────────────────────────────────

export type TemplateId = 'modern' | 'professional' | 'minimal' | 'blank';

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  version: number;
  font: string;
  layout: 'single-column' | 'two-column';
  sidebarSectionTypes?: string[];
  colors: {
    primary: string;
    secondary: string;
  };
}

// ─── Customization ────────────────────────────────────────────

export interface CustomizationSettings {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  sectionSpacing: number;
  pageMargins: number;
  primaryColor: string;
  secondaryColor: string;
  majorTextColor: string;
  resumeWidth: string;
  headerAlignment: 'left' | 'center';
  sectionTitleStyle: 'underline' | 'border-left' | 'uppercase';
  borderRadius: number;
  dividerStyle: 'solid' | 'dashed' | 'dotted' | 'none';
  showIcons: boolean;
  showDates: boolean;
  showSectionSeparators: boolean;
}

export const DEFAULT_CUSTOMIZATION: CustomizationSettings = {
  fontFamily: 'Inter',
  fontSize: 11,
  lineHeight: 1.5,
  sectionSpacing: 16,
  pageMargins: 20,
  primaryColor: '#1a1a2e',
  secondaryColor: '#4a4a6a',
  majorTextColor: '#1f2937',
  resumeWidth: '210mm',
  headerAlignment: 'left',
  sectionTitleStyle: 'underline',
  borderRadius: 4,
  dividerStyle: 'solid',
  showIcons: false,
  showDates: true,
  showSectionSeparators: true,
};

// ─── Resume ───────────────────────────────────────────────────

export interface Resume {
  id: string;
  title: string;
  version: number;
  personalInformation: PersonalInfo;
  sections: Section[];
  customization: CustomizationSettings;
  templateId: TemplateId;
  createdAt: string;
  updatedAt: string;
}

// ─── Template Props ───────────────────────────────────────────

export interface TemplateProps {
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
  activeTab: 'content' | 'edit-section' | 'customization';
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
  columns: 1 | 2 | 3;
  fields: Omit<Field, 'id'>[];
  placement?: SectionPlacement;
}

// ─── Helper ───────────────────────────────────────────────────

export function isHyperlinkValue(value: FieldValue): value is HyperlinkValue {
  return typeof value === 'object' && value !== null && 'label' in value && 'url' in value;
}

export function isStringArray(value: FieldValue): value is string[] {
  return Array.isArray(value);
}
