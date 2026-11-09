import { useState, useEffect } from "react";
import "./services-guide.css";
import paxonLogo from "../../assets/paxon-logo.png";
import paxonLogo2x from "../../assets/paxon-logo-2x.png";
import paxonLogo3x from "../../assets/paxon-logo-3x.png";

export function ServicesGuide() {
  const slideTitles = [
    "Overview",
    "Monthly Partnerships",
    "What's Included",
    "How It Works",
    "FAQs",
    "Let's Connect",
  ];

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [inquireState, setInquireState] = useState<"idle" | "loading" | "success">("idle");

  const totalSlides = 6;

  const scrollToSlide = (index: number) => {
    const slides = document.querySelectorAll(".services-guide-page .slide");
    if (slides[index]) {
      slides[index].scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const container = document.getElementById("deck-container-react");
    const slides = document.querySelectorAll(".services-guide-page .slide");

    if (!container || slides.length === 0) return;

    const observerOptions = {
      root: container,
      rootMargin: "0px",
      threshold: 0.35,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Array.from(slides).indexOf(entry.target);
          if (index !== -1) {
            setCurrentSlide(index);
          }
        }
      });
    }, observerOptions);

    slides.forEach((slide) => observer.observe(slide));

    // Keyboard navigation listener for desktop
    let isScrolling = false;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 1024 || isScrolling) return;

      let targetIndex = currentSlide;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        targetIndex = Math.min(totalSlides - 1, currentSlide + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        targetIndex = Math.max(0, currentSlide - 1);
      }

      if (targetIndex !== currentSlide) {
        e.preventDefault();
        isScrolling = true;
        scrollToSlide(targetIndex);
        setTimeout(() => {
          isScrolling = false;
        }, 600);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentSlide]);

  const handleInquire = (planName?: string) => {
    setInquireState("loading");
    const subject = planName ? `Inquiry: ${planName} Partnership` : "Inquiry: Pricing & Plans Proposal";
    const body = `Hello Prafful,%0A%0AI would like to discuss creative services for our brand.%0A%0ABrand Name:%0ASelected Option: ${planName || "Custom Proposal"}%0AMonthly Asset Volume or Deliverables:%0ACurrent Platforms (Amazon, Shopify, Myntra, D2C):%0ATimeline:%0A%0AThank you!`;

    setTimeout(() => {
      setInquireState("success");
      window.location.href = `mailto:prafful.mahawar2000@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
      setTimeout(() => setInquireState("idle"), 4000);
    }, 400);
  };

  return (
    <div className="services-guide-page">
      {/* Top Navigation Bar */}
      <header className={`header ${currentSlide > 0 ? "scrolled" : ""}`}>
        <a href="/" className="logo cursor-pointer" aria-label="PAXON STUDIO Home">
          <img
            src={paxonLogo2x}
            srcSet={`${paxonLogo} 1x, ${paxonLogo2x} 2x, ${paxonLogo3x} 3x`}
            alt="PAXON STUDIO"
            width={897}
            height={410}
            className="h-8 md:h-9 w-auto object-contain transition-transform duration-300 hover:scale-105"
            loading="eager"
            decoding="async"
          />
        </a>
        <div className="header-right">
          <span className="guide-version">2026/2027 EDITION</span>
          <button onClick={() => scrollToSlide(5)} className="btn btn-sm btn-outline">
            Book a Call
          </button>
        </div>
      </header>

      {/* Main Slide Deck Container */}
      <main className="deck-container" id="deck-container-react">
        {/* ==================================================================
            SECTION 01 — HERO
            ================================================================== */}
        <section className="slide slide-hero" id="hero">
          <div className="slide-content">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              <span>PAXON STUDIO // PRICING &amp; PLANS</span>
            </div>

            <h1 className="hero-title">
              <span>Creative Partnerships.</span>
              <span className="accent-text">Clear Pricing.</span>
            </h1>

            <p className="hero-subtitle">
              Flexible creative partnerships designed to help e-commerce brands create, scale, and maintain high-quality visual content.
            </p>

            <div className="hero-actions">
              <button onClick={() => scrollToSlide(1)} className="btn btn-primary btn-explore">
                <span>View Monthly Partnerships</span>
                <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <button onClick={() => scrollToSlide(2)} className="btn btn-outline">
                <span>What's Included</span>
              </button>
            </div>

            <div className="hero-metadata-grid">
              <div className="metadata-item">
                <span className="metadata-label">DESIGNED FOR</span>
                <span className="metadata-value">AMAZON • SHOPIFY • MYNTRA • D2C</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">COMMERCIAL MODEL</span>
                <span className="metadata-value">PREDICTABLE MONTHLY CAPACITY • NO LOCK-IN</span>
              </div>
              <div className="metadata-item scroll-hint">
                <span className="scroll-text">EXPLORE PLANS</span>
                <div className="scroll-mouse">
                  <div className="scroll-wheel" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 02 — MONTHLY CREATIVE PARTNERSHIPS
            ================================================================== */}
        <section className="slide slide-partnerships" id="partnerships">
          <div className="slide-content">
            <div className="section-header">
              <span className="slide-num">02 / PRIMARY FOCUS</span>
              <h2 className="slide-title">Monthly Creative Partnerships</h2>
              <p className="section-subtitle">
                Establish an ongoing creative workflow with dedicated monthly production capacity, priority turnaround, and transparent pricing.
              </p>
            </div>

            <div className="pricing-deck">
              {/* Starter Tier */}
              <div className="pricing-card">
                <div className="card-header">
                  <div className="card-badge-placeholder" />
                  <h3 className="tier-name">Starter</h3>
                  <p className="tier-subtitle">Suitable for brands beginning to scale their creative production.</p>
                  <div className="price-container">
                    <span className="price-symbol">₹</span>
                    <span className="price-value">25,000</span>
                    <span className="price-period">/ month</span>
                  </div>
                </div>
                <div className="card-divider" />
                <ul className="tier-features">
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span><strong>Up to 20</strong> creative assets per month</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Standard turnaround (3–5 business days)</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>2 revision rounds per deliverable</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Direct designer communication</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Monthly asset planning &amp; prioritization</span>
                  </li>
                </ul>
                <button onClick={() => handleInquire("Starter Plan")} className="btn btn-outline card-btn">
                  Inquire Starter
                </button>
              </div>

              {/* Growth Tier (Featured / Most Popular) */}
              <div className="pricing-card featured">
                <div className="featured-badge">MOST POPULAR</div>
                <div className="card-header">
                  <h3 className="tier-name">Growth</h3>
                  <p className="tier-subtitle">Suitable for growing brands with consistent creative requirements.</p>
                  <div className="price-container">
                    <span className="price-symbol">₹</span>
                    <span className="price-value">50,000</span>
                    <span className="price-period">/ month</span>
                  </div>
                </div>
                <div className="card-divider" />
                <ul className="tier-features">
                  <li>
                    <svg className="check-icon accent" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span><strong>Up to 50</strong> creative assets per month</span>
                  </li>
                  <li>
                    <svg className="check-icon accent" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Faster turnaround (2–3 business days)</span>
                  </li>
                  <li>
                    <svg className="check-icon accent" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Priority production queue</span>
                  </li>
                  <li>
                    <svg className="check-icon accent" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Marketplace, D2C &amp; social creative support</span>
                  </li>
                  <li>
                    <svg className="check-icon accent" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Bi-weekly strategy &amp; planning calls</span>
                  </li>
                </ul>
                <button onClick={() => handleInquire("Growth Plan")} className="btn btn-primary card-btn">
                  Inquire Growth
                </button>
              </div>

              {/* Brand Partner Tier */}
              <div className="pricing-card">
                <div className="card-header">
                  <div className="card-badge-placeholder" />
                  <h3 className="tier-name">Brand Partner</h3>
                  <p className="tier-subtitle">Suitable for established brands requiring an ongoing creative partner.</p>
                  <div className="price-container">
                    <span className="price-prefix">Starting at</span>
                    <span className="price-symbol">₹</span>
                    <span className="price-value">90,000</span>
                    <span className="price-period">/ month</span>
                  </div>
                </div>
                <div className="card-divider" />
                <ul className="tier-features">
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span><strong>Flexible, high-volume</strong> creative production</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Unlimited creative assets (mutually agreed fair-use scope)</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Priority creative support &amp; dedicated lead</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Fastest turnaround &amp; highest queue priority</span>
                  </li>
                  <li>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Weekly creative strategy &amp; performance reviews</span>
                  </li>
                </ul>
                <button onClick={() => handleInquire("Brand Partner")} className="btn btn-outline card-btn">
                  Inquire Brand Partner
                </button>
              </div>
            </div>

            <div className="plans-footer-note">
              <p>
                Creative assets under monthly plans include product listing images, A+ Content modules, product visuals, website creatives, short-form videos, landing page sections, social media creatives, and digital marketing graphics. No lock-in contracts; cancel or scale anytime with 14 days' notice.
              </p>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 03 — WHAT'S INCLUDED
            ================================================================== */}
        <section className="slide slide-whats-included" id="whats-included">
          <div className="slide-content">
            <div className="section-header">
              <span className="slide-num">03 / CAPABILITIES</span>
              <h2 className="slide-title">What's Included</h2>
              <p className="section-subtitle">
                The full range of creative work available through our services—streamlined into five core production disciplines.
              </p>
            </div>

            <div className="categories-grid">
              {/* Category 1 */}
              <div className="category-card">
                <div className="category-header">
                  <span className="category-num">01</span>
                  <span className="category-tag">PARTNERSHIP &amp; SCOPED</span>
                </div>
                <h3 className="category-title">Marketplace Creatives</h3>
                <ul className="category-list">
                  <li>Amazon listing images</li>
                  <li>Infographics</li>
                  <li>A+ Content</li>
                  <li>Amazon Brand Store creatives</li>
                </ul>
              </div>

              {/* Category 2 */}
              <div className="category-card">
                <div className="category-header">
                  <span className="category-num">02</span>
                  <span className="category-tag">PARTNERSHIP &amp; SCOPED</span>
                </div>
                <h3 className="category-title">Product Photography &amp; AI Visuals</h3>
                <ul className="category-list">
                  <li>Product photography</li>
                  <li>Lifestyle product visuals</li>
                  <li>Commercial AI-generated imagery</li>
                </ul>
              </div>

              {/* Category 3 */}
              <div className="category-card">
                <div className="category-header">
                  <span className="category-num">03</span>
                  <span className="category-tag">PARTNERSHIP &amp; SCOPED</span>
                </div>
                <h3 className="category-title">Video &amp; Motion Production</h3>
                <ul className="category-list">
                  <li>Product videos</li>
                  <li>Promotional videos</li>
                  <li>Social media reels</li>
                  <li>Motion graphics</li>
                </ul>
              </div>

              {/* Category 4 */}
              <div className="category-card highlighted-category">
                <div className="category-header">
                  <span className="category-num">04</span>
                  <span className="category-tag project-tag">SEPARATELY SCOPED</span>
                </div>
                <h3 className="category-title">Shopify Store Design &amp; Development</h3>
                <ul className="category-list">
                  <li>New Shopify store development</li>
                  <li>Existing store redesign</li>
                  <li>Theme customization</li>
                  <li>Responsive storefront design</li>
                </ul>
              </div>

              {/* Category 5 */}
              <div className="category-card">
                <div className="category-header">
                  <span className="category-num">05</span>
                  <span className="category-tag">PARTNERSHIP &amp; SCOPED</span>
                </div>
                <h3 className="category-title">Brand Identity &amp; Digital Design</h3>
                <ul className="category-list">
                  <li>Branding and visual identity</li>
                  <li>Social media creatives</li>
                  <li>Digital advertising creatives</li>
                </ul>
              </div>
            </div>

            <div className="scope-clarity-callout">
              <div className="callout-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </div>
              <div className="callout-text">
                <p>
                  <strong>Monthly Partnerships vs. One-Time Projects:</strong> Monthly creative partnerships provide dedicated ongoing capacity for recurring digital visual assets. Standalone initiatives—such as a complete Shopify website build, deep theme development, or full brand identity overhaul—are individually scoped as fixed-milestone projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 04 — HOW IT WORKS
            ================================================================== */}
        <section className="slide slide-how-it-works" id="how-it-works">
          <div className="slide-content">
            <div className="section-header">
              <span className="slide-num">04 / WORKFLOW</span>
              <h2 className="slide-title">How It Works</h2>
              <p className="section-subtitle">
                Every project is scoped around its deliverables, creative complexity, timeline, and commercial requirements.
              </p>
            </div>

            <div className="process-timeline-grid">
              <div className="process-card">
                <div className="step-circle">01</div>
                <h3 className="step-title">Discovery</h3>
                <p className="step-desc">
                  Understanding your brand, target audience, competitive landscape, and specific creative objectives.
                </p>
              </div>

              <div className="process-card">
                <div className="step-circle">02</div>
                <h3 className="step-title">Creative Direction</h3>
                <p className="step-desc">
                  Establishing visual moodboards, compositional framing, lighting style, and messaging hierarchy.
                </p>
              </div>

              <div className="process-card">
                <div className="step-circle">03</div>
                <h3 className="step-title">Production</h3>
                <p className="step-desc">
                  Executing high-fidelity 3D/AI renderings, retouching, graphic design, motion editing, and copywriting.
                </p>
              </div>

              <div className="process-card">
                <div className="step-circle">04</div>
                <h3 className="step-title">Review &amp; Revisions</h3>
                <p className="step-desc">
                  Structured collaborative review rounds to refine every detail until it aligns with your brand standards.
                </p>
              </div>

              <div className="process-card">
                <div className="step-circle">05</div>
                <h3 className="step-title">Final Delivery</h3>
                <p className="step-desc">
                  Delivering production-grade assets in all required dimensions, aspect ratios, and export formats.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 05 — FREQUENTLY ASKED QUESTIONS
            ================================================================== */}
        <section className="slide slide-faq" id="faq">
          <div className="slide-content">
            <div className="section-header">
              <span className="slide-num">05 / QUESTIONS</span>
              <h2 className="slide-title">Frequently Asked Questions</h2>
              <p className="section-subtitle">
                Clear answers regarding our creative partnerships, project scoping, and collaboration process.
              </p>
            </div>

            <div className="faq-accordion-list">
              {[
                {
                  q: "What services does PAXON STUDIO offer?",
                  a: "We specialize in end-to-end e-commerce visual solutions: Amazon listing graphics and A+ Content, Brand Stores, commercial AI product photography, lifestyle imagery, product videos and motion reels, custom Shopify store design, and digital advertising creatives.",
                },
                {
                  q: "How do the monthly creative partnerships work?",
                  a: "You select a monthly tier (Starter, Growth, or Brand Partner) based on your required asset volume. We act as your dedicated creative production partner, delivering high-impact assets with fast turnaround, transparent communication, and no long-term lock-in.",
                },
                {
                  q: "Are one-time projects available?",
                  a: "Yes. If your brand doesn't require recurring monthly production, we scope one-time deliverables—such as a new product launch package, photoshoot series, or catalog redesign—with fixed deliverables, timeline, and pricing.",
                },
                {
                  q: "Do you work with international brands?",
                  a: "Yes. We collaborate with brands globally across India, North America, the UK, Europe, and the Middle East, managing asynchronous workflows, digital asset deliveries, and international time zones smoothly.",
                },
                {
                  q: "Can you develop or redesign Shopify stores?",
                  a: "Yes. We design and build high-performance, responsive Shopify storefronts, theme customizations, and landing pages. Full store builds and redesigns are scoped independently as dedicated one-time milestone projects.",
                },
              ].map((faq, index) => (
                <div key={index} className={`faq-row ${activeFaq === index ? "active" : ""}`}>
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="faq-trigger"
                    aria-expanded={activeFaq === index}
                  >
                    <span className="faq-q-text">{faq.q}</span>
                    <span className="faq-icon-wrapper">
                      <svg className="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-collapse">
                    <p className="faq-answer-text">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 06 — FINAL CLOSING CTA
            ================================================================== */}
        <section className="slide slide-closing-cta" id="contact">
          <div className="slide-content">
            <div className="closing-cta-card">
              <span className="slide-num">06 / LET'S CONNECT</span>
              <h2 className="cta-headline">Let's Build Something Exceptional.</h2>
              <p className="cta-supporting-text">
                Tell us about your brand, your creative requirements, and where you want to go next.
              </p>

              <div className="cta-action-buttons">
                <a
                  href="https://wa.me/919887574517?text=Hi%20Prafful,%20I'd%20like%20to%20book%20a%20discovery%20call%20for%20PAXON%20STUDIO%20creative%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-cta-primary"
                >
                  <span>Book a Discovery Call</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
                <button
                  disabled={inquireState !== "idle"}
                  onClick={() => handleInquire()}
                  className="btn btn-outline btn-cta-secondary"
                >
                  <span>
                    {inquireState === "idle" && "Request a Custom Proposal"}
                    {inquireState === "loading" && "Preparing Inquiry..."}
                    {inquireState === "success" && "Proposal Request Launched"}
                  </span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </button>
              </div>

              {inquireState === "success" && (
                <p className="inquire-success-msg">
                  ✓ Opening mail client with Prafful's Studio...
                </p>
              )}

              <div className="cta-direct-contacts">
                <div className="direct-item">
                  <span className="direct-label">DIRECT EMAIL</span>
                  <a href="mailto:prafful.mahawar2000@gmail.com" className="direct-value hover-underline">
                    prafful.mahawar2000@gmail.com
                  </a>
                </div>
                <div className="direct-divider" />
                <div className="direct-item">
                  <span className="direct-label">WHATSAPP / PHONE</span>
                  <a href="https://wa.me/919887574517" target="_blank" rel="noopener noreferrer" className="direct-value hover-underline">
                    +91 98875 74517
                  </a>
                </div>
                <div className="direct-divider" />
                <div className="direct-item">
                  <span className="direct-label">LOCATION &amp; TIMEZONE</span>
                  <span className="direct-value">India (IST) • Serving Global Brands</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Desktop Vertical Side Navigation */}
      <nav className="deck-side-nav" aria-label="Slide Deck Navigation">
        <button
          disabled={currentSlide === 0}
          onClick={() => scrollToSlide(currentSlide - 1)}
          className="side-nav-btn up-btn"
          aria-label="Previous Slide"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </button>

        <div className="side-nav-dots">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSlide(idx)}
              className={`side-nav-dot ${currentSlide === idx ? "active" : ""}`}
              aria-label={`Go to slide ${idx + 1}`}
            >
              <span className="dot-tooltip">{slideTitles[idx]}</span>
            </button>
          ))}
        </div>

        <div className="side-nav-numbers">
          <span className="current">{String(currentSlide + 1).padStart(2, "0")}</span>
          <span className="separator">/</span>
          <span className="total">{String(totalSlides).padStart(2, "0")}</span>
        </div>

        <button
          disabled={currentSlide === totalSlides - 1}
          onClick={() => scrollToSlide(currentSlide + 1)}
          className="side-nav-btn down-btn"
          aria-label="Next Slide"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </nav>

      {/* Global Sticky Deck Footer */}
      <footer className="deck-footer">
        <div className="footer-left">
          <span className="footer-logo">PAXON STUDIO</span>
          <span className="footer-slash">//</span>
          <span className="footer-doc-title">PRICING &amp; PLANS GUIDE</span>
        </div>
        <div className="footer-center">
          <span className="current-slide-num">{String(currentSlide + 1).padStart(2, "0")}</span>
          <span className="footer-slash">//</span>
          <span className="total-slides-num">{String(totalSlides).padStart(2, "0")}</span>
        </div>
        <div className="footer-right">
          <button
            disabled={currentSlide === 0}
            onClick={() => scrollToSlide(currentSlide - 1)}
            className="footer-nav-btn prev-btn"
            aria-label="Previous Slide"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            disabled={currentSlide === totalSlides - 1}
            onClick={() => scrollToSlide(currentSlide + 1)}
            className="footer-nav-btn next-btn"
            aria-label="Next Slide"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </footer>
    </div>
  );
}
