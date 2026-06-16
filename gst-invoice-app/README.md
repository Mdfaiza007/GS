# GST & Invoice Calculator

A professional, fully functional **GST & Invoice Calculator** built with **Next.js 16 + Tailwind CSS v4**.

> **Author:** Md Faizan · mdfaizan35609@gmail.com  
> **Built for:** [Digital Heroes Co](https://digitalheroesco.com)

---

## ✨ Features

| Feature | Details |
|---|---|
| **GST Calculation** | Supports 0%, 5%, 12%, 18%, 28% rates |
| **Multiple Items** | Add unlimited products/services to one invoice |
| **Live Preview** | Auto-calculates subtotal, GST amount & total as you type |
| **Invoice Table** | Itemized table with per-row delete |
| **Summary Panel** | Subtotal, total GST, grand total cards |
| **PDF Download** | One-click PDF via html2canvas + jsPDF |
| **Invoice Meta** | Invoice number, date, business & client names |
| **Dark Glassmorphism UI** | Premium animated dark theme |
| **Mobile Responsive** | Works on all screen sizes |
| **Vercel Ready** | Zero-config deploy on Vercel free plan |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# http://localhost:3000
```

## 🌐 Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import the repository
4. Click **Deploy** — no environment variables needed

Or use the Vercel CLI:
```bash
npx vercel --prod
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout, metadata, Inter font
│   ├── page.tsx          # Main calculator page
│   └── globals.css       # Global styles + design tokens
├── components/
│   ├── Header.tsx        # Header with Digital Heroes CTA
│   ├── Footer.tsx        # Footer with author info
│   ├── ItemForm.tsx      # Add product form with live preview
│   ├── InvoiceTable.tsx  # Itemized invoice table
│   ├── SummaryPanel.tsx  # Totals summary cards
│   ├── InvoiceMetaForm.tsx # Invoice number / date / names
│   └── PdfDownload.tsx   # PDF generation button + template
├── lib/
│   └── gstUtils.ts       # GST math, INR formatting utilities
└── types/
    └── invoice.ts        # TypeScript interfaces
```

---

## 🛠 Tech Stack

- **Next.js 16** – App Router, React Server Components
- **React 19** – Latest React with concurrent features
- **Tailwind CSS v4** – Utility-first styling
- **TypeScript** – Full type safety
- **jsPDF + html2canvas** – Client-side PDF generation
- **lucide-react** – Icons
- **Inter** (Google Fonts) – Typography

---

## 📜 License

MIT — Free to use, fork, and modify.

---

*© 2025 Md Faizan · mdfaizan35609@gmail.com · Built for Digital Heroes*
