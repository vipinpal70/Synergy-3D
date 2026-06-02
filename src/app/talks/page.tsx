"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { EPISODES } from "@/lib/data";

export default function SynergyTalksPage() {
  const { isUnlocked, setOptInOpen, setActiveVideo } = useApp();
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredEpisodes = EPISODES.filter((ep) => {
    if (activeTab === "all") return true;
    return ep.cat === activeTab;
  });

  const handlePlayEpisode = (episode: typeof EPISODES[0]) => {
    if (episode.locked && !isUnlocked) {
      setOptInOpen(true);
    } else {
      setActiveVideo({
        videoId: episode.videoId,
        episode: episode.ep,
        title: episode.title,
        guest: episode.guest,
      });
    }
  };

  return (
    <div className="talks-page-container">
      {/* Hero Section */}
      <section className="st-hero">
        <div className="wrap st-hero-inner">
          <div className="st-hero-top">
            <div>
              <div className="st-badge">
                <span className="dot"></span>New Episodes Weekly
              </div>
              <h1>Synergy<em>Talks</em></h1>
              <p className="st-hero-sub">
                Short and long-form conversations with dentists, lab technicians, and industry leaders — exploring the future of digital dentistry.
              </p>
              <div className="st-hero-actions">
                <a href="#episodes-section" className="btn-cyan">
                  Browse All Episodes
                </a>
                {!isUnlocked && (
                  <button className="btn-outline-w" onClick={() => setOptInOpen(true)}>
                    Unlock Premium Episodes
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter Tabs */}
      <section id="episodes-section" className="st-episodes-section">
        <div className="wrap">
          <div className="filter-bar">
            <div className="filter-row">
              <button
                className={`filter-btn ${activeTab === "all" ? "active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                All Episodes
              </button>
              <button
                className={`filter-btn ${activeTab === "clinical" ? "active" : ""}`}
                onClick={() => setActiveTab("clinical")}
              >
                Clinical
              </button>
              <button
                className={`filter-btn ${activeTab === "technology" ? "active" : ""}`}
                onClick={() => setActiveTab("technology")}
              >
                Technology
              </button>
              <button
                className={`filter-btn ${activeTab === "materials" ? "active" : ""}`}
                onClick={() => setActiveTab("materials")}
              >
                Materials
              </button>
              <button
                className={`filter-btn ${activeTab === "business" ? "active" : ""}`}
                onClick={() => setActiveTab("business")}
              >
                Business
              </button>
              <span className="filter-count">
                {filteredEpisodes.length} {filteredEpisodes.length === 1 ? "episode" : "episodes"}
              </span>
            </div>
          </div>

          {/* Episodes Grid */}
          <div className="st-episodes-grid">
            {filteredEpisodes.map((episode) => {
              const showLocked = episode.locked && !isUnlocked;
              return (
                <div
                  key={episode.id}
                  className={`st-episode-card ${showLocked ? "is-locked" : ""}`}
                  onClick={() => handlePlayEpisode(episode)}
                >
                  <div className="ep-thumbnail-container">
                    <div className="ep-meta-overlay">
                      <span className="ep-badge-number">{episode.ep}</span>
                      <span className="ep-duration-badge">{episode.duration}</span>
                    </div>

                    {showLocked ? (
                      <div className="ep-lock-state">
                        <div className="lock-icon-wrap">
                          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        </div>
                        <span>Locked Episode</span>
                      </div>
                    ) : (
                      <div className="ep-play-state">
                        <div className="play-icon-wrap">
                          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                        </div>
                        <span>Play Episode</span>
                      </div>
                    )}
                  </div>

                  <div className="ep-content-body">
                    <div className="ep-tag-row">
                      <span className="ep-cat-tag">{episode.catLabel}</span>
                    </div>
                    <h3>{episode.title}</h3>
                    <p className="ep-guest-name">Guest: <strong>{episode.guest}</strong></p>
                    <p className="ep-desc-text">{episode.desc}</p>
                    <div className="ep-action-row">
                      {showLocked ? (
                        <span className="ep-action-link text-cyan">Unlock to watch →</span>
                      ) : (
                        <span className="ep-action-link">Watch Episode →</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Locked Callout Banner */}
      {!isUnlocked && (
        <section className="st-unlock-banner-section">
          <div className="wrap">
            <div className="st-banner-card">
              <div className="banner-text">
                <h2>Unlock the SynergyTalks Masterclass Library</h2>
                <p>
                  Gain instant access to all premium episode releases, clinical prep sheets, material science webinars, and technical scan checklists.
                </p>
              </div>
              <div className="banner-action">
                <button className="btn-cyan" onClick={() => setOptInOpen(true)}>
                  Unlock Library Instantly
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
