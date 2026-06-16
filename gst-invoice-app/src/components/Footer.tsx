/**
 * Footer Component
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

"use client";

import React from "react";
import { Mail, User, Heart, Zap, ExternalLink } from "lucide-react";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      id="app-footer"
      style={{
        background: "rgba(15,14,23,0.95)",
        borderTop: "1px solid rgba(79,70,229,0.2)",
        backdropFilter: "blur(20px)",
        marginTop: "auto",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main footer content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 32,
            marginBottom: 32,
          }}
        >
          {/* Brand */}
          <div>
            <h3
              className="gradient-text"
              style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 8 }}
            >
              GST &amp; Invoice Calculator
            </h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
              Professional billing tool supporting all GST slabs (5%, 12%, 18%, 28%).
              Generate, preview and download PDF invoices instantly.
            </p>
          </div>

          {/* Author info ── MANDATORY display */}
          <div>
            <h4
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              Developer
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div className="flex items-center gap-2" style={{ fontSize: "0.9rem" }}>
                <User size={15} style={{ color: "var(--primary-light)", flexShrink: 0 }} />
                <span
                  id="footer-author-name"
                  style={{ fontWeight: 700, color: "#e2e8f0" }}
                >
                  Md Faizan
                </span>
              </div>
              <a
                href="mailto:mdfaizan35609@gmail.com"
                id="footer-author-email"
                className="flex items-center gap-2 hover:text-indigo-300 transition-colors"
                style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}
              >
                <Mail size={15} style={{ color: "var(--primary-light)", flexShrink: 0 }} />
                mdfaizan35609@gmail.com
              </a>
            </div>
          </div>

          {/* Digital Heroes CTA ── MANDATORY */}
          <div>
            <h4
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              Powered By
            </h4>
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              id="footer-digital-heroes-btn"
              className="btn-hero"
              style={{ display: "inline-flex", fontSize: "0.88rem" }}
              aria-label="Visit Digital Heroes Co"
            >
              <Zap size={15} fill="currentColor" />
              Built for Digital Heroes
              <ExternalLink size={13} style={{ opacity: 0.7 }} />
            </a>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 10, lineHeight: 1.6 }}>
              Empowering digital entrepreneurs with smart business tools.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 20,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            fontSize: "0.78rem",
            color: "var(--text-muted)",
          }}
        >
          <span>
            © {year} GST &amp; Invoice Calculator. Built with{" "}
            <Heart size={11} style={{ display: "inline", color: "#ef4444", verticalAlign: "middle" }} />{" "}
            by <strong style={{ color: "#e2e8f0" }}>Md Faizan</strong>
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            All calculations are for reference only. Consult a CA for official filings.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
