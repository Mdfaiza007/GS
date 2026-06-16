/**
 * ItemForm Component – Add a new product line to the invoice
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

"use client";

import React, { useEffect, useState } from "react";
import { Plus, Calculator, ShoppingCart } from "lucide-react";
import { GSTRate, ItemForm as ItemFormType } from "@/types/invoice";
import { GST_RATES, computeItem, formatINR } from "@/lib/gstUtils";

interface Props {
  onAdd: (form: ItemFormType) => void;
}

const EMPTY_FORM: ItemFormType = {
  name: "",
  quantity: "",
  price: "",
  gstRate: 18,
};

const ItemForm: React.FC<Props> = ({ onAdd }) => {
  const [form, setForm] = useState<ItemFormType>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ItemFormType, string>>>({});
  const [preview, setPreview] = useState<{ subtotal: number; gstAmount: number; total: number } | null>(null);

  /* Live preview whenever form values change */
  useEffect(() => {
    const qty  = parseFloat(form.quantity);
    const prc  = parseFloat(form.price);
    if (!isNaN(qty) && qty > 0 && !isNaN(prc) && prc > 0) {
      const item = computeItem("preview", form);
      setPreview({ subtotal: item.subtotal, gstAmount: item.gstAmount, total: item.total });
    } else {
      setPreview(null);
    }
  }, [form]);

  const validate = (): boolean => {
    const errs: typeof errors = {};
    if (!form.name.trim())             errs.name     = "Product name is required";
    const qty = parseFloat(form.quantity);
    if (isNaN(qty) || qty <= 0)        errs.quantity = "Enter a valid quantity > 0";
    const prc = parseFloat(form.price);
    if (isNaN(prc) || prc <= 0)        errs.price    = "Enter a valid price > 0";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field: keyof ItemFormType, value: string | GSTRate) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd(form);
    setForm(EMPTY_FORM);
    setPreview(null);
  };

  return (
    <div className="glass-card p-6 animate-fade-up">
      {/* Section heading */}
      <div className="flex items-center gap-2 mb-5">
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ShoppingCart size={18} color="#fff" />
        </div>
        <div>
          <h2 className="font-bold text-white" style={{ fontSize: "1.05rem" }}>
            Add Product / Service
          </h2>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            Fill in details and click Add to Invoice
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} id="add-item-form" noValidate>
        {/* Grid of inputs */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "16px",
            marginBottom: "16px",
          }}
        >
          {/* Product Name */}
          <div>
            <label
              htmlFor="input-name"
              style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: 6 }}
            >
              Product / Service Name *
            </label>
            <input
              id="input-name"
              type="text"
              className="form-input"
              placeholder="e.g. Web Design Service"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              maxLength={100}
            />
            {errors.name && (
              <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: 4 }}>{errors.name}</p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label
              htmlFor="input-quantity"
              style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: 6 }}
            >
              Quantity *
            </label>
            <input
              id="input-quantity"
              type="number"
              className="form-input"
              placeholder="1"
              min="0.01"
              step="0.01"
              value={form.quantity}
              onChange={(e) => handleChange("quantity", e.target.value)}
            />
            {errors.quantity && (
              <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: 4 }}>{errors.quantity}</p>
            )}
          </div>

          {/* Unit Price */}
          <div>
            <label
              htmlFor="input-price"
              style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: 6 }}
            >
              Unit Price (₹) *
            </label>
            <input
              id="input-price"
              type="number"
              className="form-input"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={(e) => handleChange("price", e.target.value)}
            />
            {errors.price && (
              <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: 4 }}>{errors.price}</p>
            )}
          </div>

          {/* GST Rate */}
          <div>
            <label
              htmlFor="input-gst"
              style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: 6 }}
            >
              GST Rate *
            </label>
            <select
              id="input-gst"
              className="form-input"
              value={form.gstRate}
              onChange={(e) => handleChange("gstRate", parseInt(e.target.value) as GSTRate)}
            >
              {GST_RATES.map((r) => (
                <option key={r} value={r}>
                  {r === 0 ? "0% – Exempt" : `${r}%`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Preview */}
        {preview && (
          <div
            id="item-preview"
            className="animate-fade-up"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              padding: "14px 18px",
              borderRadius: 12,
              background: "rgba(79,70,229,0.1)",
              border: "1px solid rgba(79,70,229,0.25)",
              marginBottom: 16,
              alignItems: "center",
            }}
          >
            <Calculator size={16} style={{ color: "var(--primary-light)", flexShrink: 0 }} />
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Live Preview:</span>
            {[
              { label: "Subtotal", val: preview.subtotal },
              { label: `GST (${form.gstRate}%)`, val: preview.gstAmount },
              { label: "Total", val: preview.total, highlight: true },
            ].map(({ label, val, highlight }) => (
              <span
                key={label}
                style={{
                  fontSize: "0.82rem",
                  padding: "3px 10px",
                  borderRadius: 6,
                  background: highlight ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.05)",
                  color: highlight ? "#10b981" : "var(--text)",
                  fontWeight: highlight ? 700 : 500,
                }}
              >
                {label}: <strong>{formatINR(val)}</strong>
              </span>
            ))}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          id="btn-add-item"
          className="btn-glow"
          style={{ padding: "11px 28px", display: "inline-flex", alignItems: "center", gap: 8 }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Plus size={18} />
            Add to Invoice
          </span>
        </button>
      </form>
    </div>
  );
};

export default ItemForm;
