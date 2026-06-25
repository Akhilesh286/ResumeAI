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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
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
} from "lucide-react";

const sections = [
  { id: "contact", label: "Contact", icon: UserIcon },
  { id: "summary", label: "Summary", icon: FileTextIcon },
  { id: "experience", label: "Experience", icon: BriefcaseIcon },
  { id: "education", label: "Education", icon: GraduationCapIcon },
  { id: "skills", label: "Skills", icon: WrenchIcon },
  { id: "certifications", label: "Certifications", icon: AwardIcon },
  { id: "languages", label: "Languages", icon: GlobeIcon },
  { id: "projects", label: "Projects", icon: FolderKanbanIcon },
  { id: "references", label: "References", icon: UsersIcon },
] as const;

type SectionId = (typeof sections)[number]["id"];

const formComponents: Record<SectionId, React.FC> = {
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

export function Sidebar() {
  const [activeTab, setActiveTab] = useState<"content" | "customization">("content");
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  const ActiveForm = activeSection ? formComponents[activeSection] : null;

  return (
    <div className="w-[40%] min-w-[320px] max-w-[480px] border-r border-border bg-card flex flex-col">
      <Tabs
        value={activeTab}
        onValueChange={(v) => {
          setActiveTab(v as "content" | "customization");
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
        </TabsList>

        <ScrollArea className="flex-1">
          <div className="p-3">
            <TabsContent value="content">
              {activeSection === null ? (
                <div className="space-y-1">
                  {sections.map((sec) => {
                    const Icon = sec.icon;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => setActiveSection(sec.id)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors text-left"
                      >
                        <Icon className="size-4 text-primary" />
                        <span className="flex-1">{sec.label}</span>
                        <ChevronRightIcon className="size-4" />
                      </button>
                    );
                  })}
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
      </Tabs>
    </div>
  );
}
