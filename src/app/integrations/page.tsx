"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function IntegrationsPage() {
  const { setShippingOpen } = useApp();
  const [caseId, setCaseId] = useState("");
  const [trackingResult, setTrackingResult] = useState<null | {
    id: string;
    patient: string;
    product: string;
    stage: number;
    statusText: string;
    estDelivery: string;
  }>(null);

  const [checklist, setChecklist] = useState({
    export: true,
    partner: false,
    rx: false,
    bodies: false,
  });

  const toggleChecklist = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (caseId.trim()) {
      // Mock tracking database response
      const idUpper = caseId.toUpperCase().trim();
      if (idUpper.startsWith("SYN-99")) {
        setTrackingResult({
          id: idUpper,
          patient: "John Smith",
          product: "IPS e.max Crowns (Anterior)",
          stage: 4,
          statusText: "Sintering & Glazing Characterization",
          estDelivery: "June 05, 2026",
        });
      } else {
        setTrackingResult({
          id: idUpper,
          patient: "Alice Parker",
          product: "Zirconia Crowns (Posterior)",
          stage: 2,
          statusText: "CAD Frame Mapped & Approved",
          estDelivery: "June 08, 2026",
        });
      }
    }
  };

  return (
    <div className="integrations-page-container">
      {/* Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <span className="current">Integrations</span>
          </div>
          <h1>Scanner <em>Integrations</em> &amp; Tracking</h1>
          <p>
            Connect your intraoral scanners directly to Synergy 3D. Track the exact real-time fabrication status of your active clinical cases.
          </p>
        </div>
      </div>

      {/* Main split layout */}
      <section className="integrations-section">
        <div className="wrap integrations-grid">
          {/* Left Column: Integrations checklist */}
          <div className="integrations-left-col">
            <div className="integration-card">
              <h2>Onboarding Integration Checklist</h2>
              <p className="card-lead">
                Check off each item to ensure your scanner profile and portal account are perfectly optimized for automatic transmission.
              </p>

              <div className="checklist-stack">
                <div
                  className={`checklist-item-row ${checklist.export ? "completed" : ""}`}
                  onClick={() => toggleChecklist("export")}
                >
                  <span className="check-box">{checklist.export ? "✓" : ""}</span>
                  <div className="checklist-text">
                    <h3>1. Export scan STL or DCM files</h3>
                    <p>Configure scanner outputs to generic high-resolution STL or dental-grade DCM parameters.</p>
                  </div>
                </div>

                <div
                  className={`checklist-item-row ${checklist.partner ? "completed" : ""}`}
                  onClick={() => toggleChecklist("partner")}
                >
                  <span className="check-box">{checklist.partner ? "✓" : ""}</span>
                  <div className="checklist-text">
                    <h3>2. Set Synergy 3D as Lab Partner</h3>
                    <p>Find 'Synergy 3D Lab' on your iTero, 3Shape, Medit, or Carestream dashboard to set as active partner.</p>
                  </div>
                </div>

                <div
                  className={`checklist-item-row ${checklist.rx ? "completed" : ""}`}
                  onClick={() => toggleChecklist("rx")}
                >
                  <span className="check-box">{checklist.rx ? "✓" : ""}</span>
                  <div className="checklist-text">
                    <h3>3. Complete Digital Rx Form</h3>
                    <p>Log in to our portal and fill out the patient tooth number, shade code, and prep instructions.</p>
                  </div>
                </div>

                <div
                  className={`checklist-item-row ${checklist.bodies ? "completed" : ""}`}
                  onClick={() => toggleChecklist("bodies")}
                >
                  <span className="check-box">{checklist.bodies ? "✓" : ""}</span>
                  <div className="checklist-text">
                    <h3>4. Verify Scan Body STL Files</h3>
                    <p>For custom hybrid or implant cases, confirm scan body markers are completely clean and visible.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Case Tracker */}
          <div className="integrations-right-col">
            <div className="tracker-sticky">
              <div className="tracker-card">
                <h2>Real-time Case Tracking</h2>
                <p>Enter your patient scan's custom Case ID (e.g., <strong>SYN-9988</strong> or <strong>SYN-4428</strong>) to view active fabrication stages.</p>

                <form onSubmit={handleTrack} className="tracker-form">
                  <input
                    type="text"
                    required
                    value={caseId}
                    onChange={(e) => setCaseId(e.target.value)}
                    placeholder="Case ID (e.g. SYN-9988)"
                    className="tracker-input"
                  />
                  <button type="submit" className="btn-blue w-full">
                    Track Case Status →
                  </button>
                </form>

                {trackingResult && (
                  <div className="tracker-result-panel">
                    <div className="tracker-result-header">
                      <span>Case ID: <strong>{trackingResult.id}</strong></span>
                      <span className="est-del">Est. Delivery: {trackingResult.estDelivery}</span>
                    </div>

                    <div className="tracker-case-info">
                      <p>Patient: <strong>{trackingResult.patient}</strong></p>
                      <p>Restoration: <strong>{trackingResult.product}</strong></p>
                    </div>

                    <div className="tracker-stages">
                      {[
                        { num: 1, label: "Scan File Received" },
                        { num: 2, label: "CAD Design Mapped" },
                        { num: 3, label: "5-axis Milling" },
                        { num: 4, label: "Sintering & Glazing" },
                        { num: 5, label: "Shipped" },
                      ].map((stage) => {
                        const isDone = trackingResult.stage >= stage.num;
                        const isCurrent = trackingResult.stage === stage.num;
                        return (
                          <div
                            key={stage.num}
                            className={`stage-row-item ${isDone ? "done" : ""} ${isCurrent ? "current" : ""}`}
                          >
                            <span className="stage-num-badge">
                              {isDone && !isCurrent ? "✓" : stage.num}
                            </span>
                            <span className="stage-label-text">{stage.label}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="tracker-status-bar">
                      <span>Current Status: <strong>{trackingResult.statusText}</strong></span>
                    </div>
                  </div>
                )}
              </div>

              <div className="onboard-help-card">
                <h3>Scanner Setup Support</h3>
                <p>Need live screen-share guidance configuring your scanner dashboard?</p>
                <div className="onboard-buttons">
                  <button className="btn-blue text-sm w-full" onClick={() => setShippingOpen(true)}>
                    Send Digital Scan
                  </button>
                  <Link href="/callback" className="btn-outline-dark text-sm w-full text-center">
                    Talk to a Scanner Tech
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
