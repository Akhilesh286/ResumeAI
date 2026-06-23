'use client';

import { Resume, LayoutProps } from '@/types';
import { DynamicSectionRenderer } from '@/components/renderers/dynamic-section-renderer';
import { SectionTitle, Separator } from './shared';

function SectionBlock({ section, c }: { section: Resume['sections'][0]; c: Resume['customization'] }) {
  return (
    <div data-section-id={section.id} className="break-inside-avoid-page">
      <SectionTitle title={section.title} sectionTitleStyle={c.sectionTitleStyle} sectionTitleFontSize={c.sectionTitleFontSize} majorTextColor={c.majorTextColor} accentColor={c.accentColor} />
      {c.showSectionSeparators && (
        <Separator dividerStyle={c.dividerStyle} majorTextColor={c.majorTextColor} />
      )}
      <div className="mt-2">
        <DynamicSectionRenderer section={section} showDates={c.showDates} showIcons={c.showIcons} />
      </div>
    </div>
  );
}

export function TwoColumnLayout({ resume, visibleSectionIds }: LayoutProps) {
  const c = resume.customization;
  const sections = visibleSectionIds
    ? resume.sections.filter(s => visibleSectionIds.includes(s.id))
    : resume.sections;

  const leftSections = sections.filter(s => !s.hidden && s.column === 'left');
  const rightSections = sections.filter(s => !s.hidden && s.column === 'right');

  return (
    <div className="flex min-h-full" style={{ backgroundColor: c.primaryColor }}>
      <div className="w-[210px] shrink-0 p-5 space-y-6 break-inside-avoid-page" style={{ backgroundColor: c.primaryColor }}>
        <PersonalInfoSidebar data={resume.personalInformation} />
        {leftSections.map(section => (
          <div key={section.id} data-section-id={section.id}>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: c.secondaryColor }}>
              {section.title}
            </h3>
            <div className="text-white/90 text-[11px]">
              <DynamicSectionRenderer section={section} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex-1 p-5 space-y-6 bg-white">
        {rightSections.map(section => (
          <SectionBlock key={section.id} section={section} c={c} />
        ))}
      </div>
    </div>
  );
}

function PersonalInfoSidebar({ data }: { data: Resume['personalInformation'] }) {
  return (
    <div className="text-white space-y-3">
      {data.profileImage && (
        <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-2">
          <img src={data.profileImage} alt={data.fullName} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="text-center">
        <h1 className="text-lg font-bold">{data.fullName}</h1>
        <p className="text-sm text-white/70">{data.jobTitle}</p>
      </div>
      <div className="space-y-1.5 text-xs text-white/80">
        {data.email && <span>{data.email}</span>}
        {data.phone && <span>{data.phone}</span>}
        {data.location && <span>{data.location}</span>}
        {data.customLinks.map(link => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="block hover:underline">
            {link.label}
          </a>
        ))}
      </div>
      {data.summary && (
        <div className="text-xs text-white/70 leading-relaxed pt-2 border-t border-white/20">
          {data.summary}
        </div>
      )}
    </div>
  );
}
