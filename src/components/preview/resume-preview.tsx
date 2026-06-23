'use client';

import { useRef, useState, useEffect } from 'react';
import { Resume } from '@/types';
import { SingleColumnLayout } from '@/components/layouts/single-column-layout';
import { TwoColumnLayout } from '@/components/layouts/two-column-layout';

const PAGE_DIMS = { A4: { w: 210, h: 297 }, Letter: { w: 215.9, h: 279.4 } };

interface ResumePreviewProps {
  resume: Resume;
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const LayoutComponent = resume.customization.layout === 'two-column' ? TwoColumnLayout : SingleColumnLayout;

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

      const pageFormat = resume.customization.pageFormat || 'A4';
      const dims = PAGE_DIMS[pageFormat];
      const pageMargin = resume.customization.pageMargins || 20;
      const pageHeightPx = ((dims.h - pageMargin * 2) / 25.4) * 96;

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

  return (
    <div className="preview-container">
      <div
        ref={measureRef}
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', top: 0, width: resume.customization.resumeWidth }}
      >
        <LayoutComponent resume={resume} />
      </div>
      <div id="resume-preview" className="space-y-8">
        {pages.map((page, idx) => (
          <div
            key={idx}
            className="bg-white shadow-2xl ring-1 ring-black/5 mx-auto"
            style={{ width: resume.customization.resumeWidth, minWidth: '210mm', height: `${PAGE_DIMS[resume.customization.pageFormat || 'A4'].h}mm` }}
          >
            <LayoutComponent resume={resume} visibleSectionIds={page.ids} />
            <div className="text-center text-[10px] text-muted-foreground py-1 border-t border-border/20">
              Page {idx + 1} of {pages.length}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
