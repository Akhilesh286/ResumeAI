'use client';

import { LayoutProps } from '@/types';
import { DynamicSectionRenderer } from '@/components/renderers/dynamic-section-renderer';
import { PersonalInfoHeader, SectionTitle, Separator } from './shared';

export function SingleColumnLayout({ resume, visibleSectionIds }: LayoutProps) {
  const c = resume.customization;
  const visibleSections = (visibleSectionIds
    ? resume.sections.filter(s => visibleSectionIds.includes(s.id))
    : resume.sections
  ).filter(s => !s.hidden);

  return (
    <div className="p-5 space-y-6">
      <PersonalInfoHeader data={resume.personalInformation} customization={c} />
      {visibleSections.map(section => (
        <div key={section.id} data-section-id={section.id} className="break-inside-avoid-page">
          <SectionTitle title={section.title} sectionTitleStyle={c.sectionTitleStyle} sectionTitleFontSize={c.sectionTitleFontSize} majorTextColor={c.majorTextColor} accentColor={c.accentColor} />
          {c.showSectionSeparators && (
            <Separator dividerStyle={c.dividerStyle} majorTextColor={c.majorTextColor} />
          )}
          <div className="mt-2">
            <DynamicSectionRenderer section={section} showDates={c.showDates} showIcons={c.showIcons} />
          </div>
        </div>
      ))}
    </div>
  );
}
