"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="f-brand">
          <Link href="/" className="logo" style={{ display: "block", marginBottom: "14px" }}>
            <img src="/assets/synergy-logo.svg" alt="SYNERGY 3D" style={{ height: "30px", width: "auto", display: "block" }} />
          </Link>
          <p>New York's leading digital dental laboratory. Precision restorations in five days.</p>
        </div>
        <div className="f-col">
          <h4>Products</h4>
          <ul>
            <li><Link href="/product/zirconia">Zirconia Crowns</Link></li>
            <li><Link href="/product/allonx">All-on-X Hybrids</Link></li>
            <li><Link href="/product/emax">e.max Restorations</Link></li>
            <li><Link href="/product/pfm">PFM Crowns</Link></li>
            <li><Link href="/product/surgical">Surgical Guides</Link></li>
            <li><Link href="/product/nightguard">Night Guards</Link></li>
            <li><Link href="/product/models">Printed Models &amp; Dies</Link></li>
          </ul>
        </div>
        <div className="f-col">
          <h4>Learnings</h4>
          <ul>
            <li><Link href="/talks">SynergyTalks</Link></li>
            <li><Link href="/education">Education</Link></li>
            <li><Link href="/articles">Articles</Link></li>
            <li><Link href="/webinars">Webinars</Link></li>
            <li><Link href="/stories">Customer Stories</Link></li>
          </ul>
        </div>
        <div className="f-col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/callback">Contact Us</Link></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Synergy 3D. All rights reserved.</p>
        <p>Made in New York 🗽</p>
      </div>
    </footer>
  );
}
