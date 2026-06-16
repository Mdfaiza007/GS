/**
 * Shared TypeScript types for GST Invoice Calculator
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

/** GST rate options allowed by Indian tax law */
export type GSTRate = 0 | 5 | 12 | 18 | 28;

/** A single line item on the invoice */
export interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;      // unit price (₹)
  gstRate: GSTRate;   // GST % to apply
  subtotal: number;   // quantity × price
  gstAmount: number;  // subtotal × (gstRate / 100)
  total: number;      // subtotal + gstAmount
}

/** Aggregated totals shown in the summary section */
export interface InvoiceTotals {
  subtotal: number;
  totalGST: number;
  grandTotal: number;
}

/** Form state for adding / editing an item */
export interface ItemForm {
  name: string;
  quantity: string;
  price: string;
  gstRate: GSTRate;
}

/** Invoice meta-information for the header */
export interface InvoiceMeta {
  invoiceNumber: string;
  date: string;
  businessName: string;
  clientName: string;
}
