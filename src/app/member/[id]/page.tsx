"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { TEAM } from "@/lib/data";

export default function MemberDetailPage() {
  const params = useParams();
  const memberId = Array.isArray(params.id) ? params.id[0] : params.id;

  const member = memberId ? TEAM[memberId] : null;

  if (!member) {
    return (
      <div className="member-not-found">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <Link href="/about">About Us</Link>
            <span className="sep">›</span>
            <span className="current">Not Found</span>
          </div>
          <h1>Leader Profile Not Found</h1>
          <p>The requested team leadership profile could not be retrieved from the catalog.</p>
          <Link href="/about" className="btn-blue inline-block mt-4">
            ← Return to Team
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="member-detail-page">
      {/* Member Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <Link href="/about">About Us</Link>
            <span className="sep">›</span>
            <span className="current">{member.name}</span>
          </div>
          <span className="member-hero-role-tag">{member.role}</span>
          <h1>
            <span className="member-hero-emoji">{member.emoji}</span> {member.name}
          </h1>
          <p className="member-hero-title">{member.title}</p>
        </div>
      </div>

      {/* Main content grid */}
      <div className="member-layout-section">
        <div className="wrap member-layout-grid">
          {/* Left Column: Biography & Skills */}
          <div className="member-left-col">
            <div className="member-bio-card">
              <h2>Executive Biography</h2>
              {member.bio.map((paragraph, pIdx) => (
                <p key={pIdx} className="member-bio-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="member-skills-card">
              <h2>Core Technical Expertise</h2>
              <div className="member-skills-check-grid">
                {member.skills.map((skill, index) => (
                  <div key={index} className="skill-check-item">
                    <span className="check-icon">✓</span>
                    <strong>{skill}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Executive Credentials & Colleagues */}
          <div className="member-right-col">
            <div className="member-meta-sticky">
              <div className="credentials-card">
                <h2>Clinical Placement</h2>
                <div className="credentials-meta-list">
                  <div className="meta-row">
                    <span className="meta-label">Location</span>
                    <span className="meta-value">New York Laboratory</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Availability</span>
                    <span className="meta-value">7 Days (Direct Consultation)</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Department</span>
                    <span className="meta-value">{member.role}</span>
                  </div>
                </div>
              </div>

              {/* Lab Colleagues */}
              <div className="colleagues-card">
                <h2>Lab Leadership Colleagues</h2>
                <div className="colleagues-list">
                  {member.colleagues.map((colId) => {
                    const colleague = TEAM[colId];
                    if (!colleague) return null;
                    return (
                      <Link key={colId} href={`/member/${colId}`} className="colleague-item-link">
                        <div className="colleague-item">
                          <span className="colleague-emoji">{colleague.emoji}</span>
                          <div className="colleague-meta">
                            <strong>{colleague.name}</strong>
                            <span>{colleague.role}</span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
