"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";

export default function ShippingLabelModal() {
  const { isShippingOpen, setShippingOpen } = useApp();
  const [carrier, setCarrier] = useState<"UPS" | "FedEx">("UPS");
  const [practice, setPractice] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateZip, setStateZip] = useState("");
  const [weight, setWeight] = useState("");
  const [cases, setCases] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  if (!isShippingOpen) return null;

  const handleClose = (e?: React.MouseEvent) => {
    if (e && e.target !== e.currentTarget && !(e.target as HTMLElement).classList.contains("sl-close")) {
      return;
    }
    setShippingOpen(false);
    setStatus("idle");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!practice || !email || !address) {
      alert("Please fill in Practice Name, Email, and Pickup Address.");
      return;
    }

    setStatus("success");

    setTimeout(() => {
      setShippingOpen(false);
      // Reset fields
      setPractice("");
      setContact("");
      setEmail("");
      setPhone("");
      setAddress("");
      setCity("");
      setStateZip("");
      setWeight("");
      setCases("");
      setStatus("idle");
    }, 2500);
  };

  return (
    <div className="sl-overlay open" onClick={handleClose}>
      <div className="sl-box" onClick={(e) => e.stopPropagation()}>
        <div className="sl-header">
          <h3>Generate a shipping label</h3>
          <p>Pick a carrier and tell us where to send the case. We'll email you a prepaid label.</p>
          <button className="sl-close" onClick={() => handleClose()}>✕</button>
        </div>

        {/* Carrier toggle */}
        <div className="sl-carrier">
          <button
            className={`sl-carrier-btn ${carrier === "UPS" ? "active" : ""}`}
            onClick={() => setCarrier("UPS")}
          >
            UPS
          </button>
          <button
            className={`sl-carrier-btn ${carrier === "FedEx" ? "active" : ""}`}
            onClick={() => setCarrier("FedEx")}
          >
            FedEx
          </button>
        </div>

        {/* Form fields */}
        <form onSubmit={handleSubmit}>
          <div className="sl-form">
            <div className="sl-row">
              <div className="sl-field">
                <label>Practice Name</label>
                <input
                  className="sl-input"
                  type="text"
                  value={practice}
                  onChange={(e) => setPractice(e.target.value)}
                  required
                />
              </div>
              <div className="sl-field">
                <label>Contact Name</label>
                <input
                  className="sl-input"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>
            </div>
            <div className="sl-row">
              <div className="sl-field">
                <label>Email</label>
                <input
                  className="sl-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="sl-field">
                <label>Phone</label>
                <input
                  className="sl-input"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="sl-field">
              <label>Pickup Address</label>
              <input
                className="sl-input"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <div className="sl-row">
              <div className="sl-field">
                <label>City</label>
                <input
                  className="sl-input"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className="sl-field">
                <label>State / ZIP</label>
                <input
                  className="sl-input"
                  type="text"
                  value={stateZip}
                  onChange={(e) => setStateZip(e.target.value)}
                />
              </div>
            </div>
            <div className="sl-row">
              <div className="sl-field">
                <label>Package Weight (lbs)</label>
                <input
                  className="sl-input"
                  type="number"
                  min="0"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <div className="sl-field">
                <label>Cases Enclosed</label>
                <input
                  className="sl-input"
                  type="number"
                  min="1"
                  value={cases}
                  onChange={(e) => setCases(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="sl-footer">
            <button
              className="sl-submit"
              type="submit"
              disabled={status === "success"}
              style={status === "success" ? { background: "#16a34a", cursor: "default" } : {}}
            >
              {status === "success" ? (
                "✓ Label request sent! Check your email."
              ) : (
                <>
                  Email me a {carrier} label
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </>
              )}
            </button>
            <p className="sl-disclaimer">
              Live carrier integration with UPS &amp; FedEx coming soon. Until then we'll email a hand-generated label within 10 minutes.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
