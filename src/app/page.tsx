"use client";

import { ResumeProvider } from "@/lib/ResumeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/Editor/Sidebar";
import { Preview } from "@/components/Editor/Preview";

export default function Home() {
  return (
    <ResumeProvider>
      <div className="h-dvh flex flex-col">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <Preview />
        </div>
      </div>
    </ResumeProvider>
  );
}
