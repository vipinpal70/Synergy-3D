"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WRITTEN_STORIES } from "@/lib/data";

export default function StoriesPage() {
  const [filter, setFilter] = useState<"all" | "private" | "group" | "dso">("all");

  const filtered = WRITTEN_STORIES.filter(
    (story) => filter === "all" || story.cat === filter
  );

  return (
    <div className="stories-page-container">
      {/* Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <span className="current">Customer Stories</span>
          </div>
          <h1>Clinical <em>Success</em> Stories</h1>
          <p>
            Review exact performance, turnaround, and adjustment metrics achieved by private clinics, group networks, and DSOs using Synergy 3D.
          </p>
        </div>
      </div>

      {/* Grid filter and list */}
      <section className="stories-list-section">
        <div className="wrap">
          <div className="filter-bar-stories">
            <button
              className={`filter-btn-s ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All Partners
            </button>
            <button
              className={`filter-btn-s ${filter === "private" ? "active" : ""}`}
              onClick={() => setFilter("private")}
            >
              Private Practice
            </button>
            <button
              className={`filter-btn-s ${filter === "group" ? "active" : ""}`}
              onClick={() => setFilter("group")}
            >
              Group Practice
            </button>
            <button
              className={`filter-btn-s ${filter === "dso" ? "active" : ""}`}
              onClick={() => setFilter("dso")}
            >
              DSO &amp; Enterprise
            </button>
          </div>

          <div className="stories-grid">
            {filtered.map((story, index) => (
              <div key={index} className="story-card">
                <div className="story-header">
                  <span className="story-icon">{story.ico}</span>
                  <span className="story-result-badge">{story.result}</span>
                </div>
                <p className="story-quote">{story.quote}</p>
                <div className="story-author">
                  <span className="story-author-emoji">{story.authorEmoji}</span>
                  <div className="story-author-info">
                    <strong>{story.authorName}</strong>
                    <span>{story.authorOrg}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
