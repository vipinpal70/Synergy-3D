"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/lib/data";

export default function ProductDetailPage() {
  const { setShippingOpen } = useApp();
  const params = useParams();
  const productId = Array.isArray(params.id) ? params.id[0] : params.id;

  const product = productId ? PRODUCTS[productId] : null;

  if (!product) {
    return (
      <div className="product-not-found">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <Link href="/products">Lab Services</Link>
            <span className="sep">›</span>
            <span className="current">Not Found</span>
          </div>
          <h1>Restoration Not Found</h1>
          <p>The requested restoration catalog item could not be retrieved.</p>
          <Link href="/products" className="btn-blue inline-block mt-4">
            ← Return to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      {/* Product Hero */}
      <div className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <Link href="/products">Lab Services</Link>
            <span className="sep">›</span>
            <span className="current">{product.name}</span>
          </div>
          <span className="product-hero-cat">{product.cat}</span>
          <h1 dangerouslySetInnerHTML={{ __html: product.name }} />
          <p
            className="product-tagline"
            dangerouslySetInnerHTML={{ __html: product.tagline }}
          />
        </div>
      </div>

      {/* Main product layout */}
      <div className="product-layout-section">
        <div className="wrap product-layout-grid">
          {/* Left Column: Details & Features */}
          <div className="product-left-col">
            <div className="product-about-card">
              <h2>About {product.name}</h2>
              <p className="product-lead">{product.lead}</p>
            </div>

            <div className="product-features-card">
              <h2>Key Clinical Advantages</h2>
              <ul className="product-features-list">
                {product.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Products */}
            <div className="related-products-card">
              <h2>Related Restorations</h2>
              <div className="related-grid">
                {product.related.map((relId) => {
                  const relProduct = PRODUCTS[relId];
                  if (!relProduct) return null;
                  return (
                    <Link key={relId} href={`/product/${relId}`} className="related-item-link">
                      <div className="related-item-card">
                        <span className="related-cat">{relProduct.cat}</span>
                        <h3>{relProduct.name}</h3>
                        <span className="related-action">View Specs →</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Specs & Actions */}
          <div className="product-right-col">
            <div className="product-specs-sticky">
              <div className="specs-card">
                <h2>Clinical Specifications</h2>
                <div className="specs-list">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="spec-row">
                      <span className="spec-label">{spec.label}</span>
                      <span className="spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="specs-actions-card">
                <h3>Direct Case Submission</h3>
                <p>
                  Submit your digital scans instantly. Our team will verify scanner alignment and begin virtual design immediately.
                </p>
                <div className="specs-buttons">
                  <button className="btn-blue w-full" onClick={() => setShippingOpen(true)}>
                    Send Digital Scan →
                  </button>
                  <Link href="/callback" className="btn-outline-dark w-full text-center">
                    Schedule Technical Call
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
