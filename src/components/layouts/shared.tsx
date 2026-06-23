'use client';

import { PersonalInfo } from '@/types';

export function PersonalInfoHeader({ data }: { data: PersonalInfo }) {
  return (
    <div>
      {data.profileImage && (
        <img src={data.profileImage} alt={data.fullName} className="w-16 h-16 rounded-full object-cover mx-auto mb-2" />
      )}
      <h1 className="text-lg font-semibold">{data.fullName}</h1>
      <p className="text-sm text-muted-foreground">{data.jobTitle}</p>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
        {data.email && <span><IconMail />{data.email}</span>}
        {data.phone && <span><IconPhone />{data.phone}</span>}
        {data.location && <span><IconMapPin />{data.location}</span>}
        {data.customLinks.map(link => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{link.label}</a>
        ))}
      </div>
      {data.summary && (
        <p className="text-xs mt-3 max-w-2xl mx-auto text-muted-foreground">{data.summary}</p>
      )}
    </div>
  );
}

export function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground border-b border-border pb-1">{title}</h2>
  );
}

export function Separator() {
  return <hr className="my-1 border-t border-border/20" />;
}

function IconMail() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>; }
function IconPhone() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>; }
function IconMapPin() { return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="inline mr-1"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>; }
