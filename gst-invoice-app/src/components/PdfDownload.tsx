/**
 * PdfDownload Component – renders a hidden printable invoice and downloads it as PDF
 * Uses html2canvas + jsPDF for pure-client-side PDF generation
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

"use client";

import React, { useRef, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { InvoiceItem, InvoiceMeta, InvoiceTotals } from "@/types/invoice";
import { formatINR } from "@/lib/gstUtils";

interface Props {
  items: InvoiceItem[];
  totals: InvoiceTotals;
  meta: InvoiceMeta;
}

const PdfDownload: React.FC<Props> = ({ items, totals, meta }) => {
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (items.length === 0) {
      alert("Please add at least one item before downloading the invoice.");
      return;
    }
    setLoading(true);
    try {
      // Dynamic imports to keep initial bundle small
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const element = invoiceRef.current;
      if (!element) return;

      // Make the hidden element temporarily visible for capture
      element.style.display = "block";
      element.style.position = "fixed";
      element.style.left = "-9999px";
      element.style.top = "0";

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      element.style.display = "none";
      element.style.position = "";
      element.style.left = "";
      element.style.top = "";

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth  = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth   = pageWidth;
      const imgHeight  = (canvas.height * imgWidth) / canvas.width;

      // If content is taller than one page, scale to fit
      if (imgHeight > pageHeight) {
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, pageHeight);
      } else {
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      }

      pdf.save(`${meta.invoiceNumber}-GST-Invoice.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Could not generate PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── Download Button ── */}
      <button
        id="btn-download-pdf"
        onClick={handleDownload}
        disabled={loading || items.length === 0}
        className="btn-glow"
        style={{
          padding: "12px 28px",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          opacity: items.length === 0 ? 0.5 : 1,
          cursor: items.length === 0 ? "not-allowed" : "pointer",
          fontSize: "0.95rem",
        }}
        aria-label="Download invoice as PDF"
      >
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {loading ? (
            <>
              <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} />
              Generating PDF…
            </>
          ) : (
            <>
              <Download size={18} />
              Download Invoice PDF
            </>
          )}
        </span>
      </button>

      {/* ── Hidden printable invoice template ── */}
      <div ref={invoiceRef} style={{ display: "none" }}>
        <div
          style={{
            width: 794,
            minHeight: 1123,
            padding: "48px 52px",
            fontFamily: "'Segoe UI', Arial, sans-serif",
            color: "#1a1a2e",
            background: "#fff",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              paddingBottom: 28,
              borderBottom: "3px solid #4f46e5",
              marginBottom: 28,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  marginBottom: 4,
                }}
              >
                TAX INVOICE
              </div>
              <div style={{ fontSize: 13, color: "#64748b" }}>
                GST &amp; Invoice Calculator — digitalheroesco.com
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 14, color: "#64748b", marginBottom: 2 }}>
                Invoice No: <strong style={{ color: "#1a1a2e" }}>{meta.invoiceNumber}</strong>
              </div>
              <div style={{ fontSize: 14, color: "#64748b", marginBottom: 2 }}>
                Date: <strong style={{ color: "#1a1a2e" }}>{meta.date}</strong>
              </div>
              <div style={{ fontSize: 13, color: "#64748b" }}>
                Generated by: <strong style={{ color: "#4f46e5" }}>Md Faizan</strong>
              </div>
              <div style={{ fontSize: 12, color: "#94a3b8" }}>mdfaizan35609@gmail.com</div>
            </div>
          </div>

          {/* Bill From / To */}
          <div style={{ display: "flex", gap: 40, marginBottom: 32 }}>
            {[
              { heading: "FROM", value: meta.businessName || "—" },
              { heading: "BILL TO", value: meta.clientName || "—" },
            ].map(({ heading, value }) => (
              <div key={heading} style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "#4f46e5",
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  {heading}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e" }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Items table */}
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 28 }}>
            <thead>
              <tr style={{ background: "#4f46e5" }}>
                {["#", "Product / Service", "Qty", "Unit Price", "GST%", "Subtotal", "GST Amt", "Total"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "9px 12px",
                      color: "#fff",
                      fontSize: 11,
                      fontWeight: 700,
                      textAlign: h === "#" || h === "Product / Service" ? "left" : "right",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr
                  key={item.id}
                  style={{ background: idx % 2 === 0 ? "#f8f9ff" : "#fff" }}
                >
                  <td style={{ padding: "9px 12px", fontSize: 13, color: "#64748b" }}>{idx + 1}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, fontWeight: 600 }}>{item.name}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, textAlign: "right" }}>{item.quantity}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, textAlign: "right" }}>{formatINR(item.price)}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, textAlign: "right", color: "#4f46e5", fontWeight: 600 }}>
                    {item.gstRate}%
                  </td>
                  <td style={{ padding: "9px 12px", fontSize: 13, textAlign: "right" }}>{formatINR(item.subtotal)}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, textAlign: "right", color: "#d97706" }}>
                    {formatINR(item.gstAmount)}
                  </td>
                  <td style={{ padding: "9px 12px", fontSize: 13, textAlign: "right", fontWeight: 700, color: "#059669" }}>
                    {formatINR(item.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals box */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 40 }}>
            <div
              style={{
                minWidth: 320,
                border: "1px solid #e2e8f0",
                borderRadius: 12,
                overflow: "hidden",
              }}
            >
              {[
                { label: "Subtotal", value: totals.subtotal, color: "#1a1a2e" },
                { label: "Total GST", value: totals.totalGST, color: "#d97706" },
              ].map(({ label, value, color }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 20px",
                    borderBottom: "1px solid #e2e8f0",
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: "#64748b" }}>{label}</span>
                  <strong style={{ color }}>{formatINR(value)}</strong>
                </div>
              ))}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  background: "#4f46e5",
                  fontSize: 16,
                }}
              >
                <span style={{ color: "#c7d2fe", fontWeight: 600 }}>Grand Total</span>
                <strong style={{ color: "#fff", fontSize: 18 }}>{formatINR(totals.grandTotal)}</strong>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              borderTop: "1px solid #e2e8f0",
              paddingTop: 16,
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11,
              color: "#94a3b8",
            }}
          >
            <span>Generated by GST &amp; Invoice Calculator · Built for Digital Heroes</span>
            <span>Md Faizan · mdfaizan35609@gmail.com</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default PdfDownload;
