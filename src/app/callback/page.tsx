"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function CallbackPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    scanner: "itero",
    type: "private",
    message: "",
  });
  const [selectedDay, setSelectedDay] = useState<string>("Monday");
  const [selectedTime, setSelectedTime] = useState<string>("10:00 AM");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const times = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setSubmitted(true);
    }
  };

  return (
    <div className="callback-page-container">
      {/* Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <span className="current">Request Callback</span>
          </div>
          <h1>Schedule a <em>Technical</em> Call</h1>
          <p>
            Connect directly with our senior CAD/CAM and clinical technicians in New York. Discuss complex implant, hybrid, or full-arch cases.
          </p>
        </div>
      </div>

      {/* Main layout */}
      <section className="callback-section">
        <div className="wrap">
          {submitted ? (
            <div className="callback-success-card">
              <span className="success-badge-icon">✓</span>
              <h2>Callback Booked Successfully!</h2>
              <p className="success-lead">
                A senior lab engineer is confirmed to call you at <strong>{formData.phone}</strong> on:
              </p>
              <div className="success-time-highlight">
                📅 {selectedDay} at ⏰ {selectedTime} EST
              </div>
              <p className="success-details">
                A calendar invitation with video call links has been dispatched to <strong>{formData.email}</strong>. We look forward to speaking with you!
              </p>
              <div className="success-card-footer">
                <Link href="/" className="btn-blue text-sm">
                  Return to Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="callback-form-grid">
              {/* Form inputs */}
              <div className="callback-inputs-card">
                <h2>Practice Information</h2>
                
                <div className="form-group">
                  <label htmlFor="name">Contact Name *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Dr. Alexander Chen"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="clinic@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone *</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(212) 555-0199"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="scanner">Intraoral Scanner</label>
                    <select
                      id="scanner"
                      value={formData.scanner}
                      onChange={(e) => setFormData({ ...formData, scanner: e.target.value })}
                    >
                      <option value="itero">iTero</option>
                      <option value="3shape">3Shape TRIOS</option>
                      <option value="medit">Medit</option>
                      <option value="carestream">Carestream</option>
                      <option value="other">Other / Not Listed</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="type">Practice Format</label>
                    <select
                      id="type"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="private">Private Practice</option>
                      <option value="group">Group Practice</option>
                      <option value="dso">DSO / Enterprise</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Clinical Notes / Case Description</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your patient restoration details (e.g. e.max crowns prep, All-on-X surgical guide planning, or shipping questions)."
                  ></textarea>
                </div>
              </div>

              {/* Time Selector card */}
              <div className="callback-selector-card">
                <h2>Select Appointment</h2>
                
                <div className="selector-section">
                  <label className="selector-title">1. Select Preferred Day</label>
                  <div className="day-grid">
                    {days.map((day) => (
                      <button
                        key={day}
                        type="button"
                        className={`day-btn-item ${selectedDay === day ? "active" : ""}`}
                        onClick={() => setSelectedDay(day)}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="selector-section">
                  <label className="selector-title">2. Select Preferred Time Slot</label>
                  <div className="time-grid">
                    {times.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={`time-btn-item ${selectedTime === time ? "active" : ""}`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="selector-footer">
                  <button type="submit" className="btn-blue w-full">
                    Confirm &amp; Schedule Callback →
                  </button>
                  <p className="footer-notice">
                    * Calls are hosted by senior clinical technicians in New York.
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
