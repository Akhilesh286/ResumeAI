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
import { MaximizeIcon, FileTextIcon, XIcon } from "lucide-react";

export function Navbar() {
  const { resume } = useResumeStore();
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

      <Dialog open={fullscreen} onOpenChange={setFullscreen}>
        <Button variant="outline" size="sm" onClick={() => setFullscreen(true)}>
          <MaximizeIcon className="size-4" />
          <span className="hidden sm:inline">Fullscreen</span>
        </Button>
        <DialogContent
          className="max-w-[100vw] w-screen h-dvh p-0 overflow-hidden rounded-none"
          showCloseButton={false}
        >
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-3 right-3 z-10"
              />
            }
          >
            <XIcon className="size-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
          <DialogTitle className="sr-only">Resume Preview</DialogTitle>
          <div className="flex items-center justify-center w-full h-full overflow-auto bg-muted p-4">
            <ClassicSingleColumn resume={resume} />
          </div>
        </DialogContent>
      </Dialog>
    </nav>
  );
}
