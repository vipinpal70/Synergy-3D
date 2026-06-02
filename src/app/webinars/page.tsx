"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function WebinarsPage() {
  const [registeredWebinars, setRegisteredWebinars] = useState<Record<number, boolean>>({});

  const register = (id: number) => {
    setRegisteredWebinars((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  return (
    <div className="webinars-page-container">
      {/* Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <Link href="/education">Education</Link>
            <span className="sep">›</span>
            <span className="current">Webinars</span>
          </div>
          <h1>Interactive <em>Webinars</em> &amp; Training</h1>
          <p>
            Sign up for upcoming livestream CAD/CAM demonstrations and material science training sessions hosted by our leadership technicians.
          </p>
        </div>
      </div>

      {/* Webinars list */}
      <section className="webinars-list-section">
        <div className="wrap">
          <div className="webinars-grid">
            {[
              {
                id: 1,
                title: "Scanner Setup & Intraoral Precision Masterclass",
                desc: "Learn to adjust intraoral scanner parameters, capture deep interproximal margin edges, and check STL outputs before clicking send.",
                date: "June 15, 2026 at 7:00 PM EST",
                host: "Ashley Lezon & Milos Markovic",
                duration: "60 mins"
              },
              {
                id: 2,
                title: "Designing the Perfect Digital All-on-X Hybrid",
                desc: "An advanced session detailing titanium-bar structural engineering, scan verification jigs, and pink gingival aesthetics simulation.",
                date: "June 22, 2026 at 8:00 PM EST",
                host: "Enrico Romano & Milos Markovic",
                duration: "90 mins"
              }
            ].map((webinar) => (
              <div key={webinar.id} className="webinar-card">
                <div className="webinar-header">
                  <span className="webinar-badge">LIVESTREAM</span>
                  <span className="webinar-duration">{webinar.duration}</span>
                </div>
                <h3>{webinar.title}</h3>
                <p className="webinar-desc">{webinar.desc}</p>
                <div className="webinar-details">
                  <p><strong>Scheduled:</strong> {webinar.date}</p>
                  <p><strong>Hosted by:</strong> {webinar.host}</p>
                </div>
                <div className="webinar-footer">
                  {registeredWebinars[webinar.id] ? (
                    <span className="btn-success-indicator">✓ Registered Successfully! Link Emailed.</span>
                  ) : (
                    <button className="btn-blue text-sm w-full" onClick={() => register(webinar.id)}>
                      Reserve My Free Seat →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
