"use client";

import React from "react";
import Link from "next/link";

export default function ArticlesPage() {
  return (
    <div className="articles-page-container">
      {/* Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <Link href="/education">Education</Link>
            <span className="sep">›</span>
            <span className="current">Articles</span>
          </div>
          <h1>Clinical <em>Articles</em> &amp; Insights</h1>
          <p>
            Read laboratory case reviews, material science research summaries, and tips for digital impression scanning.
          </p>
        </div>
      </div>

      {/* Articles list */}
      <section className="articles-list-section">
        <div className="wrap">
          <div className="articles-grid">
            {[
              {
                title: "Mastering Margin Definition: Chamfers vs. Shoulders",
                desc: "A review of scanner-friendly crown preparation styles, focusing on why sharp corners create virtual noise and chamfer margins seat faster.",
                date: "May 25, 2026",
                author: "Enrico Romano",
                readTime: "5 min read",
                tag: "Margin Prep"
              },
              {
                title: "Zirconia vs. Lithium Disilicate: Tactical Material Selection",
                desc: "When monolithic high-strength zirconia wins, when IPS e.max offers superior anterior lifelike aesthetics, and why premium layering is worth the investment.",
                date: "May 18, 2026",
                author: "Milos Markovic",
                readTime: "7 min read",
                tag: "Material Science"
              },
              {
                title: "The Digital All-on-X Workflow: Scaling Your Implant Restorations",
                desc: "From CBCT scanner mapping and scan bodies verification to final precision-milled titanium-bar gingival prosthesis seating. Avoid manual verification errors.",
                date: "May 09, 2026",
                author: "Enrico Romano",
                readTime: "10 min read",
                tag: "Implantology"
              }
            ].map((article, index) => (
              <div key={index} className="article-card">
                <div className="article-header">
                  <span className="article-tag">{article.tag}</span>
                  <span className="article-meta">{article.readTime}</span>
                </div>
                <h3>{article.title}</h3>
                <p className="article-desc">{article.desc}</p>
                <div className="article-footer">
                  <span>By <strong>{article.author}</strong> on {article.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
