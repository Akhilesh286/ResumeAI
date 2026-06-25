"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { ClassicSingleColumn } from "@/components/templates/ClassicSingleColumn";
import { useRef, useState } from "react";
import { exportPdf } from "@/lib/exportPdf";
import { Button } from "@/components/ui/button";
import { ZoomInIcon, ZoomOutIcon, FileDownIcon, DownloadIcon, UploadIcon } from "lucide-react";

export function Preview() {
  const { resume, importResume } = useResumeStore();
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [exporting, setExporting] = useState(false);
  const [zoom, setZoom] = useState(0.6);

  const handleExport = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      const el = previewRef.current.querySelector('[data-resume-preview]') as HTMLElement;
      if (el) {
        await exportPdf(el, resume.contact.fullName.replace(/\s+/g, "_") || "resume");
      }
    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      setExporting(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${resume.contact.fullName.replace(/\s+/g, "_") || "resume"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        importResume(data);
      } catch (err) {
        console.error("JSON import failed:", err);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const pageHeight = 1123;
  const pageWidth = 794;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-card">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setZoom((z) => Math.max(0.3, z - 0.1))}
          >
            <ZoomOutIcon className="size-4" />
          </Button>
          <span className="text-xs text-muted-foreground w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setZoom((z) => Math.min(1, z + 0.1))}
          >
            <ZoomInIcon className="size-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExportJson}>
            <DownloadIcon className="size-3.5" />
            Export JSON
          </Button>
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
            <UploadIcon className="size-3.5" />
            Import JSON
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportJson}
            className="hidden"
          />
          <Button size="sm" onClick={handleExport} disabled={exporting}>
            <FileDownIcon className="size-3.5" />
            {exporting ? "Exporting..." : "PDF"}
          </Button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-auto flex justify-center p-4 bg-muted/30">
        <div
          ref={previewRef}
          style={{
            width: `${pageWidth}px`,
            height: `${pageHeight}px`,
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
            borderRadius: "4px",
            flexShrink: 0,
          }}
        >
          <div data-resume-preview>
            <ClassicSingleColumn resume={resume} scale={zoom} />
          </div>
        </div>
      </div>
    </div>
  );
}
