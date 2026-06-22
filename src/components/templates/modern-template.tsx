'use client';

import { Resume, TemplateProps, PersonalInfo, HyperlinkValue, isHyperlinkValue, isStringArray } from '@/types';
import { DynamicSectionRenderer } from '@/components/renderers/dynamic-section-renderer';

// ─── Modern Template ──────────────────────────────────────────

export default function ModernTemplate({ resume, visibleSectionIds }: TemplateProps) {
  const { customization } = resume;
  const sections = visibleSectionIds
    ? resume.sections.filter(s => visibleSectionIds.includes(s.id))
    : resume.sections
  const sidebarSections = sections.filter(s => !s.hidden && s.placement === 'sidebar');
  const mainSections = sections.filter(s => !s.hidden && s.placement !== 'sidebar');

  return (
    <div className="flex min-h-[297mm]">
      <LeftSidebar resume={resume} sections={sections} />
      <div className="flex-1 p-5 space-y-6">
        {mainSections.map(section => (
          <div key={section.id} data-section-id={section.id} className="break-inside-avoid-page">
            <SectionTitle
              title={section.title}
              sectionTitleStyle={customization.sectionTitleStyle}
              majorTextColor={customization.majorTextColor}
            />
            {customization.showSectionSeparators && (
              <Separator majorTextColor={customization.majorTextColor} dividerStyle={customization.dividerStyle} />
            )}
            <div className="mt-2">
              <DynamicSectionRenderer section={section} showDates={customization.showDates} showIcons={customization.showIcons} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Left Sidebar ─────────────────────────────────────────────

function LeftSidebar({ resume, sections }: { resume: Resume; sections: Resume['sections'] }) {
  const { customization } = resume;
  const sidebarSections = sections.filter(s => !s.hidden && s.placement === 'sidebar');

  return (
    <div className="w-[210px] shrink-0 p-5 space-y-6 break-inside-avoid-page" style={{ backgroundColor: customization.primaryColor }}>
      <PersonalInfoSidebar data={resume.personalInformation} showIcons={customization.showIcons} />
      {sidebarSections.map(section => (
        <div key={section.id} data-section-id={section.id}>
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: customization.secondaryColor }}>
            {section.title}
          </h3>
          <div className="text-white/90 text-[11px]">
            <DynamicSectionRenderer section={section} badgeStyle="badge" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Personal Info Sidebar ────────────────────────────────────

function PersonalInfoSidebar({ data, showIcons }: { data: PersonalInfo; showIcons: boolean }) {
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
        {data.email && <div className="flex items-center gap-2">{showIcons && <MailIcon />}<span>{data.email}</span></div>}
        {data.phone && <div className="flex items-center gap-2">{showIcons && <PhoneIcon />}<span>{data.phone}</span></div>}
        {data.location && <div className="flex items-center gap-2">{showIcons && <MapPinIcon />}<span>{data.location}</span></div>}
        {data.customLinks.map(link => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
            {showIcons && <GlobeIcon />}<span>{link.label}</span>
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

// ─── Shared Components ────────────────────────────────────────

function SectionTitle({ title, sectionTitleStyle, majorTextColor }: { title: string; sectionTitleStyle: string; majorTextColor: string }) {
  switch (sectionTitleStyle) {
    case 'underline':
      return <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: majorTextColor, borderBottom: `2px solid ${majorTextColor}`, paddingBottom: 4 }}>{title}</h2>;
    case 'border-left':
      return <h2 className="text-sm font-bold uppercase tracking-wider pl-2" style={{ color: majorTextColor, borderLeft: `3px solid ${majorTextColor}` }}>{title}</h2>;
    case 'uppercase':
    default:
      return <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: majorTextColor }}>{title}</h2>;
  }
}

function Separator({ majorTextColor, dividerStyle }: { majorTextColor: string; dividerStyle: string }) {
  if (dividerStyle === 'none') return null;
  return <hr className="my-1" style={{ borderTop: `1px ${dividerStyle} ${majorTextColor}40` }} />;
}

function MailIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>; }
function PhoneIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>; }
function MapPinIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>; }
function GlobeIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>; }
