"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { VIDEO_TESTIMONIALS, WRITTEN_STORIES } from "@/lib/data";

export default function HomePage() {
  const { setShippingOpen, setActiveVideo, setOptInOpen } = useApp();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [storyFilter, setStoryFilter] = useState<"all" | "private" | "group" | "dso">("all");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Simple fade-in animations on mount
    const reveals = document.querySelectorAll(".reveal-on-mount");
    reveals.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("revealed");
      }, index * 100);
    });
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const filteredStories = WRITTEN_STORIES.filter(
    (story) => storyFilter === "all" || story.cat === storyFilter
  );

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-video-bg">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.pexels.com/photos/6529117/pexels-photo-6529117.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          >
            <source
              src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="hero-dots"></div>
        <div className="hero-content">
          <div className="hero-pill">
            <span className="dot"></span>
            New York's Premier Digital Dental Lab
          </div>
          <h1>
            Your one-stop<br />
            digital <em>dental lab.</em>
          </h1>
          <p className="hero-sub">
            Precision crowns and restorations — engineered with CAD/CAM, milled in-house, and delivered in five days flat.
          </p>
          <div className="hero-ctas">
            <button className="btn-blue" onClick={() => setShippingOpen(true)}>
              Send Digital Scan →
            </button>
            <button
              className="btn-outline-dark"
              onClick={() =>
                setActiveVideo({
                  videoId: "dQw4w9WgXcQ",
                  episode: "Intro",
                  title: "Synergy 3D Laboratory Tour & Technology Show",
                  guest: "Enrico Romano",
                })
              }
            >
              Watch how it works
            </button>
          </div>
        </div>
        <div className="hero-video-badge">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Scanners Section */}
      <div className="scanners">
        <div className="wrap">
          <div className="scanner-header">
            <div>
              <p className="scanner-eyebrow">— Scanners we work with</p>
              <h2 className="scanner-title">Plug into the scanner you already own.</h2>
            </div>
            <Link href="/integrations" className="scanner-integrations-link">
              See integrations →
            </Link>
          </div>
          <div className="scanner-table">
            <div className="scanner-col">
              <div className="sc-name">iTero</div>
              <div className="sc-model">Element 5D / Lumina</div>
            </div>
            <div className="scanner-divider"></div>
            <div className="scanner-col">
              <div className="sc-name">3Shape</div>
              <div className="sc-model">TRIOS 4 / 5</div>
            </div>
            <div className="scanner-divider"></div>
            <div className="scanner-col">
              <div className="sc-name">Medit</div>
              <div className="sc-model">i700 / i900</div>
            </div>
            <div className="scanner-divider"></div>
            <div className="scanner-col">
              <div className="sc-name">Carestream</div>
              <div className="sc-model">CS 3700 / 3800</div>
            </div>
            <div className="scanner-divider"></div>
            <div className="scanner-col">
              <div className="sc-name">Dexis</div>
              <div className="sc-model">IS 3800W</div>
            </div>
            <div className="scanner-divider"></div>
            <div className="scanner-col">
              <div className="sc-name">Sirona</div>
              <div className="sc-model">Primescan</div>
            </div>
            <div className="scanner-divider"></div>
            <div className="scanner-col">
              <div className="sc-name">Planmeca</div>
              <div className="sc-model">Emerald S</div>
            </div>
            <div className="scanner-divider"></div>
            <div className="scanner-col">
              <div className="sc-name">Align</div>
              <div className="sc-model">Invisalign Outcome</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section with Generative Premium Images */}
      <section className="stats-section">
        <div className="wrap">
          <div className="section-header">
            <div className="tag tag-dark">Precision metrics</div>
            <h2 className="section-title">Engineered to a <em>higher standard.</em></h2>
            <p className="section-subtitle">We hold our craftsmanship to measurable clinical criteria, guaranteeing elite results on every scan.</p>
          </div>

          <div className="stats-grid">
            {/* Stat 1 */}
            <div className="stat-card">
              <div className="stat-image-wrap">
                <Image
                  src="/assets/zirconia_crown.png"
                  alt="Zirconia Crown Restoration"
                  width={400}
                  height={400}
                  className="stat-image"
                  priority
                />
                <div className="stat-val">4.2d</div>
              </div>
              <div className="stat-info">
                <h3>Average Turnaround</h3>
                <p>Milled, sintered, polished, and shipped back within five business days nationwide.</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="stat-card">
              <div className="stat-image-wrap">
                <Image
                  src="/assets/implant_model.png"
                  alt="Implant Model Restorations"
                  width={400}
                  height={400}
                  className="stat-image"
                  priority
                />
                <div className="stat-val">99%</div>
              </div>
              <div className="stat-info">
                <h3>Fit Accuracy</h3>
                <p>Sub-30µm exact margins that result in under 1% clinic remake rates and zero adjustments.</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="stat-card">
              <div className="stat-image-wrap">
                <Image
                  src="/assets/digital_denture.png"
                  alt="Complete Digital Denture Restoration"
                  width={400}
                  height={400}
                  className="stat-image"
                  priority
                />
                <div className="stat-val">100k+</div>
              </div>
              <div className="stat-info">
                <h3>Restorations Delivered</h3>
                <p>Trusted by over 500 elite clinics and national groups for advanced digital crown & bridge.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes & Team Features Split */}
      <section className="outcomes-section">
        <div className="wrap outcomes-grid">
          <div className="outcomes-left">
            <div className="outcomes-eyebrow">
              <span>Why Synergy 3D</span>
            </div>
            <h2 className="outcomes-headline">
              Better outcomes.<br />
              <em>Less chair time.</em>
            </h2>
            <p className="outcomes-sub">
              By combining high-end CAD/CAM milling with expert clinical technicians, we create restorations that sit perfectly without manual alteration.
            </p>

            <div className="outcomes-feats">
              <div className="feat">
                <div className="feat-ico-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="3" />
                    <line x1="12" y1="2" x2="12" y2="5" />
                    <line x1="12" y1="19" x2="12" y2="22" />
                    <line x1="2" y1="12" x2="5" y2="12" />
                    <line x1="19" y1="12" x2="22" y2="12" />
                  </svg>
                </div>
                <h4>Sub-30µm precision</h4>
                <p>Premium zirconia, e.max &amp; hybrid structures milled to industry-leading margins.</p>
                <Link href="/products" className="link-arrow blue">
                  Explore products →
                </Link>
              </div>

              <div className="feat">
                <div className="feat-ico-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
                <h4>Seamless digital workflow</h4>
                <p>Direct portal uploads, real-time tracking, and automated shipping labels.</p>
                <Link href="/integrations" className="link-arrow blue">
                  See integrations →
                </Link>
              </div>

              <div className="feat">
                <div className="feat-ico-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h4>FDA-cleared materials</h4>
                <p>Pristine raw materials sourced exclusively from elite medical suppliers in the USA.</p>
                <span className="link-arrow blue">Pristine standards</span>
              </div>

              <div className="feat">
                <div className="feat-ico-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h4>7-day clinical support</h4>
                <p>Speak directly with the technician designing your restoration, any day of the week.</p>
                <Link href="/callback" className="link-arrow blue">
                  Talk to a tech →
                </Link>
              </div>
            </div>
          </div>

          <div className="outcomes-right">
            <div className="outcomes-team-card">
              <div className="team-image-container">
                <Image
                  src="/assets/team_photo.png"
                  alt="Synergy 3D Technician Team"
                  width={600}
                  height={400}
                  className="team-photo"
                  priority
                />
              </div>
              <div className="team-card-content">
                <h3>New York's Finest Techs</h3>
                <p>
                  Led by CEO Enrico Romano, our clinical technician team brings decades of combined dental lab expertise to every virtual case design.
                </p>
                <div className="team-card-actions">
                  <Link href="/about" className="btn-blue text-sm">
                    Meet the Team
                  </Link>
                  <Link href="/about#enrico" className="btn-ghost-dark text-sm">
                    Enrico's Story
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="video-testimonials-section">
        <div className="wrap">
          <div className="section-header">
            <div className="tag tag-light">Clinician Stories</div>
            <h2 className="section-title text-white">What your peers are <em>saying.</em></h2>
            <p className="section-subtitle text-white-50">Watch how real practice owners, surgical specialists, and large networks scaled using Synergy 3D.</p>
          </div>

          <div className="video-testimonials-grid">
            {VIDEO_TESTIMONIALS.map((vt, index) => (
              <div key={index} className="vt-card">
                <div
                  className="vt-thumbnail-wrap"
                  onClick={() =>
                    setActiveVideo({
                      videoId: vt.videoId,
                      episode: "Client Testimonial",
                      title: vt.title,
                      guest: vt.authorName,
                    })
                  }
                >
                  <div className="vt-play-btn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                  <div className="vt-duration">{vt.dur}</div>
                </div>
                <div className="vt-body">
                  <div className="vt-stars">{vt.stars}</div>
                  <div className="vt-quote">{vt.quote}</div>
                  <div className="vt-author">
                    <div className="vt-avatar">{vt.authorEmoji}</div>
                    <div className="vt-meta">
                      <strong>{vt.authorName}</strong>
                      <span>{vt.authorOrg}</span>
                    </div>
                    <span className="vt-result">{vt.result}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Written Stories */}
      <section className="written-stories-section">
        <div className="wrap">
          <div className="section-header">
            <div className="tag tag-dark">Customer case studies</div>
            <h2 className="section-title">Success across all <em>clinical formats.</em></h2>
          </div>

          <div className="filter-bar-stories">
            <button
              className={`filter-btn-s ${storyFilter === "all" ? "active" : ""}`}
              onClick={() => setStoryFilter("all")}
            >
              All Partners
            </button>
            <button
              className={`filter-btn-s ${storyFilter === "private" ? "active" : ""}`}
              onClick={() => setStoryFilter("private")}
            >
              Private Practice
            </button>
            <button
              className={`filter-btn-s ${storyFilter === "group" ? "active" : ""}`}
              onClick={() => setStoryFilter("group")}
            >
              Group Practice
            </button>
            <button
              className={`filter-btn-s ${storyFilter === "dso" ? "active" : ""}`}
              onClick={() => setStoryFilter("dso")}
            >
              DSO &amp; Enterprise
            </button>
          </div>

          <div className="stories-grid">
            {filteredStories.map((story, index) => (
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

      {/* 3 Ways to Get Started */}
      <section className="ways">
        <div className="wrap">
          <div className="ways-center">
            <div className="tag tag-light">Get Started</div>
            <h2 className="headline on-dark">3 ways to get started.</h2>
            <p className="sub on-dark">Whether you're a solo practitioner or a national DSO, we have a custom lab onboarding model for you.</p>
          </div>

          <div className="ways-grid">
            <div className="way">
              <div className="way-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-glow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="way-badge">Private Practice</span>
              <h3>For Solo &amp; Small Practices</h3>
              <p>Streamline your lab workflow, speed up delivery dates, and eliminate clinical remake bottlenecks.</p>
              <Link href="/callback" className="link-arrow glow">
                Get started →
              </Link>
            </div>

            <div className="way">
              <div className="way-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-glow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <span className="way-badge">Group Practice</span>
              <h3>For Multi-Location Groups</h3>
              <p>Consolidate your lab spend, standardize clinical quality standards, and access network volume pricing.</p>
              <Link href="/callback" className="link-arrow glow">
                Learn more →
              </Link>
            </div>

            <div className="way">
              <div className="way-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-glow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <span className="way-badge">DSO / Enterprise</span>
              <h3>For DSOs &amp; Enterprise</h3>
              <p>Custom software integrations, dedicated account managers, and consolidated billing workflows.</p>
              <Link href="/callback" className="link-arrow glow">
                Contact sales →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="faq">
        <div className="wrap">
          <div className="faq-layout">
            <div className="faq-sticky">
              <div className="tag tag-dark">FAQ</div>
              <h2 className="headline on-white">Frequently asked<br /><em>questions.</em></h2>
              <p className="faq-desc">Have a technical scan query? Our New York technicians are on call 7 days a week.</p>
              <Link href="/callback" className="btn-blue text-center">
                Contact Support
              </Link>
            </div>

            <div className="faq-list">
              {[
                {
                  q: "What is Synergy 3D?",
                  a: "Synergy 3D is a New York-based premier digital dental laboratory. We fabricate clinical crown, bridge, implant, and aligner restorations using high-end 5-axis CAD/CAM milling and 3D printing — delivered in 5 days or less."
                },
                {
                  q: "What are the core benefits of using a fully digital lab?",
                  a: "Digital workflows remove standard errors associated with physical alginate and silicone impressions. Clinicians achieve sub-30µm fit margins, reduce adjustment times at seating, and get ultra-fast turnaround times."
                },
                {
                  q: "Which scanners are directly integrated?",
                  a: "We integrate with all modern intraoral scanner systems, including iTero, 3Shape, Medit, Carestream, Dexis, Sirona, Planmeca, and Align. You can upload files directly through our portal or direct scanner integrations."
                },
                {
                  q: "How does the digital case submission process work?",
                  a: "Scan the patient, select Synergy 3D as your lab partner on your scanner dashboard, export the STL/DCM files, and upload them via our portal. We receive the file instantly and start structural CAD design the same day."
                },
                {
                  q: "What is your clinical remake policy?",
                  a: "We stand behind our clinical fit. If a restoration does not seat comfortably, we offer a full remake guarantee at no cost. Our sub-1% remake rate ensures you rarely need this."
                },
                {
                  q: "How does Synergy 3D maintain such rapid turnarounds?",
                  a: "By milling all restorations in-house in New York using fully automated digital systems, we eliminate shipping and structural delay bottlenecks common with outsourced labs."
                }
              ].map((faq, index) => (
                <div key={index} className="faq-item">
                  <button className="faq-btn" onClick={() => toggleFaq(index)}>
                    {faq.q}
                    <span className="faq-ico">{activeFaq === index ? "−" : "+"}</span>
                  </button>
                  <div className={`faq-ans ${activeFaq === index ? "open" : ""}`}>
                    {faq.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="cta-wrap">
        <div className="wrap">
          <div className="cta-box">
            <h2>Start your first case <em>today.</em></h2>
            <p>Onboard your clinic in 60 seconds. Send a digital scan, download your packing slip, and experience premium New York restoration craft.</p>
            <div className="cta-btns">
              <button className="btn-white" onClick={() => setShippingOpen(true)}>
                Send Digital Scan →
              </button>
              <Link href="/integrations" className="btn-ghost-w">
                Open Portal
              </Link>
            </div>
            <div className="cta-stats">
              <div className="cta-stat">
                <span className="n">5 days</span>
                <span className="l">Guaranteed delivery</span>
              </div>
              <div className="cta-stat">
                <span className="n">USA</span>
                <span className="l">Milled in America</span>
              </div>
              <div className="cta-stat">
                <span className="n">&lt;1%</span>
                <span className="l">Clinical remake rate</span>
              </div>
              <div className="cta-stat">
                <span className="n">All 50</span>
                <span className="l">States served</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
