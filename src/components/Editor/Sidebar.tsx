"use client";

import { useState } from "react";
import { useResumeStore } from "@/lib/useResumeStore";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  UserIcon,
  FileTextIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  WrenchIcon,
  AwardIcon,
  GlobeIcon,
  FolderKanbanIcon,
  UsersIcon,
  PaletteIcon,
  LayoutListIcon,
  ChevronRightIcon,
  ArrowLeftIcon,
  EyeIcon,
  EyeOffIcon,
  Trash2Icon,
  PlusIcon,
  MessageCircleIcon,
} from "lucide-react";
import { AiChat } from "@/components/Editor/ai/AiChat";
import type { ResumeCustomization } from "@/data/resume";

interface SectionDef {
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  showKey: keyof ResumeCustomization;
  isList: boolean;
}

const sections: SectionDef[] = [
  { id: "contact", label: "Contact", icon: UserIcon, showKey: "showSummary", isList: false },
  { id: "summary", label: "Summary", icon: FileTextIcon, showKey: "showSummary", isList: false },
  { id: "experience", label: "Experience", icon: BriefcaseIcon, showKey: "showExperience", isList: true },
  { id: "education", label: "Education", icon: GraduationCapIcon, showKey: "showEducation", isList: true },
  { id: "skills", label: "Skills", icon: WrenchIcon, showKey: "showSkills", isList: true },
  { id: "certifications", label: "Certifications", icon: AwardIcon, showKey: "showCertifications", isList: true },
  { id: "languages", label: "Languages", icon: GlobeIcon, showKey: "showLanguages", isList: true },
  { id: "projects", label: "Projects", icon: FolderKanbanIcon, showKey: "showProjects", isList: true },
  { id: "references", label: "References", icon: UsersIcon, showKey: "showReferences", isList: true },
];

const formComponents: Record<string, React.FC> = {
  contact: ContactForm,
  summary: SummaryForm,
  experience: ExperienceForm,
  education: EducationForm,
  skills: SkillsForm,
  certifications: CertificationsForm,
  languages: LanguagesForm,
  projects: ProjectsForm,
  references: ReferencesForm,
};

const addFns: Record<string, () => void> = {
  experience: () => {},
  education: () => {},
  skills: () => {},
  certifications: () => {},
  languages: () => {},
  projects: () => {},
  references: () => {},
};

const clearFns: Record<string, () => void> = {
  summary: () => {},
  experience: () => {},
  education: () => {},
  skills: () => {},
  certifications: () => {},
  languages: () => {},
  projects: () => {},
  references: () => {},
};

