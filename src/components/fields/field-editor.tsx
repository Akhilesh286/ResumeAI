'use client';

import { Field, FieldValue, HyperlinkValue } from '@/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Plus, X, GripVertical } from 'lucide-react';
import { useState } from 'react';
import { generateId } from '@/lib/utils';

interface FieldEditorProps {
  field: Field;
  value: FieldValue;
  onChange: (value: FieldValue) => void;
}

export function FieldEditor({ field, value, onChange }: FieldEditorProps) {
  switch (field.type) {
    case 'textarea':
      return (
        <Textarea
          value={String(value || '')}
          onChange={e => onChange(e.target.value)}
          placeholder={field.label}
        />
      );

    case 'date':
      return (
        <Input
          type="date"
          value={String(value || '')}
          onChange={e => onChange(e.target.value)}
        />
      );

    case 'checkbox':
      return (
        <div className="flex items-center gap-2">
          <Switch
            checked={Boolean(value)}
            onCheckedChange={onChange}
            id={field.id}
          />
          <Label htmlFor={field.id}>{field.label}</Label>
        </div>
      );

    case 'number':
      return (
        <Input
          type="number"
          value={String(value || '')}
          onChange={e => onChange(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder={field.label}
        />
      );

    case 'email':
      return (
        <Input
          type="email"
          value={String(value || '')}
          onChange={e => onChange(e.target.value)}
          placeholder={field.label}
        />
      );

    case 'phone':
      return (
        <Input
          type="tel"
          value={String(value || '')}
          onChange={e => onChange(e.target.value)}
          placeholder={field.label}
        />
      );

    case 'hyperlink': {
      const hv: HyperlinkValue = (value && typeof value === 'object' ? value : { label: '', url: '' }) as HyperlinkValue;
      return (
        <div className="space-y-2">
          <Input
            placeholder="Label (e.g., GitHub)"
            value={hv.label}
            onChange={e => onChange({ ...hv, label: e.target.value })}
          />
          <Input
            placeholder="URL (e.g., https://github.com/...)"
            value={hv.url}
            onChange={e => onChange({ ...hv, url: e.target.value })}
          />
        </div>
      );
    }

    case 'list': {
      const items: string[] = Array.isArray(value) ? value : [];
      return <ListEditor items={items} onChange={onChange} />;
    }

    case 'select':
      return (
        <Select
          value={String(value || '')}
          onValueChange={onChange}
        >
          <SelectTrigger>
            <SelectValue placeholder={`Select ${field.label}`} />
          </SelectTrigger>
          <SelectContent>
            {field.options?.map(opt => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      );

    case 'multiselect': {
      const selected: string[] = Array.isArray(value) ? value : [];
      return <MultiSelectEditor field={field} selected={selected} onChange={onChange} />;
    }

    case 'tags': {
      const items: string[] = Array.isArray(value) ? value : [];
      return <ListEditor items={items} onChange={onChange} />;
    }

    case 'rating': {
      const num = Number(value) || 0;
      return (
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              type="button"
              className={`text-xl ${n <= num ? 'text-yellow-500' : 'text-gray-300'}`}
              onClick={() => onChange(n)}
            >
              ★
            </button>
          ))}
        </div>
      );
    }

    case 'file':
    default:
      return (
        <Input
          type={field.type === 'file' ? 'file' : 'text'}
          value={field.type === 'file' ? undefined : String(value || '')}
          onChange={e => onChange(field.type === 'file' ? e.target.files?.[0]?.name || '' : e.target.value)}
          placeholder={field.label}
        />
      );
  }
}

// ─── List Editor ──────────────────────────────────────────────

function ListEditor({ items, onChange }: { items: string[]; onChange: (v: FieldValue) => void }) {
  const addItem = () => onChange([...items, '']);
  const updateItem = (index: number, val: string) => {
    const next = [...items];
    next[index] = val;
    onChange(next);
  };
  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <Input value={item} onChange={e => updateItem(i, e.target.value)} />
          <Button variant="ghost" size="icon" onClick={() => removeItem(i)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={addItem}>
        <Plus className="h-4 w-4 mr-1" /> Add Item
      </Button>
    </div>
  );
}

// ─── Multi-Select Editor ──────────────────────────────────────

function MultiSelectEditor({ field, selected, onChange }: { field: Field; selected: string[]; onChange: (v: FieldValue) => void }) {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter(s => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {field.options?.map(opt => (
        <button
          key={opt}
          type="button"
          className={`px-3 py-1 rounded-full text-sm border ${
            selected.includes(opt) ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border'
          }`}
          onClick={() => toggle(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
