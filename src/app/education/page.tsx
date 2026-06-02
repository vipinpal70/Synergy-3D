"use client";

import React from "react";
import Link from "next/link";

export default function EducationPage() {
  return (
    <div className="education-page-container">
      {/* Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <span className="current">Education</span>
          </div>
          <h1>Clinical <em>Education</em> &amp; Guides</h1>
          <p>
            Review masterclass prep parameters, CAD/CAM design protocols, and intraoral scan margin guidelines prepared by our laboratory technicians.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <section className="education-content-section">
        <div className="wrap education-grid">
          <div className="edu-left-col">
            <div className="edu-section-card">
              <h2>Scanner Margin &amp; Prep Guidelines</h2>
              <p className="edu-lead">
                Ensure perfect sub-30µm fit by reviewing recommended preparation parameters for monolithic zirconia, e.max, and digital dentures.
              </p>

              <div className="guidelines-card-list">
                <div className="guide-card-item">
                  <span className="guide-icon">🦷</span>
                  <div className="guide-meta">
                    <h3>Zirconia Crown Prep Parameters</h3>
                    <p>Minimum 1.0mm axial reduction, 1.0mm - 1.5mm occlusal reduction, and clear shoulder/chamfer margin definition. Avoid feather edges.</p>
                  </div>
                </div>

                <div className="guide-card-item">
                  <span className="guide-icon">✨</span>
                  <div className="guide-meta">
                    <h3>e.max Veneer &amp; Crown Parameters</h3>
                    <p>Minimum 0.6mm veneer thickness, 1.5mm incisal reduction, and rounded internal line angles. Flat shoulder margins are highly recommended.</p>
                  </div>
                </div>

                <div className="guide-card-item">
                  <span className="guide-icon">⚙️</span>
                  <div className="guide-meta">
                    <h3>All-on-X Hybrid Protocols</h3>
                    <p>CBCT scanner alignment, scan bodies verification, digital bite verification checklist, and direct portal STL file verification.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="edu-right-col">
            <div className="edu-sticky-card">
              <h3>Educational Resource Center</h3>
              <p>Explore specialized subsets of our clinical education platform:</p>
              <div className="edu-links-stack">
                <Link href="/articles" className="edu-btn-link">
                  <span>📄 Clinical Articles &amp; Insights</span>
                  <span className="arrow">→</span>
                </Link>
                <Link href="/webinars" className="edu-btn-link">
                  <span>🎥 Interactive Training Webinars</span>
                  <span className="arrow">→</span>
                </Link>
                <Link href="/talks" className="edu-btn-link">
                  <span>🎙️ SynergyTalks Video Library</span>
                  <span className="arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
