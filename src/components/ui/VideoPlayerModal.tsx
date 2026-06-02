"use client";

import React, { useEffect } from "react";
import { useApp } from "@/context/AppContext";

export default function VideoPlayerModal() {
  const { activeVideo, setActiveVideo } = useApp();

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideo(null);
      }
    };
    if (activeVideo) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo, setActiveVideo]);

  if (!activeVideo) return null;

  const handleClose = (e?: React.MouseEvent) => {
    if (e && e.target !== e.currentTarget && !(e.target as HTMLElement).classList.contains("modal-close")) {
      return;
    }
    setActiveVideo(null);
  };

  const videoUrl = `https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`;

  return (
    <div className="modal-overlay open" onClick={handleClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => handleClose()}>✕</button>
        <div className="modal-video">
          <iframe
            src={videoUrl}
            allowFullScreen
            allow="autoplay; encrypted-media"
            title={activeVideo.title}
            style={{ width: "100%", height: "100%", border: "none" }}
          />
        </div>
        <div className="modal-info">
          {activeVideo.episode && (
            <span className="ep-num-badge" style={{ marginBottom: "12px", display: "inline-block" }}>
              {activeVideo.episode}
            </span>
          )}
          <h3>{activeVideo.title}</h3>
          <p className="mg" style={{ fontSize: ".88rem", color: "var(--muted-dark)", marginTop: "6px" }}>
            {activeVideo.guest}
          </p>
        </div>
      </div>
    </div>
  );
}
