export interface InvoiceItem {
  id: string;
  particulars: string;
  qty: string;
  rate: string;
  amount: number;
}

export interface InvoiceData {
  customerName: string;
  customerLocation: string;
  invoiceNo: string;
  invoiceDate: string;
  dcNo: string;
  dcDate: string;
  items: InvoiceItem[];
  advance: string;
  total: number;
  balance: number;
  amountInWords: string;
}
