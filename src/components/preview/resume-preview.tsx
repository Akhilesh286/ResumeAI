'use client';

import { useRef, useState, useEffect } from 'react';
import { Resume } from '@/types';
import ModernTemplate from '@/components/templates/modern-template';
import ProfessionalTemplate from '@/components/templates/professional-template';
import MinimalTemplate from '@/components/templates/minimal-template';
import BlankTemplate from '@/components/templates/blank-template';

const A4_HEIGHT_MM = 297;

interface ResumePreviewProps {
  resume: Resume;
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const TemplateComponent = ({
    modern: ModernTemplate,
    professional: ProfessionalTemplate,
    minimal: MinimalTemplate,
    blank: BlankTemplate,
  } as Record<string, typeof ModernTemplate>)[resume.templateId];

  const measureRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<{ ids: string[] }[]>([]);

  useEffect(() => {
    const container = measureRef.current;
    if (!container) return;

    const measure = () => {
      const sectionElements = container.querySelectorAll<HTMLElement>('[data-section-id]');
      if (sectionElements.length === 0) {
        const allIds = resume.sections.filter(s => !s.hidden).map(s => s.id);
        setPages([{ ids: allIds }]);
        return;
      }

      const pageMargin = resume.customization.pageMargins || 20;
      const pageHeightPx = ((A4_HEIGHT_MM - pageMargin * 2) / 25.4) * 96;

      const sectionData: { id: string; height: number }[] = [];
      sectionElements.forEach((el) => {
        const h = el.getBoundingClientRect().height;
        if (h > 0) {
          sectionData.push({ id: el.dataset.sectionId || '', height: h });
        }
      });

      if (sectionData.length === 0) {
        const allIds = resume.sections.filter(s => !s.hidden).map(s => s.id);
        setPages([{ ids: allIds }]);
        return;
      }

      const pageGroups: { ids: string[] }[] = [];
      let currentGroup: string[] = [];
      let currentHeight = 0;

      sectionData.forEach((section) => {
        const fits = currentHeight + section.height <= pageHeightPx;
        if (!fits && currentGroup.length > 0) {
          pageGroups.push({ ids: currentGroup });
          currentGroup = [section.id];
          currentHeight = section.height;
        } else {
          currentGroup.push(section.id);
          currentHeight += section.height;
        }
      });

      if (currentGroup.length > 0) {
        pageGroups.push({ ids: currentGroup });
      }

      setPages(pageGroups);
    };

    let raf = requestAnimationFrame(measure);
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    });
    observer.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [resume]);

  if (!TemplateComponent) return null;

  return (
    <div className="preview-container">
      <div
        ref={measureRef}
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', top: 0, width: resume.customization.resumeWidth }}
      >
        <TemplateComponent resume={resume} />
      </div>
      <div id="resume-preview" className="space-y-8">
        {pages.map((page, idx) => (
          <div
            key={idx}
            className="bg-white shadow-2xl ring-1 ring-black/5 mx-auto"
            style={{ width: resume.customization.resumeWidth, minWidth: '210mm', height: `${A4_HEIGHT_MM}mm` }}
          >
            <TemplateComponent resume={resume} visibleSectionIds={page.ids} />
            <div className="text-center text-[10px] text-muted-foreground py-1 border-t border-border/20">
              Page {idx + 1} of {pages.length}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
