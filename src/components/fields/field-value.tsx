'use client';

import { FieldValue, HyperlinkValue, isHyperlinkValue, isStringArray } from '@/types';
import { cn, formatDate } from '@/lib/utils';

interface FieldValueProps {
  value: FieldValue | undefined;
  type: string;
  className?: string;
}

export function FieldValueDisplay({ value, type, className }: FieldValueProps) {
  if (value === undefined || value === null || value === '') return null;

  switch (type) {
    case 'hyperlink': {
      if (!isHyperlinkValue(value)) return null;
      const hv = value as HyperlinkValue;
      if (!hv.label && !hv.url) return null;
      return (
        <a
          href={hv.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn('text-primary hover:underline', className)}
        >
          {hv.label || hv.url}
        </a>
      );
    }
    case 'date': {
      return <span className={className}>{formatDate(String(value))}</span>;
    }
    case 'checkbox': {
      return value ? <span className={className}>✓</span> : null;
    }
    case 'list': {
      if (!isStringArray(value)) return null;
      const items = value as string[];
      if (items.length === 0) return null;
      return (
        <ul className={cn('list-disc list-inside space-y-0.5', className)}>
          {items.map((item, i) => (
            <li key={i} className="text-sm">{item}</li>
          ))}
        </ul>
      );
    }
    case 'rating': {
      const num = Number(value);
      if (isNaN(num)) return null;
      return <span className={className}>{'★'.repeat(num)}{'☆'.repeat(5 - num)}</span>;
    }
    case 'file':
    case 'multiselect':
    default: {
      return <span className={className}>{String(value)}</span>;
    }
  }
}
