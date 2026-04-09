import { useState } from 'react';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import type { InvoiceData } from './types/invoice';

import { createEmptyItem } from './utils/invoiceHelpers';

const initialData: InvoiceData = {
  customerName: '',
  customerLocation: '',
  invoiceNo: '',
  invoiceDate: '',
  dcNo: '',
  dcDate: '',
  items: [createEmptyItem(), createEmptyItem(), createEmptyItem()],
  advance: '',
  total: 0,
  balance: 0,
  amountInWords: '',
};

function App() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(initialData);

  const handleExportPDF = async () => {
    const element = document.getElementById('invoice-preview');
    if (!element) return;

    // @ts-ignore
    const html2pdf = (await import('html2pdf.js')).default;

    const opt = {
      margin: 0,
      filename: `Akshar-Graphics-Estimate-${invoiceData.invoiceNo || 'draft'}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },

      html2canvas: {
        scale: 3,
        useCORS: true,
        letterRendering: true,
        logging: false,
      },
      jsPDF: {
        unit: 'mm' as const,
        format: [130, 190] as [number, number],
        orientation: 'portrait' as const,
      },
      pagebreak: { mode: 'avoid-all' },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Top bar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50 px-6 py-3">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs font-black">AG</div>
            <div>
              <h1 className="text-sm font-bold text-white leading-tight">Akshar Graphics</h1>
              <p className="text-xs text-slate-500 leading-tight">Estimate Generator</p>
            </div>
          </div>
          <div className="text-xs text-slate-500 hidden md:block">
            Nashik, Maharashtra • Print &amp; Design
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* FORM PANEL */}
        <div className="lg:sticky lg:top-[60px] lg:max-h-[calc(100vh-80px)] lg:overflow-y-auto">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">Create Estimate</h2>
            <p className="text-sm text-slate-400">Fill in the details to generate your estimate</p>
          </div>
          <InvoiceForm
            data={invoiceData}
            onChange={setInvoiceData}
            onExportPDF={handleExportPDF}
          />
        </div>

        {/* PREVIEW PANEL */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">Live Preview</h2>
            <p className="text-sm text-slate-400">130mm × 190mm • Print-ready</p>
          </div>
          <div className="flex justify-center">
            <div style={{ transform: 'scale(1)', transformOrigin: 'top center' }}>
              <div style={{
                boxShadow: '0 25px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                <InvoicePreview data={invoiceData} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
