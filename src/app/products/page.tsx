"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { PRODUCTS, PROD_GRID_DATA } from "@/lib/data";

export default function ProductsPage() {
  const { setShippingOpen } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredGridData = PROD_GRID_DATA.filter((item) => {
    if (activeCategory === "all") return true;
    return item.cat === activeCategory;
  });

  return (
    <div className="products-page-container">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <span className="current">Lab Services</span>
          </div>
          <h1>Our <em>Restoration</em> Menu</h1>
          <p>
            Every product is milled in-house in our New York lab, using premium FDA-cleared materials — delivered in 5 business days or less.
          </p>
        </div>
      </div>

      {/* Filter and Grid */}
      <div className="products-grid-section">
        <div className="wrap">
          <div className="filter-bar">
            <div className="filter-row">
              <button
                className={`filter-btn ${activeCategory === "all" ? "active" : ""}`}
                onClick={() => setActiveCategory("all")}
              >
                All Restorations
              </button>
              <button
                className={`filter-btn ${activeCategory === "crowns" ? "active" : ""}`}
                onClick={() => setActiveCategory("crowns")}
              >
                Crowns &amp; Bridges
              </button>
              <button
                className={`filter-btn ${activeCategory === "implants" ? "active" : ""}`}
                onClick={() => setActiveCategory("implants")}
              >
                Implants
              </button>
              <button
                className={`filter-btn ${activeCategory === "appliances" ? "active" : ""}`}
                onClick={() => setActiveCategory("appliances")}
              >
                Appliances
              </button>
              <span className="filter-count">
                {filteredGridData.length} {filteredGridData.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>

          <div className="all-products-grid">
            {filteredGridData.map((item) => {
              const fullDetails = PRODUCTS[item.id];
              return (
                <div key={item.id} className="prod-card">
                  <div className="prod-card-header">
                    <span className="prod-category-tag">{item.catL}</span>
                    <span className="prod-icon-indicator">💎</span>
                  </div>
                  <h3>{fullDetails ? fullDetails.name : item.id}</h3>
                  <p className="prod-desc">{item.desc}</p>
                  
                  {fullDetails && (
                    <div className="prod-mini-specs">
                      {fullDetails.specs.slice(0, 2).map((spec, sIdx) => (
                        <div key={sIdx} className="mini-spec-item">
                          <span className="mini-spec-label">{spec.label}</span>
                          <span className="mini-spec-value">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="prod-card-footer">
                    <Link href={`/product/${item.id}`} className="btn-blue text-sm">
                      View Specs &amp; Prep →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom CTA strip */}
      <section className="cta-strip">
        <div className="wrap cta-strip-inner">
          <div className="cta-strip-text">
            <h2>Ready to send your <em>first case?</em></h2>
            <p>Upload your scan files in under 60 seconds. We handle the design, milling, and high-fidelity logistics.</p>
          </div>
          <div className="cta-strip-btns">
            <button className="btn-white" onClick={() => setShippingOpen(true)}>
              Send Digital Scan →
            </button>
            <a
              href="https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost-w text-center"
            >
              Download Rx Form
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
