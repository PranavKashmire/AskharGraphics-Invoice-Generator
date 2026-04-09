import React from 'react';
import type { InvoiceData, InvoiceItem } from '../types/invoice';

import { calculateItemAmount, calculateTotal, createEmptyItem } from '../utils/invoiceHelpers';
import { numberToWords } from '../utils/numberToWords';
import { Plus, Trash2 } from 'lucide-react';

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
  onExportPDF: () => void;
}

const InvoiceForm: React.FC<InvoiceFormProps> = ({ data, onChange, onExportPDF }) => {
  const updateField = <K extends keyof InvoiceData>(field: K, value: InvoiceData[K]) => {
    const updated = { ...data, [field]: value };
    recalculate(updated);
  };

  const recalculate = (updated: InvoiceData) => {
    const total = calculateTotal(updated.items);
    const advance = parseFloat(updated.advance) || 0;
    const balance = Math.max(0, total - advance);
    const amountInWords = numberToWords(total);
    onChange({ ...updated, total, balance, amountInWords });
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string) => {
    const items = data.items.map((item) => {
      if (item.id !== id) return item;
      const updated = { ...item, [field]: value };
      updated.amount = calculateItemAmount(
        field === 'qty' ? value : item.qty,
        field === 'rate' ? value : item.rate
      );
      return updated;
    });
    recalculate({ ...data, items });
  };

  const addItem = () => {
    recalculate({ ...data, items: [...data.items, createEmptyItem()] });
  };

  const removeItem = (id: string) => {
    if (data.items.length <= 1) return;
    recalculate({ ...data, items: data.items.filter((i) => i.id !== id) });
  };

  const labelCls = 'block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1';
  const inputCls = 'w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all';

  return (
    <div className="flex flex-col gap-5 h-full">
      {/* Customer Details */}
      <div className="bg-slate-900 rounded-2xl border border-slate-700 p-5">
        <h3 className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-violet-500 rounded-full inline-block"></span>
          Customer Details
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className={labelCls}>Customer Name</label>
            <input
              className={inputCls}
              placeholder="e.g. Rajesh Kumar"
              value={data.customerName}
              onChange={(e) => updateField('customerName', e.target.value)}
            />
          </div>
          <div className="col-span-2">
            <label className={labelCls}>Location</label>
            <input
              className={inputCls}
              placeholder="e.g. Nashik, Maharashtra"
              value={data.customerLocation}
              onChange={(e) => updateField('customerLocation', e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>Estimate No.</label>
            <input
              className={inputCls}
              placeholder="e.g. AG-001"
              value={data.invoiceNo}
              onChange={(e) => updateField('invoiceNo', e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>Date (DD/MM/YYYY)</label>
            <input
              className={inputCls}
              placeholder="08/04/2026"
              value={data.invoiceDate}
              onChange={(e) => updateField('invoiceDate', e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>D.C. No.</label>
            <input
              className={inputCls}
              placeholder="e.g. DC-001"
              value={data.dcNo}
              onChange={(e) => updateField('dcNo', e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>D.C. Date (DD/MM/YYYY)</label>
            <input
              className={inputCls}
              placeholder="08/04/2026"
              value={data.dcDate}
              onChange={(e) => updateField('dcDate', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="bg-slate-900 rounded-2xl border border-slate-700 p-5">
        <h3 className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-violet-500 rounded-full inline-block"></span>
          Line Items
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wider">
                <th className="text-left pb-2 pr-2 font-semibold w-8">#</th>
                <th className="text-left pb-2 pr-2 font-semibold">Particulars</th>
                <th className="text-right pb-2 pr-2 font-semibold w-16">Qty</th>
                <th className="text-right pb-2 pr-2 font-semibold w-24">Rate (₹)</th>
                <th className="text-right pb-2 font-semibold w-24">Amount (₹)</th>
                <th className="w-8"></th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, index) => (
                <tr key={item.id} className="group">
                  <td className="py-1 pr-2 text-slate-500 text-xs">{index + 1}</td>
                  <td className="py-1 pr-2">
                    <input
                      className={inputCls + ' py-1.5'}
                      placeholder="Description..."
                      value={item.particulars}
                      onChange={(e) => updateItem(item.id, 'particulars', e.target.value)}
                    />
                  </td>
                  <td className="py-1 pr-2">
                    <input
                      className={inputCls + ' py-1.5 text-right'}
                      placeholder="0"
                      type="number"
                      min="0"
                      value={item.qty}
                      onChange={(e) => updateItem(item.id, 'qty', e.target.value)}
                    />
                  </td>
                  <td className="py-1 pr-2">
                    <input
                      className={inputCls + ' py-1.5 text-right'}
                      placeholder="0.00"
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                    />
                  </td>
                  <td className="py-1 pr-2 text-right text-white font-medium">
                    {item.amount > 0 ? `₹${item.amount.toFixed(2)}` : '-'}
                  </td>
                  <td className="py-1">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-all p-1 rounded"
                      title="Remove item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          onClick={addItem}
          className="mt-3 flex items-center gap-2 text-xs text-violet-400 hover:text-violet-300 border border-dashed border-violet-700 hover:border-violet-500 px-3 py-2 rounded-lg w-full justify-center transition-all"
        >
          <Plus size={14} /> Add Item
        </button>
      </div>

      {/* Totals */}
      <div className="bg-slate-900 rounded-2xl border border-slate-700 p-5">
        <h3 className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-violet-500 rounded-full inline-block"></span>
          Summary
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-slate-700">
            <span className="text-slate-400 text-sm">Total</span>
            <span className="text-white font-bold text-base">₹{data.total.toFixed(2)}</span>
          </div>

          <div>
            <label className={labelCls}>Advance (₹)</label>
            <input
              className={inputCls}
              placeholder="0.00"
              type="number"
              min="0"
              step="0.01"
              value={data.advance}
              onChange={(e) => updateField('advance', e.target.value)}
            />
          </div>

          <div className="flex justify-between items-center py-2 border-t border-slate-700">
            <span className="text-slate-400 text-sm">Balance</span>
            <span className="text-emerald-400 font-bold text-base">₹{data.balance.toFixed(2)}</span>
          </div>

          <div className="bg-slate-800 rounded-lg p-3 mt-2">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Amount in Words</div>
            <div className="text-sm text-violet-300 italic">{data.amountInWords || 'Zero Rupees Only'}</div>
          </div>
        </div>
      </div>

      {/* Export */}
      <button
        onClick={onExportPDF}
        className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl text-sm tracking-wider uppercase transition-all shadow-lg shadow-violet-900/40 hover:shadow-violet-700/50 hover:scale-[1.01] active:scale-[0.99]"
      >
        ⬇ Export PDF
      </button>
    </div>
  );
};

export default InvoiceForm;
