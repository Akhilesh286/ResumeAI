import { create } from 'zustand';
import {
  Resume,
  Section,
  Field,
  Entry,
  FieldValue,
  TemplateId,
  UIState,
  HistoryEntry,
  CustomizationSettings,
  DEFAULT_CUSTOMIZATION,
  PersonalInfo,
} from '@/types';
import { generateId } from '@/lib/utils';

interface ResumeStore {
  // State
  resumes: Resume[];
  currentResumeId: string | null;
  ui: UIState;
  history: HistoryEntry[];
  historyIndex: number;

  // Resume CRUD
  setResumes: (resumes: Resume[]) => void;
  setCurrentResumeId: (id: string | null) => void;
  getCurrentResume: () => Resume | undefined;
  updateResume: (id: string, updates: Partial<Resume>) => void;
  createResume: (title: string, templateId: TemplateId) => string;
  deleteResume: (id: string) => void;
  renameResume: (id: string, title: string) => void;
  duplicateResume: (id: string) => void;

  // Personal Info
  updatePersonalInfo: (updates: Partial<PersonalInfo>) => void;

  // Sections
  addSection: (section: Section) => void;
  removeSection: (sectionId: string) => void;
  updateSection: (sectionId: string, updates: Partial<Section>) => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  duplicateSection: (sectionId: string) => void;

  // Fields
  addField: (sectionId: string, field: Field) => void;
  removeField: (sectionId: string, fieldId: string) => void;
  updateField: (sectionId: string, fieldId: string, updates: Partial<Field>) => void;

  // Entries
  addEntry: (sectionId: string) => void;
  removeEntry: (sectionId: string, entryId: string) => void;
  updateEntry: (sectionId: string, entryId: string, fieldId: string, value: FieldValue) => void;

  // Customization
  updateCustomization: (updates: Partial<CustomizationSettings>) => void;

  // UI
  setUI: (updates: Partial<UIState>) => void;

  // History
  markSaved: () => void;
  hasUnsavedChanges: () => boolean;
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;
}

const MAX_HISTORY = 50;

function touch(resume: Resume): Resume {
  return { ...resume, updatedAt: new Date().toISOString() };
}

function createDefaultEntry(fields: Field[]): Entry {
  const values: Record<string, FieldValue> = {};
  for (const field of fields) {
    switch (field.type) {
      case 'checkbox':
        values[field.id] = false;
        break;
      case 'hyperlink':
        values[field.id] = { label: '', url: '' };
        break;
      case 'list':
      case 'multiselect':
        values[field.id] = [];
        break;
      case 'number':
        values[field.id] = '';
        break;
      default:
        values[field.id] = '';
    }
  }
  return { id: generateId(), values };
}

