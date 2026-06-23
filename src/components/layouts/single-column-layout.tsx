'use client';

import { LayoutProps } from '@/types';
import { DynamicSectionRenderer } from '@/components/renderers/dynamic-section-renderer';
import { PersonalInfoHeader, SectionTitle, Separator } from './shared';

export function SingleColumnLayout({ resume, visibleSectionIds }: LayoutProps) {
  const visibleSections = (visibleSectionIds
    ? resume.sections.filter(s => visibleSectionIds.includes(s.id))
    : resume.sections
  ).filter(s => !s.hidden);

  return (
    <div className="p-5 space-y-6">
      <PersonalInfoHeader data={resume.personalInformation} />
      {visibleSections.map(section => (
        <div key={section.id} data-section-id={section.id} className="break-inside-avoid-page">
          <SectionTitle title={section.title} />
          <Separator />
          <div className="mt-2">
            <DynamicSectionRenderer section={section} />
          </div>
        </div>
      ))}
    </div>
  );
}
