"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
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

function SliderField({
  label,
  value,
  display,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  display?: string;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs text-muted-foreground">{label}</label>
        <span className="text-xs font-mono text-foreground">{display ?? value}</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
        min={min}
        max={max}
        step={step}
      />
    </div>
  );
}

export function CustomizationPanel() {
  const { resume, setCustomization } = useResumeStore();
  const c = resume.customization;

  return (
    <div className="p-4 space-y-5">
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
      <SliderField
        label="Font Size"
        value={c.fontSize}
        display={`${c.fontSize}pt`}
        onChange={(v) => setCustomization({ fontSize: v })}
        min={8}
        max={14}
        step={0.5}
      />

      {/* Section Spacing */}
      <SliderField
        label="Section Spacing"
        value={c.sectionSpacing}
        display={`${c.sectionSpacing}px`}
        onChange={(v) => setCustomization({ sectionSpacing: v })}
        min={8}
        max={32}
      />

      {/* Margin Horizontal */}
      <SliderField
        label="Margin Left/Right"
        value={c.marginHorizontal}
        display={`${c.marginHorizontal}px`}
        onChange={(v) => setCustomization({ marginHorizontal: v })}
        min={20}
        max={80}
      />

      {/* Margin Vertical */}
      <SliderField
        label="Margin Top/Bottom"
        value={c.marginVertical}
        display={`${c.marginVertical}px`}
        onChange={(v) => setCustomization({ marginVertical: v })}
        min={20}
        max={80}
      />

      {/* Line Height */}
      <SliderField
        label="Line Height"
        value={c.lineHeight}
        display={c.lineHeight.toFixed(1)}
        onChange={(v) => setCustomization({ lineHeight: v })}
        min={1}
        max={2}
        step={0.1}
      />
    </div>
  );
}
