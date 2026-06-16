/**
 * InvoiceMeta Component – Invoice number, date, business & client info
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

"use client";

import React from "react";
import { Building2, UserCheck, Calendar, Hash } from "lucide-react";
import { InvoiceMeta as MetaType } from "@/types/invoice";

interface Props {
  meta: MetaType;
  onChange: (meta: MetaType) => void;
}

interface Field {
  key: keyof MetaType;
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  readOnly?: boolean;
}

const InvoiceMetaForm: React.FC<Props> = ({ meta, onChange }) => {
  const fields: Field[] = [
    {
      key: "invoiceNumber",
      label: "Invoice Number",
      placeholder: "INV-0001",
      icon: <Hash size={14} />,
      readOnly: true,
    },
    {
      key: "date",
      label: "Invoice Date",
      placeholder: "DD/MM/YYYY",
      icon: <Calendar size={14} />,
      readOnly: true,
    },
    {
      key: "businessName",
      label: "Your Business Name",
      placeholder: "e.g. Faizan Enterprises",
      icon: <Building2 size={14} />,
    },
    {
      key: "clientName",
      label: "Client / Bill To",
      placeholder: "e.g. XYZ Corporation",
      icon: <UserCheck size={14} />,
    },
  ];

  return (
    <div
      id="invoice-meta-form"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 16,
      }}
    >
      {fields.map(({ key, label, placeholder, icon, readOnly }) => (
        <div key={key}>
          <label
            htmlFor={`meta-${key}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--text-muted)",
              marginBottom: 6,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            <span style={{ color: "var(--primary-light)" }}>{icon}</span>
            {label}
          </label>
          <input
            id={`meta-${key}`}
            type="text"
            className="form-input"
            placeholder={placeholder}
            value={meta[key]}
            readOnly={readOnly}
            onChange={(e) => onChange({ ...meta, [key]: e.target.value })}
            style={readOnly ? { opacity: 0.7, cursor: "default" } : undefined}
          />
        </div>
      ))}
    </div>
  );
};

export default InvoiceMetaForm;
