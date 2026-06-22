'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, MoreHorizontal, FileText, Copy, Trash2, Pencil } from 'lucide-react';
import { useResumeStore } from '@/store';
import { mockResumes } from '@/data/mockResumes';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { TemplateId, Resume } from '@/types';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { generateId, formatDate } from '@/lib/utils';

const TEMPLATES = [
  { id: 'modern' as TemplateId, name: 'Modern', description: 'Clean and contemporary design with accent colors' },
  { id: 'professional' as TemplateId, name: 'Professional', description: 'Traditional layout for corporate environments' },
  { id: 'minimal' as TemplateId, name: 'Minimal', description: 'Simple and elegant with plenty of whitespace' },
  { id: 'blank' as TemplateId, name: 'Start From Blank', description: 'Empty resume with personal info only' },
];

function CreateResumeCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-accent/50 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      aria-label="Create new resume"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
        <Plus className="h-6 w-6 text-primary" />
      </div>
      <span className="text-sm font-medium text-muted-foreground">New Resume</span>
    </button>
  );
}

function ResumeCard({ resume, onDelete, onRename, onDuplicate }: {
  resume: Resume;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onDuplicate: (id: string) => void;
}) {
  const router = useRouter();
  const [isRenaming, setIsRenaming] = useState(false);
  const [newTitle, setNewTitle] = useState(resume.title);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);

  return (
    <div className="group relative flex flex-col rounded-lg border border-border bg-card hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => router.push(`/resume/${resume.id}`)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); router.push(`/resume/${resume.id}`); } }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${resume.title}`}
    >
      <div className="flex flex-col p-4 text-left rounded-t-lg">
        <div className="h-40 rounded-md bg-muted flex items-center justify-center mb-3 overflow-hidden">
          <FileText className="h-12 w-12 text-muted-foreground/40" />
        </div>
        {isRenaming ? (
          <form onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); onRename(resume.id, newTitle); setIsRenaming(false); }}
            className="flex gap-2"
          >
            <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="h-8 text-sm" autoFocus />
            <Button type="submit" size="sm" variant="ghost" className="h-8">Save</Button>
          </form>
        ) : (
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-sm truncate">{resume.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {formatDate(resume.updatedAt)}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-background/80 backdrop-blur-sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setIsRenaming(true)}>
              <Pencil className="h-4 w-4 mr-2" /> Rename
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDuplicate(resume.id)}>
              <Copy className="h-4 w-4 mr-2" /> Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setShowDeleteAlert(true)} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => onDelete(resume.id)}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export function Dashboard() {
  const router = useRouter();
  const { resumes, setResumes, deleteResume, duplicateResume, renameResume, createResume } = useResumeStore();
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  useEffect(() => {
    if (resumes.length === 0) {
      setResumes(mockResumes);
    }
  }, [resumes.length, setResumes]);

  useEffect(() => {
    const hasUnsaved = useResumeStore.getState().hasUnsavedChanges();
    if (hasUnsaved) {
      const handler = (e: BeforeUnloadEvent) => {
        e.preventDefault();
        e.returnValue = '';
      };
      window.addEventListener('beforeunload', handler);
      return () => window.removeEventListener('beforeunload', handler);
    }
  }, []);

  const handleCreateResume = (templateId: TemplateId) => {
    const id = createResume('Untitled Resume', templateId);
    setShowTemplateModal(false);
    const hasUnsaved = useResumeStore.getState().hasUnsavedChanges();
    if (hasUnsaved) {
      setShowUnsavedModal(true);
      setPendingAction(() => () => router.push(`/resume/${id}`));
    } else {
      router.push(`/resume/${id}`);
    }
  };

  const handleDelete = (id: string) => {
    deleteResume(id);
  };

  const handleDuplicate = (id: string) => {
    duplicateResume(id);
  };

  const handleRename = (id: string, title: string) => {
    renameResume(id, title);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Resume Builder</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">My Resumes</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <CreateResumeCard onClick={() => setShowTemplateModal(true)} />
          {resumes.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onDelete={handleDelete}
              onRename={handleRename}
              onDuplicate={handleDuplicate}
            />
          ))}
        </div>
      </main>

      <Dialog open={showTemplateModal} onOpenChange={setShowTemplateModal}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Choose a Template</DialogTitle>
            <DialogDescription>Select a template to start building your resume</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
            {TEMPLATES.map((template) => (
              <button
                key={template.id}
                onClick={() => handleCreateResume(template.id)}
                className="flex flex-col items-center p-6 rounded-lg border border-border hover:border-primary hover:bg-accent/50 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                <div className="w-full h-32 rounded-md bg-muted flex items-center justify-center mb-3">
                  <FileText className="h-8 w-8 text-muted-foreground/40" />
                </div>
                <h3 className="font-medium text-sm">{template.name}</h3>
                <p className="text-xs text-muted-foreground text-center mt-1">{template.description}</p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showUnsavedModal} onOpenChange={setShowUnsavedModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Unsaved Changes</DialogTitle>
            <DialogDescription>You have unsaved changes. What would you like to do?</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setShowUnsavedModal(false); setPendingAction(null); }}>Cancel</Button>
            <Button variant="secondary" onClick={() => {
              useResumeStore.getState().markSaved();
              setShowUnsavedModal(false);
              pendingAction?.();
            }}>Discard</Button>
            <Button onClick={() => {
              useResumeStore.getState().markSaved();
              setShowUnsavedModal(false);
              pendingAction?.();
            }}>Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
