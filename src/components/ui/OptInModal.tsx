"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";

export default function OptInModal() {
  const { isOptInOpen, setOptInOpen, setUnlocked } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [practice, setPractice] = useState("");
  const [status, setStatus] = useState<"form" | "success">("form");

  if (!isOptInOpen) return null;

  const handleClose = (e?: React.MouseEvent) => {
    if (e && e.target !== e.currentTarget && !(e.target as HTMLElement).classList.contains("optin-close")) {
      return;
    }
    setOptInOpen(false);
    setStatus("form");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please enter your name and email.");
      return;
    }
    setStatus("success");
  };

  const handleUnlock = () => {
    setUnlocked(true);
    setOptInOpen(false);
    // Reset forms
    setName("");
    setEmail("");
    setPractice("");
    setStatus("form");
  };

  return (
    <div className="optin-overlay open" onClick={handleClose}>
      <div className="optin-box" onClick={(e) => e.stopPropagation()}>
        <div className="optin-header">
          <button className="optin-close" onClick={() => handleClose()}>✕</button>
          <div className="optin-lock-ico">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h3>Unlock this episode</h3>
          <p>This episode is exclusive to Synergy 3D members. Enter your details to get instant free access.</p>
        </div>
        <div className="optin-body">
          <div className="optin-perks">
            <div className="optin-perk">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Instant access to all locked episodes
            </div>
            <div className="optin-perk">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Weekly new episodes delivered to your inbox
            </div>
            <div className="optin-perk">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Exclusive show notes &amp; clinical resources
            </div>
            <div className="optin-perk">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              100% free — no credit card required
            </div>
          </div>

          {status === "form" ? (
            <form onSubmit={handleSubmit} className="optin-form">
              <input
                className="optin-input"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                className="optin-input"
                type="email"
                placeholder="Work email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                className="optin-input"
                type="text"
                placeholder="Practice name"
                value={practice}
                onChange={(e) => setPractice(e.target.value)}
              />
              <button className="optin-submit" type="submit">
                Unlock Free Access →
              </button>
              <p className="optin-note">No spam. Unsubscribe anytime. Your info is never shared.</p>
            </form>
          ) : (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🎉</div>
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: "var(--navy-text)", marginBottom: "8px" }}>
                You're in!
              </h4>
              <p style={{ fontSize: ".88rem", color: "var(--gray-500)", marginBottom: "20px" }}>
                All episodes are now unlocked. Enjoy!
              </p>
              <button className="optin-submit" style={{ width: "100%" }} onClick={handleUnlock}>
                Watch Now →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
