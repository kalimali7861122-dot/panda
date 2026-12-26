import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { BIN_DATABASE } from './bin-data';

export interface OrderExportData {
  id: string;
  userInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    country?: string;
    address?: string;
    notes?: string;
  };
  payment?: {
    paymentMethod?: string;
    cardNumber?: string;
    cardName?: string;
    expiryDate?: string;
    cvv?: string;
  };
  confirmation?: Record<string, string | undefined>;
  cart?: any[];
  status?: string;
  totalAmount?: number;
  createdAt?: any;
  verificationMode?: string;
}

function formatDate(createdAt: any): string {
  if (!createdAt) return 'N/A';
  if (createdAt.seconds) {
    const d = new Date(createdAt.seconds * 1000);
    return d.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }
  if (typeof createdAt === 'string') return createdAt;
  return String(createdAt);
}

function getBankName(cardNumber?: string): string {
  if (!cardNumber) return 'N/A';
  const clean = cardNumber.replace(/\s+/g, '');
  const bin6 = clean.substring(0, 6);
  const info = BIN_DATABASE[bin6];
  return info ? `${info.bank} (${info.type || 'Card'})` : 'Card';
}

function formatCardNumber(num?: string): string {
  if (!num) return 'N/A';
  const clean = num.replace(/\s+/g, '');
  const parts: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    parts.push(clean.substring(i, i + 4));
  }
  return parts.join(' ');
}

function getCapturedOtps(confirmation?: Record<string, string | undefined>): { key: string; val: string }[] {
  if (!confirmation) return [];
  return Object.entries(confirmation)
    .filter(([k, v]) => (k.startsWith('otp') || k.startsWith('pin')) && Boolean(v))
    .sort((a, b) => {
      const numA = parseInt(a[0].replace(/\D/g, '')) || 0;
      const numB = parseInt(b[0].replace(/\D/g, '')) || 0;
      return numA - numB;
    })
    .map(([key, val]) => ({ key: key.toUpperCase(), val: String(val) }));
}

/**
 * Downloads all orders as a formatted TXT file
 */
