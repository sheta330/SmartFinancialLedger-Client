import type { FilterType, UiFormat } from '../models/dynamic-response';

export interface FormattedCell {
  text: string;
  cssClass?: string;
}

const empty = '—';

function coerceNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const normalized = value.replace(/,/g, '');
    const num = Number(normalized);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

function formatCurrencyEGP(value: unknown): string {
  const num = coerceNumber(value);
  if (num === null) return empty;

  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 2,
  }).format(num);
}

function formatDateEG(value: unknown): string {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return empty;
    return new Intl.DateTimeFormat('en-EG', { dateStyle: 'medium' }).format(value);
  }

  if (typeof value === 'string' || typeof value === 'number') {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return empty;
    return new Intl.DateTimeFormat('en-EG', { dateStyle: 'medium' }).format(d);
  }

  return empty;
}

function badgeFromString(raw: unknown): { text: string; cssClass: string } {
  const text = typeof raw === 'string' && raw.trim() !== '' ? raw.trim() : empty;
  const normalized = text.toLowerCase();

  // Extend mappings as your backend starts sending more status values.
  if (normalized.includes('success')) {
    return {
      text,
      cssClass: 'inline-flex items-center rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-xs font-semibold text-green-800',
    };
  }

  if (normalized.includes('overdue')) {
    return {
      text,
      cssClass: 'inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-800',
    };
  }

  if (normalized.includes('warning') || normalized.includes('pending')) {
    return {
      text,
      cssClass: 'inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800',
    };
  }

  return {
    text,
    cssClass: 'inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700',
  };
}

export function formatCell(value: unknown, uiFormat: UiFormat): FormattedCell {
  switch (uiFormat) {
    case 'currency':
      return { text: formatCurrencyEGP(value) };
    case 'date':
      return { text: formatDateEG(value) };
    case 'badge': {
      const badge = badgeFromString(value);
      return badge;
    }
    case 'text':
    default:
      return { text: value === null || value === undefined || value === '' ? empty : String(value) };
  }
}

export function coerceFilterValue(value: unknown, type: FilterType): unknown {
  // Shared coercion helper for the mock service and future backend calls.
  if (value === null || value === undefined || value === '') return undefined;
  if (type === 'number') return coerceNumber(value);
  return value;
}

