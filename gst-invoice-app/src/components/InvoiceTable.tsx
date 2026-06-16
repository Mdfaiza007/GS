/**
 * InvoiceTable Component – Displays itemized list with actions
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

"use client";

import React from "react";
import { Trash2, Package } from "lucide-react";
import { InvoiceItem } from "@/types/invoice";
import { formatINR, gstBadgeClass } from "@/lib/gstUtils";

interface Props {
  items: InvoiceItem[];
  onRemove: (id: string) => void;
}

const InvoiceTable: React.FC<Props> = ({ items, onRemove }) => {
  if (items.length === 0) {
    return (
      <div
        id="empty-invoice-placeholder"
        style={{
          padding: "48px 24px",
          textAlign: "center",
          border: "2px dashed rgba(255,255,255,0.1)",
          borderRadius: 16,
          color: "var(--text-muted)",
        }}
      >
        <Package size={44} style={{ margin: "0 auto 12px", opacity: 0.3 }} />
        <p style={{ fontWeight: 600, fontSize: "1rem", marginBottom: 6, color: "var(--text)" }}>
          No items added yet
        </p>
        <p style={{ fontSize: "0.85rem" }}>
          Fill in the form above and click &quot;Add to Invoice&quot; to get started.
        </p>
      </div>
    );
  }

  return (
    <div
      id="invoice-table-wrapper"
      style={{ overflowX: "auto", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <table className="invoice-table">
        <thead>
          <tr>
            <th style={{ width: 36 }}>#</th>
            <th>Product / Service</th>
            <th style={{ textAlign: "right" }}>Qty</th>
            <th style={{ textAlign: "right" }}>Unit Price</th>
            <th style={{ textAlign: "center" }}>GST</th>
            <th style={{ textAlign: "right" }}>Subtotal</th>
            <th style={{ textAlign: "right" }}>GST Amt</th>
            <th style={{ textAlign: "right" }}>Total</th>
            <th style={{ textAlign: "center" }}>Del</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={item.id} className="animate-fade-up" style={{ animationDelay: `${idx * 0.05}s` }}>
              <td style={{ color: "var(--text-muted)", fontWeight: 600, fontSize: "0.85rem" }}>
                {idx + 1}
              </td>
              <td>
                <span style={{ fontWeight: 600, color: "#e2e8f0" }}>{item.name}</span>
              </td>
              <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                {item.quantity.toLocaleString("en-IN")}
              </td>
              <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                {formatINR(item.price)}
              </td>
              <td style={{ textAlign: "center" }}>
                <span className={gstBadgeClass(item.gstRate)}>
                  {item.gstRate}%
                </span>
              </td>
              <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                {formatINR(item.subtotal)}
              </td>
              <td style={{ textAlign: "right", color: "#f59e0b", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
                +{formatINR(item.gstAmount)}
              </td>
              <td style={{ textAlign: "right", color: "#10b981", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
                {formatINR(item.total)}
              </td>
              <td style={{ textAlign: "center" }}>
                <button
                  onClick={() => onRemove(item.id)}
                  id={`btn-remove-${item.id}`}
                  aria-label={`Remove ${item.name}`}
                  style={{
                    background: "rgba(239,68,68,0.12)",
                    border: "1px solid rgba(239,68,68,0.25)",
                    borderRadius: 8,
                    color: "#ef4444",
                    padding: "5px 8px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.12)";
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceTable;
