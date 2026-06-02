"use client";

import React from "react";
import Link from "next/link";
import { TEAM } from "@/lib/data";

export default function AboutPage() {
  const teamMembers = Object.keys(TEAM).map((key) => ({
    id: key,
    ...TEAM[key],
  }));

  return (
    <div className="about-page-container">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <span className="current">About Us</span>
          </div>
          <h1>Meet the <em>Leadership</em></h1>
          <p>
            The clinical laboratory specialists, technical engineers, and customer advocates behind our sub-30µm restoration standard.
          </p>
        </div>
      </div>

      {/* Lab Story Section */}
      <section className="about-story-section">
        <div className="wrap story-grid">
          <div className="story-content">
            <div className="tag tag-dark">Our History</div>
            <h2>How We Started: <em>A Digital Lab Vision.</em></h2>
            <p>
              In November 2014, Enrico Romano established Synergy 3D in New York with a single clear directive: to build a premier dental lab fully integrated into digital intraoral scan workflows.
            </p>
            <p>
              At a time when physical plaster models and manual impression trays were standard industry practices, Enrico recognized that intraoral scanning and CAD/CAM milling represented the future of precision restorations.
            </p>
            <p>
              Today, Synergy 3D serves over 500 clinical practices nationwide, fabricating monolithic zirconia crowns, All-on-X hybrids, and digital prosthetics at a clinical remake rate of less than 1%.
            </p>
          </div>
          <div className="story-stats-card">
            <div className="story-stat-row">
              <span className="n">2014</span>
              <span className="l">Founded in New York</span>
            </div>
            <div className="story-stat-row">
              <span className="n">&lt;1%</span>
              <span className="l">Clinician Remake Rate</span>
            </div>
            <div className="story-stat-row">
              <span className="n">Sub-30µm</span>
              <span className="l">Average Fit Margins</span>
            </div>
            <div className="story-stat-row">
              <span className="n">7 Days</span>
              <span className="l">Direct Technical Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Leadership Grid */}
      <section className="about-team-section">
        <div className="wrap">
          <div className="section-header">
            <div className="tag tag-dark">Executive Team</div>
            <h2 className="section-title">Clinical &amp; operational <em>excellence.</em></h2>
            <p className="section-subtitle">Our executive leaders and technicians are directly accessible for case consulting and complex setup planning.</p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-member-card" id={member.id}>
                <div className="member-card-header">
                  <span className="member-emoji">{member.emoji}</span>
                  <div className="member-title-meta">
                    <h3>{member.name}</h3>
                    <span className="member-role">{member.role}</span>
                  </div>
                </div>
                
                <p className="member-bio-snip">
                  {member.bio[0].slice(0, 160)}...
                </p>

                <div className="member-skills-row">
                  {member.skills.slice(0, 3).map((skill, sIdx) => (
                    <span key={sIdx} className="member-skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="member-card-footer">
                  <Link href={`/member/${member.id}`} className="btn-blue text-sm w-full text-center">
                    View Professional Bio →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
