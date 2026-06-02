"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function Header() {
  const pathname = usePathname();
  const { setShippingOpen } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return "active-nav";
    if (path !== "/" && pathname?.startsWith(path)) return "active-nav";
    return "";
  };

  return (
    <>
      {/* ══ TOP STRIP ══ */}
      <div className={`top-strip ${scrolled ? "hidden" : ""}`} id="top-strip">
        <div className="ts-left">
          <div className="ts-info">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            5-Day Turnaround
            <span className="ts-info-sep">·</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Made in USA
            <span className="ts-info-sep">·</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            New York, NY
          </div>
        </div>
        <div className="ts-right">
          <a href="#" className="ts-link">
            <span className="ts-icon">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </span>
            Download Rx Form
          </a>
          <div className="ts-divider"></div>
          <button className="ts-link" style={{ background: "none", border: "none" }} onClick={() => setShippingOpen(true)}>
            <span className="ts-icon">
              <svg width="14" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="1" />
                <path d="M16 8h4l3 5v3h-7V8z" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </span>
            Shipping Label
          </button>
          <div className="ts-divider"></div>
          <Link href="/integrations" className="ts-link">
            Track Case
          </Link>
        </div>
      </div>

      {/* ══ NAV ══ */}
      <nav id="nav" className={scrolled ? "scrolled" : ""} style={{ top: scrolled ? "0px" : "36px" }}>
        <Link href="/" className="logo">
          <img src="/assets/synergy-logo.svg" alt="SYNERGY 3D" style={{ height: "32px", width: "auto", display: "block" }} />
        </Link>
        
        <ul className="nav-links">
          <li className="has-dropdown">
            <Link href="/products" className={isActive("/products") || isActive("/product")}>
              Lab Services <span className="chevron">▾</span>
            </Link>
            <div className="dropdown">
              <span className="dropdown-header">Explore all products</span>
              <Link href="/products">All Products</Link>
              <Link href="/product/zirconia">Zirconia Crowns</Link>
              <Link href="/product/allonx">All-on-X Hybrids</Link>
              <Link href="/product/emax">e.max Restorations</Link>
              <Link href="/product/pfm">PFM Crowns</Link>
              <Link href="/product/surgical">Surgical Guides</Link>
              <Link href="/product/nightguard">Night Guards</Link>
              <Link href="/product/models">Printed Models &amp; Dies</Link>
            </div>
          </li>
          <li className="has-dropdown">
            <a id="nav-learnings" className={isActive("/talks") || isActive("/education") || isActive("/articles") || isActive("/webinars") || isActive("/stories") ? "active-nav" : ""}>
              Learnings <span className="chevron">▾</span>
            </a>
            <div className="dropdown dropdown-rich">
              <Link href="/talks" className="dropdown-rich-item">
                <span className="dri-title">SynergyTalks</span>
                <span className="dri-sub">Short &amp; long-form videos</span>
              </Link>
              <Link href="/education" className="dropdown-rich-item">
                <span className="dri-title">Education</span>
                <span className="dri-sub">Hands-on learning resources</span>
              </Link>
              <Link href="/articles" className="dropdown-rich-item">
                <span className="dri-title">Articles</span>
                <span className="dri-sub">Insights from the bench</span>
              </Link>
              <Link href="/webinars" className="dropdown-rich-item">
                <span className="dri-title">Webinars</span>
                <span className="dri-sub">Live &amp; on-demand sessions</span>
              </Link>
              <Link href="/stories" className="dropdown-rich-item">
                <span className="dri-title">Customer Stories</span>
                <span className="dri-sub">How clinicians use Synergy3D</span>
              </Link>
            </div>
          </li>
          <li>
            <Link href="/about" className={isActive("/about") || isActive("/member")}>
              About Us
            </Link>
          </li>
          <li>
            <a href="https://synergy.greatlab.io" target="_blank" rel="noopener noreferrer">
              Customer Portal
            </a>
          </li>
          <li className="has-dropdown">
            <a>
              Quick Links <span className="chevron">▾</span>
            </a>
            <div className="dropdown dropdown-quicklinks">
              <div className="ql-section-label">TOOLS</div>
              <a href="#" className="ql-item">
                <span className="ql-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </span>
                Download Rx Form
              </a>
              <button className="ql-item" style={{ background: "none", border: "none", width: "100%" }} onClick={() => setShippingOpen(true)}>
                <span className="ql-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="1" y="3" width="15" height="13" rx="1" />
                    <path d="M16 8h4l3 5v3h-7V8z" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </span>
                Shipping Label
              </button>
              <div className="ql-divider"></div>
              <Link href="/integrations" className="ql-item ql-track">
                Track Case
              </Link>
            </div>
          </li>
        </ul>
        <div className="nav-right">
          <Link href="/callback" className="nav-callback">
            Request a Call Back
          </Link>
          <a href="https://synergy.greatlab.io/login" target="_blank" rel="noopener noreferrer" className="nav-login">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style={{ width: "15px", height: "15px" }}>
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            Login / Sign Up
          </a>
        </div>
      </nav>
    </>
  );
}
