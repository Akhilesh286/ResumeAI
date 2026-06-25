export interface Contact {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
}

export interface Summary {
  content: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  bullets: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface Skill {
  id: string;
  category: string;
  items: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: string;
}

export interface Project {
  id: string;
  name: string;
  role: string;
  description: string;
  bullets: string[];
  url: string;
  startDate: string;
  endDate: string;
}

export interface Reference {
  id: string;
  name: string;
  position: string;
  company: string;
  email: string;
  phone: string;
}

export interface ResumeCustomization {
  primaryColor: string;
  fontFamily: string;
  fontSize: number;
  sectionSpacing: number;
  showSummary: boolean;
  showExperience: boolean;
  showEducation: boolean;
  showSkills: boolean;
  showCertifications: boolean;
  showLanguages: boolean;
  showProjects: boolean;
  showReferences: boolean;
  showProfileImage: boolean;
  marginHorizontal: number;
  marginVertical: number;
  lineHeight: number;
}

export interface ResumeData {
  contact: Contact;
  summary: Summary;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  languages: Language[];
  projects: Project[];
  references: Reference[];
  customization: ResumeCustomization;
}

export const defaultResume: ResumeData = {
  contact: {
    fullName: "John Doe",
    email: "john.doe@email.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/johndoe",
    website: "johndoe.com",
  },
  summary: {
    content: "",
  },
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  languages: [],
  projects: [],
  references: [],
  customization: {
    primaryColor: "#2563eb",
    fontFamily: "Inter",
    fontSize: 11,
    sectionSpacing: 16,
    showSummary: false,
    showExperience: false,
    showEducation: false,
    showSkills: false,
    showCertifications: false,
    showLanguages: false,
    showProjects: false,
    showReferences: false,
    showProfileImage: false,
    marginHorizontal: 48,
    marginVertical: 48,
    lineHeight: 1.4,
  },
};
