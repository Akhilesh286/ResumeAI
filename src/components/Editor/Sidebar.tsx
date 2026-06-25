"use client";

import { useState } from "react";
import { ContactForm } from "@/components/Editor/sections/ContactForm";
import { SummaryForm } from "@/components/Editor/sections/SummaryForm";
import { ExperienceForm } from "@/components/Editor/sections/ExperienceForm";
import { EducationForm } from "@/components/Editor/sections/EducationForm";
import { SkillsForm } from "@/components/Editor/sections/SkillsForm";
import { CertificationsForm } from "@/components/Editor/sections/CertificationsForm";
import { LanguagesForm } from "@/components/Editor/sections/LanguagesForm";
import { ProjectsForm } from "@/components/Editor/sections/ProjectsForm";
import { ReferencesForm } from "@/components/Editor/sections/ReferencesForm";
import { CustomizationPanel } from "@/components/Editor/customization/CustomizationPanel";

const tabs = [
  { id: "contact", label: "Contact" },
  { id: "summary", label: "Summary" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "languages", label: "Languages" },
  { id: "projects", label: "Projects" },
  { id: "references", label: "References" },
  { id: "customize", label: "Customize" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Sidebar() {
  const [activeTab, setActiveTab] = useState<TabId>("contact");

  return (
    <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col h-full">
      {/* Tabs */}
      <div className="flex-shrink-0 flex flex-wrap gap-0.5 p-2 border-b border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-[10px] px-2 py-1 rounded transition-colors ${
              activeTab === tab.id
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {activeTab === "contact" && <ContactForm />}
        {activeTab === "summary" && <SummaryForm />}
        {activeTab === "experience" && <ExperienceForm />}
        {activeTab === "education" && <EducationForm />}
        {activeTab === "skills" && <SkillsForm />}
        {activeTab === "certifications" && <CertificationsForm />}
        {activeTab === "languages" && <LanguagesForm />}
        {activeTab === "projects" && <ProjectsForm />}
        {activeTab === "references" && <ReferencesForm />}
        {activeTab === "customize" && <CustomizationPanel />}
      </div>
    </div>
  );
}
