import { FieldType, RendererType, SectionColumn } from '@/types';
import {
  User, Briefcase, GraduationCap, Wrench, FolderKanban, Award,
  Languages, Heart, BookOpen, BadgeCheck, Users, FileText,
  Plus,
} from 'lucide-react';

export interface SectionTypeDefinition {
  type: string;
  title: string;
  repeatable: boolean;
  renderer: RendererType;
  columns: 1 | 2 | 3;
  icon: React.ComponentType<{ className?: string }>;
  fields: { label: string; type: FieldType; required: boolean; displayAs?: string; options?: string[] }[];
  column?: SectionColumn;
}

export const SECTION_TYPE_DEFINITIONS: SectionTypeDefinition[] = [
  {
    type: 'profile',
    title: 'Profile',
    repeatable: false,
    renderer: 'list',
    columns: 1,
    icon: User,
    fields: [
      { label: 'Content', type: 'textarea', required: false, displayAs: 'description' },
    ],
    column: 'left',
  },
  {
    type: 'experience',
    title: 'Experience',
    repeatable: true,
    renderer: 'timeline',
    columns: 1,
    icon: Briefcase,
    fields: [
      { label: 'Title', type: 'text', required: true, displayAs: 'title' },
      { label: 'Company', type: 'text', required: true, displayAs: 'subtitle' },
      { label: 'Location', type: 'text', required: false },
      { label: 'Start Date', type: 'date', required: true, displayAs: 'date' },
      { label: 'End Date', type: 'date', required: false, displayAs: 'date' },
      { label: 'Currently Working', type: 'checkbox', required: false },
      { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
      { label: 'Bullet Points', type: 'list', required: false, displayAs: 'description' },
    ],
  },
  {
    type: 'education',
    title: 'Education',
    repeatable: true,
    renderer: 'list',
    columns: 1,
    icon: GraduationCap,
    fields: [
      { label: 'Institution', type: 'text', required: true, displayAs: 'title' },
      { label: 'Degree', type: 'text', required: true, displayAs: 'subtitle' },
      { label: 'Location', type: 'text', required: false },
      { label: 'Start Date', type: 'date', required: true, displayAs: 'date' },
      { label: 'End Date', type: 'date', required: false, displayAs: 'date' },
      { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
    ],
  },
  {
    type: 'skills',
    title: 'Skills',
    repeatable: false,
    renderer: 'tags',
    columns: 1,
    icon: Wrench,
    fields: [
      { label: 'Category', type: 'text', required: false, displayAs: 'title' },
      { label: 'Skills', type: 'list', required: false, displayAs: 'tags' },
    ],
    column: 'right',
  },
  {
    type: 'projects',
    title: 'Projects',
    repeatable: true,
    renderer: 'cards',
    columns: 1,
    icon: FolderKanban,
    fields: [
      { label: 'Project Name', type: 'text', required: true, displayAs: 'title' },
      { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
      { label: 'Tech Stack', type: 'text', required: false, displayAs: 'tags' },
      { label: 'URL', type: 'hyperlink', required: false, displayAs: 'link' },
      { label: 'Start Date', type: 'date', required: false, displayAs: 'date' },
      { label: 'End Date', type: 'date', required: false, displayAs: 'date' },
      { label: 'Highlights', type: 'textarea', required: false, displayAs: 'description' },
    ],
  },
  {
    type: 'awards',
    title: 'Awards',
    repeatable: true,
    renderer: 'list',
    columns: 1,
    icon: Award,
    fields: [
      { label: 'Award Title', type: 'text', required: true, displayAs: 'title' },
      { label: 'Issuer', type: 'text', required: false, displayAs: 'subtitle' },
      { label: 'Date', type: 'date', required: false, displayAs: 'date' },
      { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
    ],
    column: 'right',
  },
  {
    type: 'certifications',
    title: 'Certifications',
    repeatable: true,
    renderer: 'cards',
    columns: 1,
    icon: BadgeCheck,
    fields: [
      { label: 'Title', type: 'text', required: true, displayAs: 'title' },
      { label: 'Issuer', type: 'text', required: true, displayAs: 'subtitle' },
      { label: 'Date', type: 'date', required: true, displayAs: 'date' },
      { label: 'Credential URL', type: 'hyperlink', required: false, displayAs: 'link' },
    ],
    column: 'right',
  },
  {
    type: 'languages',
    title: 'Languages',
    repeatable: true,
    renderer: 'list',
    columns: 1,
    icon: Languages,
    fields: [
      { label: 'Language', type: 'text', required: true, displayAs: 'title' },
      { label: 'Proficiency', type: 'select', required: false, options: ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'] },
    ],
    column: 'right',
  },
  {
    type: 'interests',
    title: 'Interests',
    repeatable: true,
    renderer: 'list',
    columns: 1,
    icon: Heart,
    fields: [
      { label: 'Interest', type: 'text', required: true, displayAs: 'title' },
    ],
    column: 'right',
  },
  {
    type: 'publications',
    title: 'Publications',
    repeatable: true,
    renderer: 'list',
    columns: 1,
    icon: BookOpen,
    fields: [
      { label: 'Title', type: 'text', required: true, displayAs: 'title' },
      { label: 'Publisher', type: 'text', required: false, displayAs: 'subtitle' },
      { label: 'Date', type: 'date', required: false, displayAs: 'date' },
      { label: 'URL', type: 'hyperlink', required: false, displayAs: 'link' },
      { label: 'Description', type: 'textarea', required: false, displayAs: 'description' },
    ],
  },
  {
    type: 'references',
    title: 'References',
    repeatable: true,
    renderer: 'list',
    columns: 1,
    icon: Users,
    fields: [
      { label: 'Name', type: 'text', required: true, displayAs: 'title' },
      { label: 'Company', type: 'text', required: false, displayAs: 'subtitle' },
      { label: 'Role', type: 'text', required: false },
      { label: 'Contact', type: 'text', required: false },
    ],
    column: 'right',
  },
  {
    type: 'custom',
    title: 'Custom Section',
    repeatable: false,
    renderer: 'list',
    columns: 1,
    icon: Plus,
    fields: [
      { label: 'Value', type: 'text', required: false },
    ],
  },
];

export function getSectionTypeDefinition(type: string): SectionTypeDefinition | undefined {
  return SECTION_TYPE_DEFINITIONS.find(d => d.type === type);
}
