'use client';

import { useResumeStore } from '@/store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { useState } from 'react';
import { generateId } from '@/lib/utils';
import type { PersonalInfo, CustomLink } from '@/types';

export function PersonalInfoForm() {
  const getCurrentResume = useResumeStore((s) => s.getCurrentResume);
  const updatePersonalInfo = useResumeStore((s) => s.updatePersonalInfo);
  const resume = getCurrentResume();
  const [deleteLinkId, setDeleteLinkId] = useState<string | null>(null);

  if (!resume) return null;

  const data = resume.personalInformation;

  const update = (field: keyof PersonalInfo, value: string | CustomLink[]) => {
    updatePersonalInfo({ [field]: value });
  };

  const addLink = () => {
    const newLink: CustomLink = { id: generateId(), label: '', url: '' };
    update('customLinks', [...data.customLinks, newLink]);
  };

  const updateLink = (id: string, field: keyof CustomLink, value: string) => {
    update('customLinks', data.customLinks.map(l => l.id === id ? { ...l, [field]: value } : l));
  };

  const removeLink = (id: string) => {
    update('customLinks', data.customLinks.filter(l => l.id !== id));
    setDeleteLinkId(null);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="profileImage">Profile Image URL</Label>
        <Input id="profileImage" value={data.profileImage ?? ''} onChange={(e) => update('profileImage', e.target.value)} placeholder="https://example.com/photo.jpg" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" value={data.fullName} onChange={(e) => update('fullName', e.target.value)} placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="jobTitle">Job Title</Label>
          <Input id="jobTitle" value={data.jobTitle} onChange={(e) => update('jobTitle', e.target.value)} placeholder="Software Engineer" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={data.email} onChange={(e) => update('email', e.target.value)} placeholder="john@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" value={data.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+1 (555) 123-4567" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input id="location" value={data.location} onChange={(e) => update('location', e.target.value)} placeholder="San Francisco, CA" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea id="summary" value={data.summary} onChange={(e) => update('summary', e.target.value)} placeholder="Write a brief professional summary..." rows={4} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Custom Links</Label>
          <Button variant="outline" size="sm" onClick={addLink}><Plus className="h-3 w-3 mr-1" /> Custom Link</Button>
        </div>
        {data.customLinks.length === 0 && <p className="text-sm text-muted-foreground">No custom links added yet.</p>}
        {data.customLinks.map((link) => (
          <div key={link.id} className="flex items-center gap-2">
            <Input value={link.label} onChange={(e) => updateLink(link.id, 'label', e.target.value)} placeholder="Label" className="flex-1" />
            <Input value={link.url} onChange={(e) => updateLink(link.id, 'url', e.target.value)} placeholder="URL" className="flex-1" />
            <AlertDialog open={deleteLinkId === link.id} onOpenChange={(o) => !o && setDeleteLinkId(null)}>
              <Button variant="ghost" size="icon" onClick={() => setDeleteLinkId(link.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              <AlertDialogContent>
                <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => removeLink(link.id)}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        ))}
      </div>
    </div>
  );
}
