'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Save, Monitor, Maximize, ZoomIn, ZoomOut } from 'lucide-react';
import { useResumeStore } from '@/store';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { ContentTab } from '@/components/editor/content-tab';
import { EditSectionTab } from '@/components/editor/edit-section-tab';
import { CustomizationTab } from '@/components/customization/customization-tab';
import { ResumePreview } from '@/components/preview/resume-preview';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useKeyboardShortcuts, useBeforeUnload } from '@/hooks';
import { ZOOM_LEVELS } from '@/constants';

export default function ResumeEditor() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const resume = useResumeStore((s) => s.resumes.find(r => r.id === id));
  const { ui, setUI, updateResume, markSaved, hasUnsavedChanges } = useResumeStore();
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [pendingRoute, setPendingRoute] = useState<string | null>(null);

  useKeyboardShortcuts();
  useBeforeUnload();

  useEffect(() => {
    if (!resume) return;
    useResumeStore.getState().setCurrentResumeId(id);
  }, [id, resume]);

  if (!resume) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Resume not found</p>
      </div>
    );
  }

  const handleSave = () => {
    markSaved();
  };

  const handleBack = () => {
    if (hasUnsavedChanges()) {
      setShowUnsavedModal(true);
      setPendingRoute('/');
    } else {
      router.push('/');
    }
  };

  const handleZoomIn = () => {
    const currentIdx = ZOOM_LEVELS.indexOf(ui.zoom as any);
    if (currentIdx < ZOOM_LEVELS.length - 1) {
      setUI({ zoom: ZOOM_LEVELS[currentIdx + 1] });
    }
  };

  const handleZoomOut = () => {
    const currentIdx = ZOOM_LEVELS.indexOf(ui.zoom as any);
    if (currentIdx > 0) {
      setUI({ zoom: ZOOM_LEVELS[currentIdx - 1] });
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={handleBack} aria-label="Back to dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Input
              value={resume.title}
              onChange={(e) => updateResume(id, { title: e.target.value })}
              className="h-8 w-48 md:w-64 text-sm font-medium border-none bg-transparent focus-visible:bg-accent"
            />
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={handleZoomOut} aria-label="Zoom out">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-xs text-muted-foreground w-10 text-center">{ui.zoom}%</span>
            <Button variant="ghost" size="icon" onClick={handleZoomIn} aria-label="Zoom in">
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setUI({ isFullscreen: true })} aria-label="Fullscreen preview">
              <Maximize className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setUI({ isMobilePreview: true })} aria-label="Preview">
              <Monitor className="h-4 w-4" />
            </Button>
            <Button variant="default" size="sm" onClick={handleSave}>
              <Save className="h-4 w-4 mr-1.5" />
              Save
            </Button>
            <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground ml-1">
              Ctrl+S
            </kbd>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-[400px] xl:w-[460px] border-r border-border overflow-y-auto flex-shrink-0">
          <Tabs value={ui.activeTab} onValueChange={(v) => setUI({ activeTab: v as 'content' | 'edit-section' | 'customization' })} className="p-4">
            <TabsList className="w-full mb-4">
              <TabsTrigger value="content" className="flex-1">Content</TabsTrigger>
              <TabsTrigger value="edit-section" className="flex-1">Edit Sections</TabsTrigger>
              <TabsTrigger value="customization" className="flex-1">Customization</TabsTrigger>
            </TabsList>
            {ui.activeTab === 'content' && <ContentTab />}
            {ui.activeTab === 'edit-section' && <EditSectionTab />}
            {ui.activeTab === 'customization' && <CustomizationTab />}
          </Tabs>
        </div>

        <div className="hidden md:flex flex-1 bg-muted/30 overflow-auto items-start justify-center p-8">
          <div style={{ transform: `scale(${ui.zoom / 100})`, transformOrigin: 'top center' }}>
            <ResumePreview resume={resume} />
          </div>
        </div>
      </div>

      {ui.isMobilePreview && (
        <Dialog open={ui.isMobilePreview} onOpenChange={(o) => setUI({ isMobilePreview: o })}>
          <DialogContent className="sm:max-w-[90vw] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Preview</DialogTitle>
            </DialogHeader>
            <ResumePreview resume={resume} />
          </DialogContent>
        </Dialog>
      )}

      {ui.isFullscreen && (
        <div className="fixed inset-0 z-50 bg-background overflow-y-auto p-8">
          <div className="max-w-[210mm] mx-auto">
            <Button variant="outline" className="mb-4" onClick={() => setUI({ isFullscreen: false })}>
              Close Preview
            </Button>
            <ResumePreview resume={resume} />
          </div>
        </div>
      )}

      <Dialog open={showUnsavedModal} onOpenChange={setShowUnsavedModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Unsaved Changes</DialogTitle>
            <DialogDescription>You have unsaved changes. Save before leaving?</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setShowUnsavedModal(false); setPendingRoute(null); }}>Cancel</Button>
            <Button variant="secondary" onClick={() => { markSaved(); setShowUnsavedModal(false); if (pendingRoute) router.push(pendingRoute); }}>Discard</Button>
            <Button onClick={() => { markSaved(); setShowUnsavedModal(false); if (pendingRoute) router.push(pendingRoute); }}>Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
