/**
 * GST Calculation Utilities
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

import { GSTRate, InvoiceItem, InvoiceTotals, ItemForm } from "@/types/invoice";

/** Round to 2 decimal places */
export const round2 = (n: number) => Math.round(n * 100) / 100;

/** Format a number as Indian Rupees */
export const formatINR = (amount: number): string =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

/** Available GST rate options */
export const GST_RATES: GSTRate[] = [0, 5, 12, 18, 28];

/** Compute derived values for a single invoice item */
export const computeItem = (
  id: string,
  form: ItemForm
): InvoiceItem => {
  const quantity = parseFloat(form.quantity) || 0;
  const price    = parseFloat(form.price)    || 0;
  const subtotal  = round2(quantity * price);
  const gstAmount = round2(subtotal * (form.gstRate / 100));
  const total     = round2(subtotal + gstAmount);

  return {
    id,
    name: form.name.trim(),
    quantity,
    price,
    gstRate: form.gstRate,
    subtotal,
    gstAmount,
    total,
  };
};

/** Aggregate totals across all items */
export const computeTotals = (items: InvoiceItem[]): InvoiceTotals => {
  const subtotal   = round2(items.reduce((s, i) => s + i.subtotal,  0));
  const totalGST   = round2(items.reduce((s, i) => s + i.gstAmount, 0));
  const grandTotal = round2(subtotal + totalGST);
  return { subtotal, totalGST, grandTotal };
};

/** Generate a padded invoice number e.g. INV-0001 */
export const generateInvoiceNumber = (count: number): string =>
  `INV-${String(count).padStart(4, "0")}`;

/** Return today's date formatted as DD/MM/YYYY */
export const todayFormatted = (): string => {
  const d = new Date();
  return [
    String(d.getDate()).padStart(2, "0"),
    String(d.getMonth() + 1).padStart(2, "0"),
    d.getFullYear(),
  ].join("/");
};

/** Badge colour class based on GST rate */
export const gstBadgeClass = (rate: GSTRate): string => {
  switch (rate) {
    case 5:  return "gst-badge";
    case 12: return "gst-badge !bg-cyan-900/30 !text-cyan-300 !border-cyan-700/40";
    case 18: return "gst-badge !bg-amber-900/30 !text-amber-300 !border-amber-700/40";
    case 28: return "gst-badge !bg-rose-900/30 !text-rose-300 !border-rose-700/40";
    default: return "gst-badge !bg-gray-800 !text-gray-400 !border-gray-700";
  }
};
