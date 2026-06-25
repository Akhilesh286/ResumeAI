"use client";

import { createContext, useContext } from "react";
import type { ResumeData, Contact, Summary, Experience, Education, Skill, Certification, Language, Project, Reference, ResumeCustomization } from "@/data/resume";
import { defaultResume } from "@/data/resume";

export interface ResumeStore {
  resume: ResumeData;
  setContact: (contact: Contact) => void;
  setSummary: (summary: Summary) => void;
  addExperience: () => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addCertification: () => void;
  updateCertification: (id: string, cert: Partial<Certification>) => void;
  removeCertification: (id: string) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, lang: Partial<Language>) => void;
  removeLanguage: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, proj: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addReference: () => void;
  updateReference: (id: string, ref: Partial<Reference>) => void;
  removeReference: (id: string) => void;
  setCustomization: (customization: Partial<ResumeCustomization>) => void;
  importResume: (data: ResumeData) => void;
}

export const ResumeContext = createContext<ResumeStore>({
  resume: defaultResume,
  setContact: () => {},
  setSummary: () => {},
  addExperience: () => {},
  updateExperience: () => {},
  removeExperience: () => {},
  addEducation: () => {},
  updateEducation: () => {},
  removeEducation: () => {},
  addSkill: () => {},
  updateSkill: () => {},
  removeSkill: () => {},
  addCertification: () => {},
  updateCertification: () => {},
  removeCertification: () => {},
  addLanguage: () => {},
  updateLanguage: () => {},
  removeLanguage: () => {},
  addProject: () => {},
  updateProject: () => {},
  removeProject: () => {},
  addReference: () => {},
  updateReference: () => {},
  removeReference: () => {},
  setCustomization: () => {},
  importResume: () => {},
});

export const useResumeStore = () => useContext(ResumeContext);
