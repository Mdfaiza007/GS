/**
 * Header Component – GST & Invoice Calculator
 * Includes: App branding, author info, "Built for Digital Heroes" CTA
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

"use client";

import React from "react";
import { FileText, Mail, User, Zap } from "lucide-react";

const Header: React.FC = () => {
  return (
    <header
      id="app-header"
      className="relative z-10 w-full"
      style={{
        background:
          "linear-gradient(135deg, rgba(15,14,23,0.95) 0%, rgba(26,26,46,0.95) 100%)",
        borderBottom: "1px solid rgba(79,70,229,0.25)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* ── Top stripe: author info + Digital Heroes CTA ── */}
      <div
        style={{
          background: "rgba(79,70,229,0.12)",
          borderBottom: "1px solid rgba(79,70,229,0.15)",
        }}
      >
        <div
          className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2"
          style={{ fontSize: "0.82rem" }}
        >
          {/* Author info */}
          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1.5">
              <User size={13} className="text-indigo-400" />
              <span className="text-slate-200 font-semibold">Md Faizan</span>
            </span>
            <a
              href="mailto:mdfaizan35609@gmail.com"
              id="author-email-link"
              className="flex items-center gap-1.5 hover:text-indigo-300 transition-colors"
            >
              <Mail size={13} className="text-indigo-400" />
              <span>mdfaizan35609@gmail.com</span>
            </a>
          </div>

          {/* ★ MANDATORY: Built for Digital Heroes button */}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            id="digital-heroes-btn"
            className="btn-hero"
            style={{ fontSize: "0.82rem", padding: "6px 18px" }}
            aria-label="Visit Digital Heroes Co"
          >
            <Zap size={14} fill="currentColor" />
            Built for Digital Heroes
          </a>
        </div>
      </div>

      {/* ── Main header: logo + tagline ── */}
      <div className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Icon badge */}
          <div
            className="animate-pulse-glow"
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <FileText size={24} color="#fff" />
          </div>

          <div>
            <h1
              className="font-bold gradient-text"
              style={{ fontSize: "clamp(1.25rem, 3vw, 1.75rem)", lineHeight: 1.2 }}
            >
              GST &amp; Invoice Calculator
            </h1>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 2 }}>
              Professional billing &amp; tax calculation tool
            </p>
          </div>
        </div>

        {/* Stats pill */}
        <div className="flex items-center gap-2 flex-wrap">
          {["5%", "12%", "18%", "28%"].map((rate) => (
            <span
              key={rate}
              style={{
                padding: "4px 12px",
                borderRadius: 20,
                fontSize: "0.78rem",
                fontWeight: 600,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text-muted)",
              }}
            >
              GST {rate}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
