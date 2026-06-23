'use client';

import { useRef, useState, useEffect } from 'react';
import { Resume } from '@/types';
import { SingleColumnLayout } from '@/components/layouts/single-column-layout';

const PAGE_H = 297;
const PAGE_W = 210;
const PAGE_MARGIN = 20;
const PAGE_H_PX = ((PAGE_H - PAGE_MARGIN * 2) / 25.4) * 96;
const RESUME_WIDTH = '210mm';

interface ResumePreviewProps {
  resume: Resume;
}

export function ResumePreview({ resume }: ResumePreviewProps) {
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
        const fits = currentHeight + section.height <= PAGE_H_PX;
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
        style={{ position: 'absolute', left: '-9999px', top: 0, width: RESUME_WIDTH }}
      >
        <SingleColumnLayout resume={resume} />
      </div>
      <div id="resume-preview" className="space-y-8">
        {pages.map((page, idx) => (
          <div
            key={idx}
            className="bg-white shadow-2xl ring-1 ring-black/5 mx-auto"
            style={{ width: RESUME_WIDTH, minWidth: RESUME_WIDTH, height: `${PAGE_H}mm` }}
          >
            <SingleColumnLayout resume={resume} visibleSectionIds={page.ids} />
            <div className="text-center text-[10px] text-muted-foreground py-1 border-t border-border/20">
              Page {idx + 1} of {pages.length}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
