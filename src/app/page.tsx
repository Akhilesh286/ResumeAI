"use client";

import { ResumeProvider } from "@/lib/ResumeProvider";
import { Sidebar } from "@/components/Editor/Sidebar";
import { Preview } from "@/components/Editor/Preview";

export default function Home() {
  return (
    <ResumeProvider>
      <div className="h-full flex">
        <Sidebar />
        <Preview />
      </div>
    </ResumeProvider>
  );
}
