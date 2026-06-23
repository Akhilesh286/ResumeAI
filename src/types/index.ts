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

export type SectionColumn = 'left' | 'right';

export interface Section {
  id: string;
  type?: string;
  title: string;
  hidden: boolean;
  repeatable: boolean;
  renderer: RendererType;
  columns: 1 | 2 | 3;
  fields: Field[];
  entries: Entry[];
  column: SectionColumn;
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

// ─── Layout ───────────────────────────────────────────────────

export type LayoutType = 'single-column' | 'two-column';

// ─── Customization ────────────────────────────────────────────

export interface CustomizationSettings {
  layout: LayoutType;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  sectionSpacing: number;
  pageMargins: number;
  pageFormat: 'A4' | 'Letter';
  primaryColor: string;
  secondaryColor: string;
  majorTextColor: string;
  accentColor: string;
  resumeWidth: string;
  headerAlignment: 'left' | 'center';
  sectionTitleStyle: 'underline' | 'border-left' | 'uppercase' | 'box' | 'line';
  sectionTitleFontSize: 'sm' | 'base' | 'lg';
  entryTitlePlacement: 'above' | 'same-line';
  skillStyle: 'grid' | 'level' | 'text';
  languageStyle: 'grid' | 'level' | 'text';
  listStyle: 'bullet' | 'dash' | 'circle' | 'none';
  borderRadius: number;
  dividerStyle: 'solid' | 'dashed' | 'dotted' | 'none';
  showIcons: boolean;
  showLinkIcon: boolean;
  showDates: boolean;
  showSectionSeparators: boolean;
  footerText: string;
  showPageNumbers: boolean;
}

export const DEFAULT_CUSTOMIZATION: CustomizationSettings = {
  layout: 'single-column',
  fontFamily: 'Inter',
  fontSize: 11,
  lineHeight: 1.5,
  sectionSpacing: 16,
  pageMargins: 20,
  pageFormat: 'A4',
  primaryColor: '#1a1a2e',
  secondaryColor: '#4a4a6a',
  majorTextColor: '#1f2937',
  accentColor: '#2563eb',
  resumeWidth: '210mm',
  headerAlignment: 'left',
  sectionTitleStyle: 'underline',
  sectionTitleFontSize: 'sm',
  entryTitlePlacement: 'above',
  skillStyle: 'grid',
  languageStyle: 'grid',
  listStyle: 'bullet',
  borderRadius: 4,
  dividerStyle: 'solid',
  showIcons: false,
  showLinkIcon: false,
  showDates: true,
  showSectionSeparators: true,
  footerText: '',
  showPageNumbers: false,
};

// ─── Resume ───────────────────────────────────────────────────

export interface Resume {
  id: string;
  title: string;
  version: number;
  personalInformation: PersonalInfo;
  sections: Section[];
  customization: CustomizationSettings;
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
  column?: SectionColumn;
}

// ─── Helper ───────────────────────────────────────────────────

export function isHyperlinkValue(value: FieldValue): value is HyperlinkValue {
  return typeof value === 'object' && value !== null && 'label' in value && 'url' in value;
}

export function isStringArray(value: FieldValue): value is string[] {
  return Array.isArray(value);
}
