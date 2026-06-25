"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const FONTS = [
  "Inter, sans-serif",
  "Arial, sans-serif",
  "Helvetica, sans-serif",
  "Georgia, serif",
  "Times New Roman, serif",
  "Courier New, monospace",
  "Calibri, sans-serif",
  "Segoe UI, sans-serif",
];

export function CustomizationPanel() {
  const { resume, setCustomization } = useResumeStore();
  const c = resume.customization;

  const toggleSection = (key: keyof typeof c, value?: boolean) => {
    setCustomization({ [key]: value ?? !c[key] });
  };

  const sections = [
    { key: "showSummary" as const, label: "Summary" },
    { key: "showExperience" as const, label: "Experience" },
    { key: "showEducation" as const, label: "Education" },
    { key: "showSkills" as const, label: "Skills" },
    { key: "showCertifications" as const, label: "Certifications" },
    { key: "showLanguages" as const, label: "Languages" },
    { key: "showProjects" as const, label: "Projects" },
    { key: "showReferences" as const, label: "References" },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Customization</h3>

      {/* Theme Color */}
      <div>
        <label className="text-xs text-muted-foreground mb-1 block">Primary Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={c.primaryColor}
            onChange={(e) => setCustomization({ primaryColor: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer border border-border"
          />
          <Input
            value={c.primaryColor}
            onChange={(e) => setCustomization({ primaryColor: e.target.value })}
            className="flex-1 font-mono"
          />
        </div>
      </div>

      {/* Font */}
      <div>
        <label className="text-xs text-muted-foreground mb-1 block">Font</label>
        <Select
          value={c.fontFamily}
          onValueChange={(v) => v && setCustomization({ fontFamily: v })}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FONTS.map((f) => (
              <SelectItem key={f} value={f}>
                {f.split(",")[0]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Font Size */}
      <div>
        <label className="text-xs text-muted-foreground mb-1 block">
          Font Size: {c.fontSize}pt
        </label>
        <Slider
          value={[c.fontSize]}
          onValueChange={(v) => {
            const val = Array.isArray(v) ? v[0] : v;
            setCustomization({ fontSize: val });
          }}
          min={8}
          max={14}
          step={0.5}
        />
      </div>

      {/* Section Spacing */}
      <div>
        <label className="text-xs text-muted-foreground mb-1 block">
          Section Spacing: {c.sectionSpacing}px
        </label>
        <Slider
          value={[c.sectionSpacing]}
          onValueChange={(v) => {
            const val = Array.isArray(v) ? v[0] : v;
            setCustomization({ sectionSpacing: val });
          }}
          min={8}
          max={32}
        />
      </div>

      {/* Page Margin */}
      <div>
        <label className="text-xs text-muted-foreground mb-1 block">
          Page Margin: {c.pageMargin}px
        </label>
        <Slider
          value={[c.pageMargin]}
          onValueChange={(v) => {
            const val = Array.isArray(v) ? v[0] : v;
            setCustomization({ pageMargin: val });
          }}
          min={20}
          max={80}
        />
      </div>

      {/* Line Height */}
      <div>
        <label className="text-xs text-muted-foreground mb-1 block">
          Line Height: {c.lineHeight}
        </label>
        <Slider
          value={[c.lineHeight]}
          onValueChange={(v) => {
            const val = Array.isArray(v) ? v[0] : v;
            setCustomization({ lineHeight: val });
          }}
          min={1}
          max={2}
          step={0.1}
        />
      </div>

      {/* Section Visibility */}
      <div>
        <label className="text-xs text-muted-foreground mb-2 block">Visible Sections</label>
        {sections.map((s) => (
          <label
            key={s.key}
            className="flex items-center gap-2 text-xs text-muted-foreground mb-1.5 cursor-pointer"
          >
            <Checkbox
              checked={!!c[s.key]}
              onCheckedChange={() => toggleSection(s.key)}
            />
            {s.label}
          </label>
        ))}
      </div>
    </div>
  );
}
