"use client";

import { useState, useRef, useEffect } from "react";
import { useResumeStore } from "@/lib/useResumeStore";
import { ClassicSingleColumn } from "@/components/templates/ClassicSingleColumn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { MaximizeIcon, FileTextIcon, XIcon, SunIcon, MoonIcon } from "lucide-react";
import { useTheme } from "@/lib/ThemeProvider";

export function Navbar() {
  const { resume } = useResumeStore();
  const { theme, toggleTheme } = useTheme();
  const [title, setTitle] = useState("Untitled Resume");
  const [editing, setEditing] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  return (
    <nav className="flex items-center justify-between px-4 py-2 border-b border-border bg-card">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FileTextIcon className="size-4 text-primary" />
          Resume Builder
        </div>
        <span className="text-muted-foreground">/</span>
        {editing ? (
          <Input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setEditing(false);
            }}
            className="h-7 w-48 text-sm"
          />
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-text"
          >
            {title}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" onClick={toggleTheme} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
          {theme === "dark" ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
        </Button>

        <Dialog open={fullscreen} onOpenChange={setFullscreen}>
          <Button variant="outline" size="sm" onClick={() => setFullscreen(true)}>
            <MaximizeIcon className="size-4" />
            <span className="hidden sm:inline">Fullscreen</span>
          </Button>
        <DialogContent
  className="
    w-full
    h-full
    overflow-hidden
    bg-transparent
  "
  showCloseButton={false}
>
  {/* Close Button */}
  <DialogClose
    render={
      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute top-4 right-4 z-20 rounded-full"
      />
    }
  >
    <XIcon className="size-4" />
  </DialogClose>

  {/* Preview Area */}
  <div className="h-full w-full overflow-auto bg-transparent">
    <div className="min-h-full flex justify-center items-start py-10 px-16">
      <div className="shadow-2xl bg-white">
        <ClassicSingleColumn
          resume={resume}
          scale={1}
        />
      </div>
    </div>
  </div>
</DialogContent>
      </Dialog>
      </div>
    </nav>
  );
}