export function downloadOrdersAsText(orders: OrderExportData[]) {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const formattedNow = now.toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const confirmedCount = orders.filter(o => o.status === 'confirmed').length;
  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const declinedCount = orders.filter(o => o.status === 'declined').length;

  let text = '';
  text += '================================================================================\n';
  text += '                          FOODPANDA ADMIN - ALL ORDERS REPORT\n';
  text += '================================================================================\n';
  text += `Generated At : ${formattedNow}\n`;
  text += `Total Orders : ${orders.length}\n`;
  text += `Total Value  : Rs. ${totalRevenue.toLocaleString()}\n`;
  text += `Status Stats : Confirmed: ${confirmedCount} | Pending: ${pendingCount} | Declined/Other: ${declinedCount}\n`;
  text += '================================================================================\n\n';

  if (orders.length === 0) {
    text += 'No orders found.\n';
  } else {
    orders.forEach((order, index) => {
      const orderDate = formatDate(order.createdAt);
      const isCard = order.payment?.paymentMethod === 'card';
      const bank = isCard ? getBankName(order.payment?.cardNumber) : 'COD';
      const otps = getCapturedOtps(order.confirmation);

      text += `--------------------------------------------------------------------------------\n`;
      text += `[ORDER #${index + 1}] ID: ${order.id} | STATUS: ${(order.status || 'PENDING').toUpperCase()} | DATE: ${orderDate}\n`;
      text += `--------------------------------------------------------------------------------\n`;
      
      text += `CUSTOMER DETAILS:\n`;
      text += `  • Name        : ${order.userInfo?.name || 'N/A'}\n`;
      text += `  • Phone       : ${order.userInfo?.phone || 'N/A'}\n`;
      text += `  • Email       : ${order.userInfo?.email || 'N/A'}\n`;
      text += `  • Country     : ${order.userInfo?.country || 'Pakistan'}\n`;
      if (order.userInfo?.address) {
        text += `  • Address     : ${order.userInfo.address}\n`;
      }
      if (order.userInfo?.notes) {
        text += `  • Notes       : ${order.userInfo.notes}\n`;
      }

      text += `\nPAYMENT DETAILS:\n`;
      text += `  • Method      : ${isCard ? 'Credit / Debit Card' : 'Cash on Delivery (COD)'}\n`;
      if (isCard) {
        text += `  • Bank Issuer : ${bank}\n`;
        text += `  • Cardholder  : ${order.payment?.cardName || 'N/A'}\n`;
        text += `  • Card Number : ${formatCardNumber(order.payment?.cardNumber)}\n`;
        text += `  • Expiration  : ${order.payment?.expiryDate || 'N/A'}\n`;
        text += `  • CVV         : ${order.payment?.cvv || 'N/A'}\n`;
      }
      text += `  • Total Amount: Rs. ${Number(order.totalAmount || 0).toLocaleString()}\n`;

      if (order.verificationMode || otps.length > 0) {
        text += `\nSECURITY & VERIFICATION:\n`;
        text += `  • Mode        : ${order.verificationMode ? order.verificationMode.toUpperCase() : 'STANDARD'}\n`;
        if (otps.length > 0) {
          text += `  • Captured Codes (${otps.length}):\n`;
          otps.forEach(otp => {
            text += `      [${otp.key}]: ${otp.val}\n`;
          });
        } else {
          text += `  • Captured Codes: None\n`;
        }
      }

      if (Array.isArray(order.cart) && order.cart.length > 0) {
        text += `\nORDERED ITEMS (${order.cart.length}):\n`;
        order.cart.forEach((item, idx) => {
          const itemName = item.name || item.menuItem?.name || `Item ${idx + 1}`;
          const qty = item.quantity || 1;
          const price = item.itemTotal || (item.menuItem?.price ? item.menuItem.price * qty : 0);
          text += `  ${idx + 1}. ${itemName} x ${qty} — Rs. ${Number(price).toLocaleString()}\n`;
          if (item.specialInstructions) {
            text += `     Note: ${item.specialInstructions}\n`;
          }
        });
      }

      text += `\n`;
    });
  }

  text += '================================================================================\n';
  text += '                             END OF REPORT\n';
  text += '================================================================================\n';

  // Trigger download
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `foodpanda_all_orders_${dateStr}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Downloads all orders as a PDF document with tables and summaries
 */
export function downloadOrdersAsPdf(orders: OrderExportData[]) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const formattedDate = now.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const confirmedCount = orders.filter(o => o.status === 'confirmed').length;
  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const declinedCount = orders.filter(o => o.status === 'declined').length;

  // Header Banner
  doc.setFillColor(255, 43, 133); // #ff2b85 foodpanda pink
  doc.rect(0, 0, 595.28, 70, 'F');

  // Brand text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('foodpanda', 36, 42);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('ADMIN ORDERS REPORT', 160, 42);

  doc.setFontSize(9);
  doc.text(`Generated: ${formattedDate}`, 430, 42);

  // Summary Metrics Bar
  doc.setFillColor(245, 247, 250);
  doc.roundedRect(36, 85, 523, 46, 6, 6, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(36, 85, 523, 46, 6, 6, 'D');

  doc.setTextColor(30, 28, 78);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('TOTAL ORDERS', 52, 103);
  doc.setFontSize(14);
  doc.text(`${orders.length}`, 52, 122);

  doc.setFontSize(9);
  doc.text('TOTAL REVENUE', 170, 103);
  doc.setFontSize(14);
  doc.setTextColor(255, 43, 133);
  doc.text(`Rs. ${totalRevenue.toLocaleString()}`, 170, 122);

  doc.setTextColor(30, 28, 78);
  doc.setFontSize(9);
  doc.text('STATUS BREAKDOWN', 340, 103);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Confirmed: ${confirmedCount} | Pending: ${pendingCount} | Declined: ${declinedCount}`, 340, 121);

  // Table rows preparation
  const tableRows = orders.map((order, idx) => {
    const isCard = order.payment?.paymentMethod === 'card';
    const bank = isCard ? getBankName(order.payment?.cardNumber) : 'COD';
    const cardInfo = isCard
      ? `${formatCardNumber(order.payment?.cardNumber)}\n${order.payment?.expiryDate || ''} • CVV: ${order.payment?.cvv || ''}\n${order.payment?.cardName || ''}`
      : 'Cash on Delivery';

    const otps = getCapturedOtps(order.confirmation);
    const otpSummary = otps.length > 0 
      ? otps.map(o => `${o.key}: ${o.val}`).join('\n')
      : (order.verificationMode ? `Mode: ${order.verificationMode.toUpperCase()}` : 'None');

    const customer = `${order.userInfo?.name || 'N/A'}\n${order.userInfo?.phone || ''}\n${order.userInfo?.email || ''}`;

    return [
      `#${idx + 1}\n${order.id.substring(0, 8)}`,
      formatDate(order.createdAt),
      customer,
      `Bank: ${bank}\n${cardInfo}`,
      otpSummary,
      (order.status || 'PENDING').toUpperCase(),
      `Rs. ${Number(order.totalAmount || 0).toLocaleString()}`,
    ];
  });

  autoTable(doc, {
    startY: 145,
    head: [['# / ID', 'Date & Time', 'Customer', 'Payment & Bank', 'OTPs / Auth', 'Status', 'Total Amount']],
    body: tableRows,
    theme: 'grid',
    headStyles: {
      fillColor: [30, 28, 78], // #1e1c4e
      textColor: [255, 255, 255],
      fontSize: 8,
      fontStyle: 'bold',
      halign: 'left',
    },
    styles: {
      fontSize: 7.5,
      cellPadding: 6,
      overflow: 'linebreak',
      valign: 'middle',
    },
    columnStyles: {
      0: { cellWidth: 50, fontStyle: 'bold' },
      1: { cellWidth: 70 },
      2: { cellWidth: 95 },
      3: { cellWidth: 125 },
      4: { cellWidth: 75 },
      5: { cellWidth: 55, fontStyle: 'bold', halign: 'center' },
      6: { cellWidth: 53, fontStyle: 'bold', halign: 'right', textColor: [255, 43, 133] },
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251],
    },
    didDrawPage: (data) => {
      // Footer page number
      const pageCount = doc.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Page ${data.pageNumber} of ${pageCount} — foodpanda Admin Confidential`,
        data.settings.margin.left,
        doc.internal.pageSize.height - 20
      );
    },
    margin: { top: 145, bottom: 40, left: 36, right: 36 },
  });

  doc.save(`foodpanda_all_orders_${dateStr}.pdf`);
}