export const useResumeStore = create<ResumeStore>((set, get) => ({
  // Initial state
  resumes: [],
  currentResumeId: null,
  ui: {
    activeTab: 'content',
    zoom: 100,
    isFullscreen: false,
    isPreviewMode: false,
    isMobilePreview: false,
    collapsedSections: [],
    collapsedEntries: {},
    unsavedChanges: false,
    dirtyEntries: {},
  },
  history: [],
  historyIndex: -1,

  // Resume CRUD
  setResumes: (resumes) => set({ resumes }),

  setCurrentResumeId: (id) => set({ currentResumeId: id }),

  getCurrentResume: () => {
    const { resumes, currentResumeId } = get();
    return resumes.find(r => r.id === currentResumeId);
  },

  updateResume: (id, updates) => set(state => ({
    resumes: state.resumes.map(r => r.id === id ? touch({ ...r, ...updates }) : r),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  createResume: (title, templateId) => {
    const id = generateId();
    const now = new Date().toISOString();
    const resume: Resume = {
      id,
      title,
      version: 1,
      personalInformation: {
        fullName: '',
        jobTitle: '',
        email: '',
        phone: '',
        location: '',
        summary: '',
        customLinks: [],
      },
      sections: [],
      customization: { ...DEFAULT_CUSTOMIZATION },
      templateId,
      createdAt: now,
      updatedAt: now,
    };
    set(state => ({
      resumes: [...state.resumes, resume],
      currentResumeId: id,
      ui: { ...state.ui, unsavedChanges: false },
    }));
    return id;
  },

  deleteResume: (id) => set(state => ({
    resumes: state.resumes.filter(r => r.id !== id),
    currentResumeId: state.currentResumeId === id ? null : state.currentResumeId,
  })),

  renameResume: (id, title) => set(state => ({
    resumes: state.resumes.map(r => r.id === id ? { ...r, title } : r),
  })),

  duplicateResume: (id) => set(state => {
    const original = state.resumes.find(r => r.id === id);
    if (!original) return state;
    const copy: Resume = {
      ...JSON.parse(JSON.stringify(original)),
      id: generateId(),
      title: `${original.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return { resumes: [...state.resumes, copy] };
  }),

  // Personal Info
  updatePersonalInfo: (updates) => set(state => {
    const resume = state.resumes.find(r => r.id === state.currentResumeId);
    if (!resume) return state;
    return {
      resumes: state.resumes.map(r =>
        r.id === state.currentResumeId
          ? touch({ ...r, personalInformation: { ...r.personalInformation, ...updates } })
          : r
      ),
      ui: { ...state.ui, unsavedChanges: true },
    };
  }),

  // Sections
  addSection: (section) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({ ...r, sections: [...r.sections, section] })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  removeSection: (sectionId) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({ ...r, sections: r.sections.filter(s => s.id !== sectionId) })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  updateSection: (sectionId, updates) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({
            ...r,
            sections: r.sections.map(s => s.id === sectionId ? { ...s, ...updates } : s),
          })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  reorderSections: (fromIndex, toIndex) => set(state => ({
    resumes: state.resumes.map(r => {
      if (r.id !== state.currentResumeId) return r;
      const sections = [...r.sections];
      const [moved] = sections.splice(fromIndex, 1);
      sections.splice(toIndex, 0, moved);
      return touch({ ...r, sections });
    }),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  duplicateSection: (sectionId) => set(state => {
    const resume = state.resumes.find(r => r.id === state.currentResumeId);
    if (!resume) return state;
    const section = resume.sections.find(s => s.id === sectionId);
    if (!section) return state;
    const copy: Section = {
      ...JSON.parse(JSON.stringify(section)),
      id: generateId(),
      title: `${section.title} (Copy)`,
      entries: section.entries.map(e => ({
        ...JSON.parse(JSON.stringify(e)),
        id: generateId(),
      })),
    };
    const idx = resume.sections.findIndex(s => s.id === sectionId);
    const sections = [...resume.sections];
    sections.splice(idx + 1, 0, copy);
    return {
      resumes: state.resumes.map(r =>
        r.id === state.currentResumeId ? touch({ ...r, sections }) : r
      ),
      ui: { ...state.ui, unsavedChanges: true },
    };
  }),

  // Fields
  addField: (sectionId, field) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({
            ...r,
            sections: r.sections.map(s =>
              s.id === sectionId ? { ...s, fields: [...s.fields, field] } : s
            ),
          })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  removeField: (sectionId, fieldId) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({
            ...r,
            sections: r.sections.map(s =>
              s.id === sectionId
                ? {
                    ...s,
                    fields: s.fields.filter(f => f.id !== fieldId),
                    entries: s.entries.map(e => {
                      const { [fieldId]: _, ...rest } = e.values;
                      return { ...e, values: rest };
                    }),
                  }
                : s
            ),
          })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  updateField: (sectionId, fieldId, updates) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({
            ...r,
            sections: r.sections.map(s =>
              s.id === sectionId
                ? {
                    ...s,
                    fields: s.fields.map(f => f.id === fieldId ? { ...f, ...updates } : f),
                  }
                : s
            ),
          })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  // Entries
  addEntry: (sectionId) => set(state => {
    const resume = state.resumes.find(r => r.id === state.currentResumeId);
    if (!resume) return state;
    const section = resume.sections.find(s => s.id === sectionId);
    if (!section) return state;
    const entry = createDefaultEntry(section.fields);
    return {
      resumes: state.resumes.map(r =>
        r.id === state.currentResumeId
          ? touch({
              ...r,
              sections: r.sections.map(s =>
                s.id === sectionId ? { ...s, entries: [...s.entries, entry] } : s
              ),
            })
          : r
      ),
      ui: { ...state.ui, unsavedChanges: true },
    };
  }),

  removeEntry: (sectionId, entryId) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({
            ...r,
            sections: r.sections.map(s =>
              s.id === sectionId
                ? { ...s, entries: s.entries.filter(e => e.id !== entryId) }
                : s
            ),
          })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  updateEntry: (sectionId, entryId, fieldId, value) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({
            ...r,
            sections: r.sections.map(s =>
              s.id === sectionId
                ? {
                    ...s,
                    entries: s.entries.map(e =>
                      e.id === entryId
                        ? { ...e, values: { ...e.values, [fieldId]: value } }
                        : e
                    ),
                  }
                : s
            ),
          })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  // Customization
  updateCustomization: (updates) => set(state => ({
    resumes: state.resumes.map(r =>
      r.id === state.currentResumeId
        ? touch({ ...r, customization: { ...r.customization, ...updates } })
        : r
    ),
    ui: { ...state.ui, unsavedChanges: true },
  })),

  // UI
  setUI: (updates) => set(state => ({
    ui: { ...state.ui, ...updates },
  })),

  // History
  markSaved: () => set(state => ({
    ui: { ...state.ui, unsavedChanges: false },
  })),

  hasUnsavedChanges: () => get().ui.unsavedChanges,

  pushHistory: () => set(state => {
    const resume = state.resumes.find(r => r.id === state.currentResumeId);
    if (!resume) return state;
    const entry: HistoryEntry = {
      id: generateId(),
      resume: JSON.parse(JSON.stringify(resume)),
      timestamp: Date.now(),
    };
    const history = state.history.slice(0, state.historyIndex + 1);
    history.push(entry);
    if (history.length > MAX_HISTORY) history.shift();
    return { history, historyIndex: history.length - 1 };
  }),

  undo: () => set(state => {
    if (state.historyIndex < 0) return state;
    const entry = state.history[state.historyIndex];
    if (!entry) return state;
    return {
      resumes: state.resumes.map(r =>
        r.id === state.currentResumeId ? JSON.parse(JSON.stringify(entry.resume)) : r
      ),
      historyIndex: state.historyIndex - 1,
      ui: { ...state.ui, unsavedChanges: true },
    };
  }),

  redo: () => set(state => {
    if (state.historyIndex >= state.history.length - 2) return state;
    const entry = state.history[state.historyIndex + 2];
    if (!entry) return state;
    return {
      resumes: state.resumes.map(r =>
        r.id === state.currentResumeId ? JSON.parse(JSON.stringify(entry.resume)) : r
      ),
      historyIndex: state.historyIndex + 1,
      ui: { ...state.ui, unsavedChanges: true },
    };
  }),
}));
