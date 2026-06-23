'use client';

import { PersonalInfo, CustomizationSettings } from '@/types';

interface HeaderProps {
  data: PersonalInfo;
  customization: CustomizationSettings;
}

export function PersonalInfoHeader({ data, customization }: HeaderProps) {
  const align = customization.headerAlignment === 'center' ? 'text-center' : '';

  return (
    <div className={align}>
      {data.profileImage && (
        <img src={data.profileImage} alt={data.fullName} className="w-16 h-16 rounded-full object-cover mx-auto mb-2" />
      )}
      <h1 className="text-lg font-semibold">{data.fullName}</h1>
      <p className="text-sm" style={{ color: customization.secondaryColor }}>{data.jobTitle}</p>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-xs" style={{ color: customization.secondaryColor }}>
        {data.email && <span><IconMail />{data.email}</span>}
        {data.phone && <span><IconPhone />{data.phone}</span>}
        {data.location && <span><IconMapPin />{data.location}</span>}
        {data.customLinks.map(link => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{link.label}</a>
        ))}
      </div>
      {data.summary && (
        <p className="text-xs mt-3 max-w-2xl mx-auto" style={{ color: customization.secondaryColor }}>{data.summary}</p>
      )}
    </div>
  );
}

interface SectionTitleProps {
  title: string;
  sectionTitleStyle: CustomizationSettings['sectionTitleStyle'];
  sectionTitleFontSize: CustomizationSettings['sectionTitleFontSize'];
  majorTextColor: string;
  accentColor?: string;
}

const sizeMap = { sm: 'text-xs', base: 'text-sm', lg: 'text-base' };

export function SectionTitle({ title, sectionTitleStyle, sectionTitleFontSize, majorTextColor, accentColor }: SectionTitleProps) {
  const sz = sizeMap[sectionTitleFontSize || 'sm'];
  switch (sectionTitleStyle) {
    case 'underline':
      return <h2 className={`${sz} font-semibold uppercase tracking-wider`} style={{ color: majorTextColor, borderBottom: `0.5px solid ${majorTextColor}40`, paddingBottom: 4 }}>{title}</h2>;
    case 'border-left':
      return <h2 className={`${sz} font-semibold uppercase tracking-wider pl-2`} style={{ color: majorTextColor, borderLeft: `2px solid ${majorTextColor}` }}>{title}</h2>;
    case 'uppercase':
      return <h2 className={`${sz} font-semibold uppercase tracking-wider`} style={{ color: majorTextColor }}>{title}</h2>;
    case 'box':
      return <h2 className={`${sz} font-semibold uppercase tracking-wider px-2 py-0.5 inline-block`} style={{ color: '#fff', backgroundColor: accentColor || majorTextColor }}>{title}</h2>;
    case 'line':
      return <h2 className={`${sz} font-semibold tracking-wider`} style={{ color: majorTextColor }}>{title}</h2>;
    default:
      return <h2 className={`${sz} font-semibold uppercase tracking-wider`} style={{ color: majorTextColor }}>{title}</h2>;
  }
}

interface SeparatorProps {
  dividerStyle: CustomizationSettings['dividerStyle'];
  majorTextColor: string;
}

export function Separator({ dividerStyle, majorTextColor }: SeparatorProps) {
  if (dividerStyle === 'none') return null;
  return <hr className="my-1" style={{ borderTop: `0.5px ${dividerStyle} ${majorTextColor}20` }} />;
}

function IconMail() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>; }
function IconPhone() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>; }
function IconMapPin() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>; }
