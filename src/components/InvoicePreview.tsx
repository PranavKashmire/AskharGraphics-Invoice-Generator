import React from 'react';
import type { InvoiceData } from '../types/invoice';

import { formatIndianCurrency } from '../utils/numberToWords';

interface InvoicePreviewProps {
  data: InvoiceData;
}

const MIN_ROWS = 17;

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ data }) => {
  // Pad items to minimum rows
  const displayItems = [...data.items];
  while (displayItems.length < MIN_ROWS) {
    displayItems.push({ id: `empty-${displayItems.length}`, particulars: '', qty: '', rate: '', amount: 0 });
  }

  const styles: Record<string, React.CSSProperties> = {
    page: {
      width: '130mm',
      minHeight: '190mm',
      backgroundColor: '#ffffff',
      fontFamily: "'Arial', sans-serif",
      fontSize: '7.5pt',
      color: '#1a1a1a',
      border: '1px solid #d0d0d0',
      boxSizing: 'border-box',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
    },
    outerBorder: {
      border: '2px solid #1a1a1a',
      margin: '3mm',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
    },
    header: {
      display: 'flex',
      flexDirection: 'row',
      borderBottom: '1.5px solid #1a1a1a',
    },
    headerLeft: {
      flex: 1,
      padding: '3mm 3mm 2mm 3mm',
      borderRight: '1px solid #1a1a1a',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    estimateTitle: {
      fontSize: '16pt',
      fontWeight: '900',
      letterSpacing: '3px',
      color: '#1a1a1a',
      lineHeight: 1,
      marginBottom: '2mm',
    },
    estimateDeco: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      marginBottom: '3mm',
    },
    decoLine: {
      height: '1.5px',
      width: '10mm',
      backgroundColor: '#555',
    },
    decoDot: {
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      backgroundColor: '#555',
    },
    contactInfo: {
      fontSize: '6.5pt',
      color: '#333',
      lineHeight: 1.6,
    },
    contactLine: {
      display: 'flex',
      alignItems: 'center',
      gap: '3px',
    },
    headerRight: {
      width: '52mm',
      padding: '2mm 2mm 2mm 2mm',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    logo: {
      width: '44mm',
      objectFit: 'contain',
      marginBottom: '1mm',
    },
    addressText: {
      fontSize: '5.8pt',
      color: '#333',
      textAlign: 'center',
      lineHeight: 1.5,
    },
    customerTable: {
      width: '100%',
      borderCollapse: 'collapse',
      borderBottom: '1.5px solid #1a1a1a',
    },
    customerCell: {
      border: '1px solid #1a1a1a',
      padding: '1.5mm 2mm',
      fontSize: '7pt',
      verticalAlign: 'top',
      borderTop: 'none',
    },
    customerLabel: {
      fontSize: '6pt',
      color: '#666',
      fontWeight: 'bold',
      textTransform: 'uppercase',
    },
    customerValue: {
      fontWeight: 'bold',
      fontSize: '7.5pt',
      minHeight: '6mm',
    },
    itemsTable: {
      width: '100%',
      borderCollapse: 'collapse',
      flex: 1,
    },
    tableHeaderCell: {
      backgroundColor: '#e8e8e8',
      border: '1px solid #1a1a1a',
      padding: '1.2mm 1.5mm',
      fontWeight: 'bold',
      fontSize: '7pt',
      textAlign: 'center',
      letterSpacing: '0.5px',
      borderTop: 'none',
    },
    tableBodyCell: {
      border: '1px solid #ccc',
      padding: '0.8mm 1.5mm',
      fontSize: '7pt',
      height: '5.5mm',
      verticalAlign: 'middle',
    },
    tableBodyCellNum: {
      border: '1px solid #ccc',
      padding: '0.8mm 1.5mm',
      fontSize: '7pt',
      height: '5.5mm',
      verticalAlign: 'middle',
      textAlign: 'center',
    },
    tableBodyCellRight: {
      border: '1px solid #ccc',
      padding: '0.8mm 1.5mm',
      fontSize: '7pt',
      height: '5.5mm',
      verticalAlign: 'middle',
      textAlign: 'right',
    },
    summaryRow: {
      display: 'flex',
      width: '100%',
    },
    summaryLabel: {
      backgroundColor: '#e8e8e8',
      border: '1px solid #1a1a1a',
      padding: '1mm 2mm',
      fontWeight: 'bold',
      fontSize: '7pt',
      textAlign: 'right',
      borderTop: 'none',
    },
    summaryValue: {
      border: '1px solid #1a1a1a',
      padding: '1mm 2mm',
      fontSize: '7pt',
      textAlign: 'right',
      borderTop: 'none',
    },
    footer: {
      borderTop: '1.5px solid #1a1a1a',
      padding: '1.5mm 2mm',
      fontSize: '7pt',
      fontStyle: 'italic',
    },
  };

  return (
    <div style={styles.page} id="invoice-preview">
      <div style={styles.outerBorder}>
        {/* HEADER */}
        <div style={styles.header}>
          {/* LEFT: Estimate title + contact */}
          <div style={styles.headerLeft}>
            <div style={styles.estimateTitle}>ESTIMATE</div>
            <div style={styles.estimateDeco}>
              <div style={styles.decoLine}></div>
              <div style={styles.decoDot}></div>
              <div style={styles.decoLine}></div>
            </div>
            <div style={styles.contactInfo}>
              <div style={styles.contactLine}>
                <span>📞</span>
                <span>9890042101 / 9890042103</span>
              </div>
              <div style={styles.contactLine}>
                <span>✉</span>
                <span>aksharpushp.97@gmail.com</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Logo + address */}
          <div style={styles.headerRight}>
            <img src="/logo.png" alt="Akshar Graphics" style={styles.logo} />
            <div style={styles.addressText}>
              Shop No. 7, Chitco Center,<br />
              Near Hotel Panchavati, Vakilwadi,<br />
              Nashik - 422 001
            </div>
          </div>
        </div>

        {/* CUSTOMER DETAILS TABLE */}
        <table style={styles.customerTable}>
          <tbody>
            <tr>
              {/* Row 1: To | No. | Date */}
              <td style={{ ...styles.customerCell, width: '50%', borderLeft: 'none' }}>
                <div style={styles.customerLabel}>To</div>
                <div style={styles.customerValue}>{data.customerName || ''}</div>
              </td>
              <td style={{ ...styles.customerCell, width: '25%' }}>
                <div style={styles.customerLabel}>Estimate No.</div>
                <div style={styles.customerValue}>{data.invoiceNo || ''}</div>
              </td>
              <td style={{ ...styles.customerCell, width: '25%', borderRight: 'none' }}>
                <div style={styles.customerLabel}>Date</div>
                <div style={styles.customerValue}>{data.invoiceDate || ''}</div>
              </td>
            </tr>
            <tr>
              {/* Row 2: Location | D.C. No | D.C. Date */}
              <td style={{ ...styles.customerCell, borderLeft: 'none' }}>
                <div style={styles.customerLabel}>Location</div>
                <div style={styles.customerValue}>{data.customerLocation || ''}</div>
              </td>
              <td style={styles.customerCell}>
                <div style={styles.customerLabel}>D.C. No.</div>
                <div style={styles.customerValue}>{data.dcNo || ''}</div>
              </td>
              <td style={{ ...styles.customerCell, borderRight: 'none' }}>
                <div style={styles.customerLabel}>D.C. Date</div>
                <div style={styles.customerValue}>{data.dcDate || ''}</div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* ITEMS TABLE */}
        <table style={styles.itemsTable}>
          <thead>
            <tr>
              <th style={{ ...styles.tableHeaderCell, width: '7%', borderLeft: 'none' }}>SR.</th>
              <th style={{ ...styles.tableHeaderCell, width: '48%', textAlign: 'left' }}>PARTICULARS</th>
              <th style={{ ...styles.tableHeaderCell, width: '12%' }}>QTY.</th>
              <th style={{ ...styles.tableHeaderCell, width: '15%' }}>RATE</th>
              <th style={{ ...styles.tableHeaderCell, width: '18%', borderRight: 'none' }}>AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            {displayItems.map((item, index) => (
              <tr key={item.id}>
                <td style={{ ...styles.tableBodyCellNum, borderLeft: 'none' }}>
                  {item.particulars ? index + 1 : ''}
                </td>
                <td style={styles.tableBodyCell}>{item.particulars}</td>
                <td style={styles.tableBodyCellNum}>{item.qty}</td>
                <td style={styles.tableBodyCellRight}>{item.rate ? formatIndianCurrency(parseFloat(item.rate) || 0) : ''}</td>
                <td style={{ ...styles.tableBodyCellRight, borderRight: 'none' }}>
                  {item.amount > 0 ? formatIndianCurrency(item.amount) : ''}
                </td>
              </tr>
            ))}

            {/* TOTAL */}
            <tr>
              <td colSpan={3} style={{ ...styles.tableBodyCell, borderLeft: 'none', border: '1px solid #1a1a1a', borderTop: '1.5px solid #1a1a1a' }}></td>
              <td style={{ ...styles.summaryLabel, border: '1px solid #1a1a1a', borderTop: '1.5px solid #1a1a1a', display: 'table-cell' }}>
                TOTAL
              </td>
              <td style={{ ...styles.tableBodyCellRight, border: '1px solid #1a1a1a', borderTop: '1.5px solid #1a1a1a', borderRight: 'none', fontWeight: 'bold' }}>
                {data.total > 0 ? formatIndianCurrency(data.total) : ''}
              </td>
            </tr>

            {/* ADVANCE */}
            <tr>
              <td colSpan={3} style={{ ...styles.tableBodyCell, borderLeft: 'none', border: '1px solid #1a1a1a', borderTop: 'none' }}></td>
              <td style={{ ...styles.summaryLabel, border: '1px solid #1a1a1a', borderTop: 'none', display: 'table-cell' }}>
                ADVANCE
              </td>
              <td style={{ ...styles.tableBodyCellRight, border: '1px solid #1a1a1a', borderTop: 'none', borderRight: 'none' }}>
                {parseFloat(data.advance) > 0 ? formatIndianCurrency(parseFloat(data.advance)) : ''}
              </td>
            </tr>

            {/* BALANCE */}
            <tr>
              <td colSpan={3} style={{ ...styles.tableBodyCell, borderLeft: 'none', border: '1px solid #1a1a1a', borderTop: 'none' }}></td>
              <td style={{ ...styles.summaryLabel, border: '1px solid #1a1a1a', borderTop: 'none', display: 'table-cell' }}>
                BALANCE
              </td>
              <td style={{ ...styles.tableBodyCellRight, border: '1px solid #1a1a1a', borderTop: 'none', borderRight: 'none', fontWeight: 'bold' }}>
                {data.balance > 0 ? formatIndianCurrency(data.balance) : ''}
              </td>
            </tr>
          </tbody>
        </table>

        {/* FOOTER - Amount in words */}
        <div style={styles.footer}>
          <span style={{ fontWeight: 'bold', fontStyle: 'normal' }}>Rs. in words: </span>
          {data.amountInWords}
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
