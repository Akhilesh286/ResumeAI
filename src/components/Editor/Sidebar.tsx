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
} from "lucide-react";

const tabs = [
  { id: "contact", label: "Contact", icon: UserIcon },
  { id: "summary", label: "Summary", icon: FileTextIcon },
  { id: "experience", label: "Experience", icon: BriefcaseIcon },
  { id: "education", label: "Education", icon: GraduationCapIcon },
  { id: "skills", label: "Skills", icon: WrenchIcon },
  { id: "certifications", label: "Certs", icon: AwardIcon },
  { id: "languages", label: "Languages", icon: GlobeIcon },
  { id: "projects", label: "Projects", icon: FolderKanbanIcon },
  { id: "references", label: "References", icon: UsersIcon },
  { id: "customize", label: "Customize", icon: PaletteIcon },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Sidebar() {
  const [activeTab, setActiveTab] = useState<TabId>("contact");

  return (
    <div className="w-[40%] min-w-[320px] max-w-[480px] border-r border-border bg-card flex flex-col">
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as TabId)}
        className="flex flex-col flex-1"
      >
        <TabsList className="flex-wrap gap-0.5 p-2 rounded-none border-b border-border bg-muted/50 h-auto justify-start">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="text-[11px] px-2 py-1 h-auto data-active:bg-background"
              >
                <Icon className="size-3" />
                {tab.label}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-4">
            <TabsContent value="contact">
              <ContactForm />
            </TabsContent>
            <TabsContent value="summary">
              <SummaryForm />
            </TabsContent>
            <TabsContent value="experience">
              <ExperienceForm />
            </TabsContent>
            <TabsContent value="education">
              <EducationForm />
            </TabsContent>
            <TabsContent value="skills">
              <SkillsForm />
            </TabsContent>
            <TabsContent value="certifications">
              <CertificationsForm />
            </TabsContent>
            <TabsContent value="languages">
              <LanguagesForm />
            </TabsContent>
            <TabsContent value="projects">
              <ProjectsForm />
            </TabsContent>
            <TabsContent value="references">
              <ReferencesForm />
            </TabsContent>
            <TabsContent value="customize">
              <CustomizationPanel />
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </div>
  );
}
