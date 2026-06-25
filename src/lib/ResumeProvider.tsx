"use client";

import { useState, useCallback, type ReactNode } from "react";
import { ResumeContext } from "@/lib/useResumeStore";
import { defaultResume } from "@/data/resume";
import type { ResumeData, Contact, Summary, Experience, Education, Skill, Certification, Language, Project, Reference, ResumeCustomization } from "@/data/resume";

function generateId() {
  return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2, 11);
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResume] = useState<ResumeData>(defaultResume);

  const setContact = useCallback((contact: Contact) => {
    setResume((prev) => ({ ...prev, contact }));
  }, []);

  const setSummary = useCallback((summary: Summary) => {
    setResume((prev) => ({ ...prev, summary }));
  }, []);

  const addExperience = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: generateId(),
          company: "",
          position: "",
          location: "",
          startDate: "",
          endDate: "",
          current: false,
          description: "",
          bullets: [""],
        },
      ],
    }));
  }, []);

  const updateExperience = useCallback((id: string, exp: Partial<Experience>) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, ...exp } : e)),
    }));
  }, []);

  const removeExperience = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== id),
    }));
  }, []);

  const addEducation = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { id: generateId(), institution: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" },
      ],
    }));
  }, []);

  const updateEducation = useCallback((id: string, edu: Partial<Education>) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
    }));
  }, []);

  const removeEducation = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }, []);

  const addSkill = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      skills: [...prev.skills, { id: generateId(), category: "", items: "" }],
    }));
  }, []);

  const updateSkill = useCallback((id: string, skill: Partial<Skill>) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...skill } : s)),
    }));
  }, []);

  const removeSkill = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  }, []);

  const addCertification = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        { id: generateId(), name: "", issuer: "", date: "", url: "" },
      ],
    }));
  }, []);

  const updateCertification = useCallback((id: string, cert: Partial<Certification>) => {
    setResume((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...cert } : c)),
    }));
  }, []);

  const removeCertification = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  }, []);

  const addLanguage = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      languages: [...prev.languages, { id: generateId(), name: "", proficiency: "" }],
    }));
  }, []);

  const updateLanguage = useCallback((id: string, lang: Partial<Language>) => {
    setResume((prev) => ({
      ...prev,
      languages: prev.languages.map((l) => (l.id === id ? { ...l, ...lang } : l)),
    }));
  }, []);

  const removeLanguage = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      languages: prev.languages.filter((l) => l.id !== id),
    }));
  }, []);

  const addProject = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: generateId(), name: "", role: "", description: "", bullets: [""], url: "", startDate: "", endDate: "" },
      ],
    }));
  }, []);

  const updateProject = useCallback((id: string, proj: Partial<Project>) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...proj } : p)),
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const addReference = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      references: [
        ...prev.references,
        { id: generateId(), name: "", position: "", company: "", email: "", phone: "" },
      ],
    }));
  }, []);

  const updateReference = useCallback((id: string, ref: Partial<Reference>) => {
    setResume((prev) => ({
      ...prev,
      references: prev.references.map((r) => (r.id === id ? { ...r, ...ref } : r)),
    }));
  }, []);

  const removeReference = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      references: prev.references.filter((r) => r.id !== id),
    }));
  }, []);

  const setCustomization = useCallback((customization: Partial<ResumeCustomization>) => {
    setResume((prev) => ({
      ...prev,
      customization: { ...prev.customization, ...customization },
    }));
  }, []);

  const importResume = useCallback((data: ResumeData) => {
    setResume(data);
  }, []);

  return (
    <ResumeContext.Provider
      value={{
        resume,
        setContact,
        setSummary,
        addExperience,
        updateExperience,
        removeExperience,
        addEducation,
        updateEducation,
        removeEducation,
        addSkill,
        updateSkill,
        removeSkill,
        addCertification,
        updateCertification,
        removeCertification,
        addLanguage,
        updateLanguage,
        removeLanguage,
        addProject,
        updateProject,
        removeProject,
        addReference,
        updateReference,
        removeReference,
        setCustomization,
        importResume,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}
