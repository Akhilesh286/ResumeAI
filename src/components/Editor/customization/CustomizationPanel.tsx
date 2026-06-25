"use client";

import { useResumeStore } from "@/lib/useResumeStore";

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
      <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Customization</h3>

      {/* Theme Color */}
      <div>
        <label className="block text-[10px] text-gray-400 mb-1">Primary Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={c.primaryColor}
            onChange={(e) => setCustomization({ primaryColor: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer border border-gray-600"
          />
          <input
            value={c.primaryColor}
            onChange={(e) => setCustomization({ primaryColor: e.target.value })}
            className="flex-1 bg-gray-700 text-white text-xs px-2 py-1.5 rounded border border-gray-600 focus:border-blue-500 focus:outline-none font-mono"
          />
        </div>
      </div>

      {/* Font */}
      <div>
        <label className="block text-[10px] text-gray-400 mb-1">Font</label>
        <select
          value={c.fontFamily}
          onChange={(e) => setCustomization({ fontFamily: e.target.value })}
          className="w-full bg-gray-700 text-white text-xs px-2 py-1.5 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
        >
          {FONTS.map((f) => (
            <option key={f} value={f}>{f.split(",")[0]}</option>
          ))}
        </select>
      </div>

      {/* Font Size */}
      <div>
        <label className="block text-[10px] text-gray-400 mb-1">Font Size: {c.fontSize}pt</label>
        <input
          type="range"
          min="8"
          max="14"
          step="0.5"
          value={c.fontSize}
          onChange={(e) => setCustomization({ fontSize: parseFloat(e.target.value) })}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Section Spacing */}
      <div>
        <label className="block text-[10px] text-gray-400 mb-1">Section Spacing: {c.sectionSpacing}px</label>
        <input
          type="range"
          min="8"
          max="32"
          value={c.sectionSpacing}
          onChange={(e) => setCustomization({ sectionSpacing: parseInt(e.target.value) })}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Page Margin */}
      <div>
        <label className="block text-[10px] text-gray-400 mb-1">Page Margin: {c.pageMargin}px</label>
        <input
          type="range"
          min="20"
          max="80"
          value={c.pageMargin}
          onChange={(e) => setCustomization({ pageMargin: parseInt(e.target.value) })}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Line Height */}
      <div>
        <label className="block text-[10px] text-gray-400 mb-1">Line Height: {c.lineHeight}</label>
        <input
          type="range"
          min="1"
          max="2"
          step="0.1"
          value={c.lineHeight}
          onChange={(e) => setCustomization({ lineHeight: parseFloat(e.target.value) })}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Section Visibility */}
      <div>
        <label className="block text-[10px] text-gray-400 mb-2">Visible Sections</label>
        {sections.map((s) => (
          <label key={s.key} className="flex items-center gap-2 text-xs text-gray-300 mb-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={!!c[s.key]}
              onChange={() => toggleSection(s.key)}
              className="accent-blue-500"
            />
            {s.label}
          </label>
        ))}
      </div>
    </div>
  );
}
