/**
 * GST & Invoice Calculator – Main Page
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 *
 * Features:
 *  ✓ Add multiple products with name, qty, price, GST rate (5/12/18/28%)
 *  ✓ Auto-calculate subtotal, GST amount, grand total per item + overall
 *  ✓ Itemized invoice table with delete per row
 *  ✓ Invoice meta: number, date, business & client names
 *  ✓ Summary cards (subtotal, total GST, grand total)
 *  ✓ Download invoice as PDF (html2canvas + jsPDF)
 *  ✓ "Built for Digital Heroes" CTA → digitalheroesco.com
 *  ✓ Author: Md Faizan | mdfaizan35609@gmail.com
 */

"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { RefreshCw, FileText, Info } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ItemForm from "@/components/ItemForm";
import InvoiceTable from "@/components/InvoiceTable";
import SummaryPanel from "@/components/SummaryPanel";
import InvoiceMetaForm from "@/components/InvoiceMetaForm";
import PdfDownload from "@/components/PdfDownload";
import { InvoiceItem, InvoiceMeta, ItemForm as ItemFormType } from "@/types/invoice";
import { computeItem, computeTotals, generateInvoiceNumber, todayFormatted } from "@/lib/gstUtils";

/* ─── Initial invoice meta ─── */
let invoiceCounter = 1;

const buildMeta = (): InvoiceMeta => ({
  invoiceNumber: generateInvoiceNumber(invoiceCounter++),
  date: todayFormatted(),
  businessName: "",
  clientName: "",
});

export default function HomePage() {
  const [items, setItems]   = useState<InvoiceItem[]>([]);
  const [meta, setMeta]     = useState<InvoiceMeta>(buildMeta);
  const invoiceRef = useRef<HTMLDivElement>(null);

  /* Derived totals (memoised) */
  const totals = useMemo(() => computeTotals(items), [items]);

  /* Add item */
  const handleAdd = useCallback((form: ItemFormType) => {
    const item = computeItem(uuidv4(), form);
    setItems((prev) => [...prev, item]);
  }, []);

  /* Remove item by id */
  const handleRemove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  /* Reset entire invoice */
  const handleClear = () => {
    if (items.length === 0) return;
    if (window.confirm("Clear all items and start a new invoice?")) {
      setItems([]);
      setMeta(buildMeta());
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* ── Fixed background grid overlay ── */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <Header />

      {/* ── Page hero banner ── */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "40px 16px 0",
          textAlign: "center",
        }}
      >
        <div className="max-w-2xl mx-auto">
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 14px",
              borderRadius: 20,
              background: "rgba(79,70,229,0.15)",
              border: "1px solid rgba(79,70,229,0.3)",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--primary-light)",
              marginBottom: 16,
            }}
          >
            <Info size={12} />
            India GST compliant · 5% · 12% · 18% · 28%
          </span>
          <h2
            className="gradient-text"
            style={{
              fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: 10,
            }}
          >
            Professional GST Invoice Generator
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", maxWidth: 520, margin: "0 auto" }}>
            Add products, auto-calculate taxes, and download a polished PDF invoice in seconds.
          </p>
        </div>
      </section>

      {/* ── Main content ── */}
      <main
        id="main-content"
        style={{
          flex: 1,
          position: "relative",
          zIndex: 1,
          maxWidth: 1100,
          width: "100%",
          margin: "32px auto",
          padding: "0 16px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* ── SECTION 1: Invoice Meta ── */}
        <div className="glass-card p-6 animate-fade-up">
          <div className="flex items-center gap-2 mb-5">
            <FileText size={18} style={{ color: "var(--primary-light)" }} />
            <h2 style={{ fontWeight: 700, fontSize: "1.05rem", color: "white" }}>
              Invoice Details
            </h2>
          </div>
          <InvoiceMetaForm meta={meta} onChange={setMeta} />
        </div>

        {/* ── SECTION 2: Add Item Form ── */}
        <ItemForm onAdd={handleAdd} />

        {/* ── SECTION 3: Invoice Table ── */}
        <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <div className="flex items-center gap-2">
              <FileText size={18} style={{ color: "var(--primary-light)" }} />
              <h2 style={{ fontWeight: 700, fontSize: "1.05rem", color: "white" }}>
                Invoice Items
                {items.length > 0 && (
                  <span
                    style={{
                      marginLeft: 8,
                      padding: "2px 10px",
                      borderRadius: 20,
                      background: "rgba(79,70,229,0.2)",
                      color: "var(--primary-light)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                    }}
                  >
                    {items.length}
                  </span>
                )}
              </h2>
            </div>
            {items.length > 0 && (
              <button
                id="btn-clear-invoice"
                onClick={handleClear}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 16px",
                  borderRadius: 8,
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  color: "#ef4444",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.1)";
                }}
              >
                <RefreshCw size={13} />
                Clear All
              </button>
            )}
          </div>

          <div ref={invoiceRef}>
            <InvoiceTable items={items} onRemove={handleRemove} />
          </div>
        </div>

        {/* ── SECTION 4: Summary + Download ── */}
        {items.length > 0 && (
          <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <h2 style={{ fontWeight: 700, fontSize: "1.05rem", color: "white", marginBottom: 20 }}>
              Invoice Summary
            </h2>
            <SummaryPanel totals={totals} itemCount={items.length} />

            {/* Divider */}
            <div
              style={{
                height: 1,
                background: "rgba(255,255,255,0.08)",
                margin: "24px 0",
              }}
            />

            {/* Download */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
              <PdfDownload items={items} totals={totals} meta={meta} />
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                PDF includes all items, GST breakdown, and invoice details.
              </p>
            </div>
          </div>
        )}

        {/* ── INFO BANNER (when empty) ── */}
        {items.length === 0 && (
          <div
            className="animate-fade-up"
            style={{
              padding: "20px 24px",
              borderRadius: 12,
              background: "rgba(6,182,212,0.07)",
              border: "1px solid rgba(6,182,212,0.2)",
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              animationDelay: "0.2s",
            }}
          >
            <Info size={18} style={{ color: "#06b6d4", flexShrink: 0, marginTop: 2 }} />
            <div>
              <p style={{ fontWeight: 600, color: "#67e8f9", marginBottom: 4 }}>
                How to use
              </p>
              <ol
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  paddingLeft: 18,
                  lineHeight: 1.9,
                }}
              >
                <li>Fill in your <strong style={{ color: "var(--text)" }}>Invoice Details</strong> above (business name, client name).</li>
                <li>Add products/services using the <strong style={{ color: "var(--text)" }}>Add Product</strong> form — enter name, quantity, price, and select a GST rate.</li>
                <li>The invoice table and summary panel update automatically.</li>
                <li>Click <strong style={{ color: "var(--text)" }}>Download Invoice PDF</strong> to save a professional PDF.</li>
              </ol>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
