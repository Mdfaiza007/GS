/**
 * SummaryPanel Component – Shows subtotal, GST, grand total
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

"use client";

import React from "react";
import { TrendingUp, BadgeIndianRupee, ReceiptText } from "lucide-react";
import { InvoiceTotals } from "@/types/invoice";
import { formatINR } from "@/lib/gstUtils";

interface Props {
  totals: InvoiceTotals;
  itemCount: number;
}

const SummaryPanel: React.FC<Props> = ({ totals, itemCount }) => {
  const cards = [
    {
      id: "summary-subtotal",
      label: "Subtotal (Pre-GST)",
      value: totals.subtotal,
      icon: <ReceiptText size={20} />,
      color: "#818cf8",
      bg: "rgba(79,70,229,0.12)",
      border: "rgba(79,70,229,0.25)",
    },
    {
      id: "summary-gst",
      label: `GST Amount`,
      value: totals.totalGST,
      icon: <TrendingUp size={20} />,
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.1)",
      border: "rgba(245,158,11,0.25)",
    },
    {
      id: "summary-grand-total",
      label: "Grand Total (incl. GST)",
      value: totals.grandTotal,
      icon: <BadgeIndianRupee size={20} />,
      color: "#10b981",
      bg: "rgba(16,185,129,0.12)",
      border: "rgba(16,185,129,0.3)",
      highlight: true,
    },
  ];

  return (
    <div id="summary-panel">
      {/* Item count badge */}
      {itemCount > 0 && (
        <p
          style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: 12 }}
        >
          {itemCount} line item{itemCount !== 1 ? "s" : ""} in this invoice
        </p>
      )}

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 14,
        }}
      >
        {cards.map(({ id, label, value, icon, color, bg, border, highlight }) => (
          <div
            key={id}
            id={id}
            className="summary-card animate-fade-up"
            style={{
              background: bg,
              border: `1px solid ${border}`,
              transform: highlight ? undefined : undefined,
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: `${color}22`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color,
                margin: "0 auto 10px",
              }}
            >
              {icon}
            </div>

            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 500, marginBottom: 4 }}>
              {label}
            </p>
            <p
              style={{
                fontSize: highlight ? "1.5rem" : "1.2rem",
                fontWeight: 800,
                color,
                fontVariantNumeric: "tabular-nums",
                letterSpacing: "-0.02em",
              }}
            >
              {formatINR(value)}
            </p>

            {/* Grand total: show effective rate */}
            {highlight && totals.subtotal > 0 && (
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  marginTop: 4,
                }}
              >
                Effective GST: {((totals.totalGST / totals.subtotal) * 100).toFixed(1)}%
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryPanel;
