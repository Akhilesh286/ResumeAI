'use client';

import { Resume, TemplateProps, PersonalInfo } from '@/types';
import { DynamicSectionRenderer } from '@/components/renderers/dynamic-section-renderer';

// ─── Minimal Template ─────────────────────────────────────────

export default function MinimalTemplate({ resume, visibleSectionIds }: TemplateProps) {
  const { customization } = resume;
  const visibleSections = (visibleSectionIds
    ? resume.sections.filter(s => visibleSectionIds.includes(s.id))
    : resume.sections
  ).filter(s => !s.hidden);

  return (
    <div className="p-5 space-y-6 font-light">
      <MinimalHeader data={resume.personalInformation} customization={customization} />
      {visibleSections.map(section => (
        <div key={section.id} data-section-id={section.id} className="break-inside-avoid-page">
          <SectionTitle
            title={section.title}
            sectionTitleStyle={customization.sectionTitleStyle}
            majorTextColor={customization.majorTextColor}
          />
          {customization.showSectionSeparators && (
            <Separator dividerStyle={customization.dividerStyle} majorTextColor={customization.majorTextColor} />
          )}
          <div className="mt-2">
            <DynamicSectionRenderer section={section} showDates={customization.showDates} showIcons={customization.showIcons} badgeStyle="comma" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Minimal Header ───────────────────────────────────────────

function MinimalHeader({ data, customization }: { data: PersonalInfo; customization: Resume['customization'] }) {
  return (
      <div className="text-center pb-4" style={{ borderBottom: `0.5px solid ${customization.majorTextColor}20` }}>
      {data.profileImage && (
        <img src={data.profileImage} alt={data.fullName} className="w-16 h-16 rounded-full object-cover mx-auto mb-2" />
      )}
      <h1 className="text-lg font-semibold">{data.fullName}</h1>
      <p className="text-sm" style={{ color: customization.secondaryColor }}>{data.jobTitle}</p>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-0.5 mt-1 text-xs" style={{ color: customization.secondaryColor }}>
        {data.email && <span><IconMail />{data.email}</span>}
        {data.phone && <span><IconPhone />{data.phone}</span>}
        {data.location && <span><IconMapPin />{data.location}</span>}
        {data.customLinks.map(link => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
            <IconLink />{link.label}
          </a>
        ))}
      </div>
      {data.summary && (
        <p className="text-xs mt-2 max-w-xl mx-auto" style={{ color: customization.secondaryColor }}>{data.summary}</p>
      )}
    </div>
  );
}

// ─── Shared Components ────────────────────────────────────────

function SectionTitle({ title, sectionTitleStyle, majorTextColor }: { title: string; sectionTitleStyle: string; majorTextColor: string }) {
  switch (sectionTitleStyle) {
    case 'underline':
      return <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: majorTextColor, borderBottom: `0.5px solid ${majorTextColor}40`, paddingBottom: 4 }}>{title}</h2>;
    case 'border-left':
      return <h2 className="text-sm font-semibold uppercase tracking-wider pl-2" style={{ color: majorTextColor, borderLeft: `2px solid ${majorTextColor}` }}>{title}</h2>;
    case 'uppercase':
    default:
      return <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: majorTextColor }}>{title}</h2>;
  }
}

function Separator({ dividerStyle, majorTextColor }: { dividerStyle: string; majorTextColor: string }) {
  if (dividerStyle === 'none') return null;
  return <hr className="my-1" style={{ borderTop: `0.5px ${dividerStyle} ${majorTextColor}20` }} />;
}

function IconMail() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>; }
function IconPhone() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>; }
function IconMapPin() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>; }
function IconLink() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>; }
