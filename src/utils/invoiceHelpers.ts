import type { InvoiceItem } from '../types/invoice';


export function calculateItemAmount(qty: string, rate: string): number {
  const q = parseFloat(qty) || 0;
  const r = parseFloat(rate) || 0;
  return q * r;
}

export function calculateTotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function createEmptyItem(): InvoiceItem {
  return {
    id: generateId(),
    particulars: '',
    qty: '',
    rate: '',
    amount: 0,
  };
}