export function Sidebar() {
  const {
    resume,
    setCustomization,
    setSummary,
    addExperience,
    removeExperience,
    addEducation,
    removeEducation,
    addSkill,
    removeSkill,
    addCertification,
    removeCertification,
    addLanguage,
    removeLanguage,
    addProject,
    removeProject,
    addReference,
    removeReference,
  } = useResumeStore();

  addFns.experience = addExperience;
  addFns.education = addEducation;
  addFns.skills = addSkill;
  addFns.certifications = addCertification;
  addFns.languages = addLanguage;
  addFns.projects = addProject;
  addFns.references = addReference;

  clearFns.summary = () => setSummary({ content: "" });
  clearFns.experience = () => resume.experience.forEach((e) => removeExperience(e.id));
  clearFns.education = () => resume.education.forEach((e) => removeEducation(e.id));
  clearFns.skills = () => resume.skills.forEach((s) => removeSkill(s.id));
  clearFns.certifications = () => resume.certifications.forEach((c) => removeCertification(c.id));
  clearFns.languages = () => resume.languages.forEach((l) => removeLanguage(l.id));
  clearFns.projects = () => resume.projects.forEach((p) => removeProject(p.id));
  clearFns.references = () => resume.references.forEach((r) => removeReference(r.id));

  const [activeTab, setActiveTab] = useState<"content" | "customization" | "ai">("content");
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addedSections, setAddedSections] = useState<Set<string>>(new Set(["contact"]));
  const [sectionToDelete, setSectionToDelete] = useState<SectionDef | null>(null);

  const c = resume.customization;
  const ActiveForm = activeSection ? formComponents[activeSection] : null;

  const visibleSections = sections.filter((s) => addedSections.has(s.id));

  const availableSections = sections.filter(
    (s) => s.id !== "contact" && !addedSections.has(s.id)
  );

  const handleAddSection = (sec: SectionDef) => {
    setAddedSections((prev) => new Set(prev).add(sec.id));
    setCustomization({ [sec.showKey]: true });
    if (addFns[sec.id]) addFns[sec.id]();
    setAddDialogOpen(false);
    setActiveSection(sec.id);
  };

  const handleToggleVisibility = (sec: SectionDef) => {
    setCustomization({ [sec.showKey]: !c[sec.showKey] });
  };

  const handleConfirmDelete = () => {
    if (!sectionToDelete) return;
    const sec = sectionToDelete;
    setAddedSections((prev) => {
      const next = new Set(prev);
      next.delete(sec.id);
      return next;
    });
    if (clearFns[sec.id]) clearFns[sec.id]();
    setCustomization({ [sec.showKey]: false });
    if (activeSection === sec.id) setActiveSection(null);
    setSectionToDelete(null);
  };

  const handleCancelDelete = () => {
    setSectionToDelete(null);
  };

  return (
    <div className="w-[40%] min-w-[320px] max-w-[480px] border-r border-border bg-card flex flex-col">
      <Tabs
        value={activeTab}
        onValueChange={(v) => {
          setActiveTab(v as "content" | "customization" | "ai");
          setActiveSection(null);
        }}
        className="flex flex-col flex-1"
      >
        <TabsList className="p-2 rounded-none border-b border-border bg-muted/50 h-auto w-full">
          <TabsTrigger value="content" className="text-xs px-3 py-1.5 h-auto data-active:bg-background flex-1">
            <LayoutListIcon className="size-3.5" />
            Content
          </TabsTrigger>
          <TabsTrigger value="customization" className="text-xs px-3 py-1.5 h-auto data-active:bg-background flex-1">
            <PaletteIcon className="size-3.5" />
            Customization
          </TabsTrigger>
          <TabsTrigger value="ai" className="text-xs px-3 py-1.5 h-auto data-active:bg-background flex-1">
            <MessageCircleIcon className="size-3.5" />
            AI Chat
          </TabsTrigger>
        </TabsList>

        {activeTab === "ai" ? (
          <AiChat />
        ) : (
          <ScrollArea className="flex-1">
            <div className="p-3">
              <TabsContent value="content">
                {activeSection === null ? (
                  <div className="space-y-1">
                    {visibleSections.map((sec) => {
                      const Icon = sec.icon;
                      const isVisible = sec.id === "contact" || c[sec.showKey];
                      return (
                        <div
                          key={sec.id}
                          className="flex items-center gap-1 rounded-lg hover:bg-muted/50 cursor-pointer"
                          onClick={() => setActiveSection(sec.id)}
                        >
                          <div className="flex-1 flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground">
                            <Icon className="size-4 text-primary shrink-0" />
                            <span className="flex-1">{sec.label}</span>
                          </div>
                          {sec.id !== "contact" && (
                            <div className="flex items-center gap-0.5 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); handleToggleVisibility(sec); }}
                                className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                                title={isVisible ? "Hide in preview" : "Show in preview"}
                              >
                                {isVisible ? <EyeIcon className="size-4" /> : <EyeOffIcon className="size-4" />}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setSectionToDelete(sec); }}
                                className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-red-400"
                                title="Remove section"
                              >
                                <Trash2Icon className="size-4" />
                              </button>
                            </div>
                          )}
                          <ChevronRightIcon className="size-4 text-muted-foreground shrink-0 pr-1" />
                        </div>
                      );
                    })}
                    {availableSections.length > 0 && (
                      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
                        <DialogTrigger render={<Button variant="outline" size="sm" className="w-full mt-3" />}>
                          <PlusIcon className="size-3.5" />
                          Add Section
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-sm">
                          <DialogTitle className="text-sm font-semibold">Add a Section</DialogTitle>
                          <div className="space-y-1 mt-2">
                            {availableSections.map((sec) => {
                              const Icon = sec.icon;
                              return (
                                <button
                                  key={sec.id}
                                  onClick={() => handleAddSection(sec)}
                                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors text-left"
                                >
                                  <Icon className="size-4 text-primary" />
                                  <span>{sec.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setActiveSection(null)}
                      >
                        <ArrowLeftIcon className="size-4" />
                      </Button>
                      <h3 className="text-sm font-semibold text-foreground">
                        {sections.find((s) => s.id === activeSection)?.label}
                      </h3>
                    </div>
                    {ActiveForm && <ActiveForm />}
                    <div className="flex justify-center">
                      <Button
                        onClick={() => setActiveSection(null)}
                        className="w-fit"
                        size="sm"
                      >
                        Done
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="customization">
                <CustomizationPanel />
              </TabsContent>
            </div>
          </ScrollArea>
        )}
      </Tabs>

      {/* Delete Confirmation Dialog */}
      <Dialog open={sectionToDelete !== null} onOpenChange={(open) => { if (!open) setSectionToDelete(null); }}>
        <DialogContent className="sm:max-w-sm">
          <DialogTitle>Delete Section</DialogTitle>
          <DialogDescription>
            Are you sure you want to remove <strong>{sectionToDelete?.label}</strong>?
            All data in this section will be permanently deleted.
          </DialogDescription>
          <DialogFooter className="mt-4">
            <DialogClose render={<Button variant="outline" />}>
              Cancel
            </DialogClose>
            <Button variant="destructive" onClick={handleConfirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
