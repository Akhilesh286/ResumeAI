"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { ClassicSingleColumn } from "@/components/templates/ClassicSingleColumn";
import { useRef, useState } from "react";
import { exportPdf } from "@/lib/exportPdf";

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
    <div className="flex-1 flex flex-col bg-gray-900 overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setZoom((z) => Math.max(0.3, z - 0.1))}
            className="text-gray-400 hover:text-white text-sm px-1"
          >
            −
          </button>
          <span className="text-xs text-gray-400 w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => setZoom((z) => Math.min(1, z + 0.1))}
            className="text-gray-400 hover:text-white text-sm px-1"
          >
            +
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportJson}
            className="bg-gray-700 hover:bg-gray-600 text-white text-xs px-3 py-1.5 rounded font-medium"
          >
            Export JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-gray-700 hover:bg-gray-600 text-white text-xs px-3 py-1.5 rounded font-medium"
          >
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            onClick={handleExport}
            disabled={exporting}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs px-4 py-1.5 rounded font-medium"
          >
            {exporting ? "Exporting..." : "Download PDF"}
          </button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-auto flex justify-center p-4">
        <div
          ref={previewRef}
          style={{
            width: `${pageWidth}px`,
            height: `${pageHeight}px`,
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
            borderRadius: "4px",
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
