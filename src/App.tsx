import { type MouseEvent } from "react";
import { ExternalLink, Share2, Check, ChevronUp, Sparkles, Globe, AlertCircle } from "lucide-react";
import {
  COVER_STATS,
  COVER_TAGS,
  ETHICS_SECTIONS,
  FLYWHEEL_STEPS,
  IMPACT_METRICS,
  KENYA_FACTS,
  MEDIUM_URL,
  MVP_FEATURES,
  MVP_URL,
  PROBLEM_CELLS,
  SECTIONS,
  SOLUTION_LAYERS
} from "./data/proposal";
import { LiveMvpButton, SectionHeader } from "./components/EditorialPrimitives";
import { useCopyLink } from "./hooks/useCopyLink";
import { useScrollState } from "./hooks/useScrollState";

const SECTION_IDS = SECTIONS.map((section) => section.id);

export default function App() {
  const { scrollProgress, showStickyNav, activeSectionId } = useScrollState(SECTION_IDS);
  const { status: copyStatus, copyCurrentUrl } = useCopyLink();

  const scrollToTop = (e?: MouseEvent<HTMLElement>) => {
    e?.preventDefault();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to proposal content
      </a>

      {/* ====== READING PROGRESS BAR ====== */}
      <div className="reading-progress-track" aria-hidden="true">
        <div
          className="reading-progress-bar"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* ====== STICKY TOP NAV BAR ====== */}
      <header
        className={`sticky-nav ${showStickyNav ? "visible" : ""}`}
        aria-hidden={!showStickyNav}
      >
        <div className="nav-brand-group">
          <a href="#" className="nav-brand-logo" onClick={scrollToTop}>
            <span className="nav-brand-name">JinoX AI</span>
          </a>
          <span className="nav-badge-pill">Kenya · Google.org</span>
        </div>

        <nav className="nav-links" aria-label="Quick Section Navigation">
          {SECTIONS.map((section) => {
            const isActive = activeSectionId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={isActive ? "nav-link active" : "nav-link"}
                aria-current={isActive ? "location" : undefined}
              >
                {section.navLabel}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <LiveMvpButton compact ariaLabel="Launch Live MVP at jinox-v1.vercel.app" />
        </div>
      </header>

      {/* ====== COVER ====== */}
      <section className="cover" aria-label="Proposal Cover">
        <div className="cover-noise" aria-hidden="true" />
        <div className="cover-grid" aria-hidden="true" />
        <div className="cover-accent" aria-hidden="true" />
        <div className="cover-accent-2" aria-hidden="true" />

        <div className="cover-top">
          <div className="cover-badge">Google.org Impact Challenge: AI for Science</div>
          <div className="cover-meta">Proposal · 2026 · Kenya</div>
        </div>

        <div className="cover-body">
          <div className="cover-eyebrow">AI for Health &amp; Life Sciences</div>
          <h1 className="cover-title">
            JinoX <em>AI</em>
          </h1>
          <p className="cover-subtitle">
            A Multimodal Platform for Oral &amp; Craniofacial Discovery,
            <br />
            Simulation, and Precision Health: Beginning in Kenya
          </p>

          <div className="cover-tags">
            {COVER_TAGS.map((tag) => (
              <span
                key={tag.label}
                className={tag.active ? "cover-tag active" : "cover-tag"}
              >
                {tag.label}
              </span>
            ))}
          </div>

          <div className="cover-actions">
            <LiveMvpButton title="Open JinoX Live Prototype on Vercel" />

            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="read-article-btn"
            >
              Read the Vision on Medium
              <ExternalLink size={15} aria-hidden="true" />
            </a>

            <button
              onClick={copyCurrentUrl}
              className="share-copy-btn"
              type="button"
              aria-label={
                copyStatus === "copied"
                  ? "Proposal link copied to clipboard"
                  : copyStatus === "error"
                    ? "Unable to copy proposal link"
                    : "Share proposal URL"
              }
            >
              {copyStatus === "copied" ? (
                <>
                  <Check size={14} className="text-white" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : copyStatus === "error" ? (
                <>
                  <AlertCircle size={14} className="text-white" aria-hidden="true" />
                  <span>Copy Unavailable</span>
                </>
              ) : (
                <>
                  <Share2 size={14} aria-hidden="true" />
                  <span>Share Proposal</span>
                </>
              )}
            </button>

            <span className="sr-only" aria-live="polite">
              {copyStatus === "copied"
                ? "Proposal link copied to clipboard."
                : copyStatus === "error"
                  ? "Unable to copy proposal link automatically."
                  : ""}
            </span>
          </div>

          <div className="cover-stat-row">
            {COVER_STATS.map((stat) => (
              <div key={stat.label} className="cover-stat">
                <div className="cover-stat-num">{stat.num}</div>
                <div className="cover-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="cover-bottom">
          <div className="cover-org">
            Submitted to Google.org · AI for Science Open Call · $30M Global Grant
          </div>
          <div className="cover-org">Kenya · Africa-First · Open-Source</div>
        </div>
      </section>

      {/* ====== DOCUMENT BODY ====== */}
      <main id="main-content" className="doc" tabIndex={-1}>
        {/* ========== TABLE OF CONTENTS ========== */}
        <nav className="toc" aria-label="Table of Contents">
          <h2>Table of Contents</h2>
          <ul className="toc-list">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span className="toc-num">{section.tocNum}</span> {section.tocLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ========== SECTION 1: EXECUTIVE SUMMARY ========== */}
        <section aria-labelledby="executive-summary">
          <SectionHeader num="01" id="executive-summary" title="Executive Summary" />

          <p>
            JinoX AI is an open, multimodal artificial intelligence platform designed to
            accelerate scientific discovery and measurably improve oral health outcomes,
            beginning in Kenya and scaling across Africa and the Global South.
          </p>

          <blockquote className="callout">
            "Oral health is the most prevalent non-communicable disease domain on earth. It has
            no foundational AI model, no large-scale African dataset, and no integrated research
            infrastructure. JinoX builds all three."
          </blockquote>

          <p>
            The platform integrates large-scale real-world multimodal datasets, foundational AI
            models trained on African clinical data, biological simulation via digital twins,
            and low-resource clinical deployment tools to form a self-improving scientific and
            clinical intelligence system.
          </p>

          <p>
            JinoX is positioned at the intersection of two of Google.org's priority domains:{" "}
            <strong>AI for Health &amp; Life Sciences</strong> (oral disease genomics,
            precision diagnostics, microbiome modeling) and{" "}
            <strong>AI for Climate Resilience</strong> (climate-fluoride-disease correlation
            intelligence). It is open-source by design, enabling downstream use by researchers
            worldwide.
          </p>
        </section>

        {/* ========== SECTION 2: PROBLEM STATEMENT ========== */}
        <section aria-labelledby="problem">
          <SectionHeader num="02" id="problem" title="The Problem" />

          <div className="problem-grid">
            {PROBLEM_CELLS.map((cell) => (
              <div key={cell.title} className="problem-cell">
                <div className="problem-cell-title">{cell.title}</div>
                <div className="problem-stat">{cell.stat}</div>
                <div className="problem-desc">{cell.desc}</div>
              </div>
            ))}
          </div>

          <h3>The Core Research Gap</h3>

          <p>
            There is no unified, AI-powered infrastructure for oral health research, prediction,
            and clinical deployment, particularly in low-resource settings. Existing tools are
            fragmented, proprietary, Western-centric, and disconnected from environmental or
            genomic context. This is not a marginal problem: the consequences include delayed
            diagnoses, preventable tooth loss, oral cancer missed at early stages, and systemic
            underinvestment in a disease burden that disproportionately affects the poorest
            populations.
          </p>

          <p>
            In Kenya specifically, fluorosis (from high-fluoride groundwater), advanced
            periodontitis driven by limited access to preventive care, and late-stage oral
            cancer detection represent three evidence-based, addressable scientific problems
            where AI-driven research could generate both new biological insights and clinical
            tools with immediate population impact.
          </p>

          {/* ========== KENYA CONTEXT ========== */}
          <div className="kenya-box">
            <div className="kenya-box-label">Kenya Context: Why Here, Why Now</div>
            <div className="kenya-box-title">
              The ideal proving ground for Africa-first AI science
            </div>
            <p>
              Kenya hosts a robust digital health infrastructure (M-Pesa interoperability,
              SHA/SHIF digitization, active telemedicine ecosystem), a growing cadre of clinical
              AI researchers at institutions including the University of Nairobi, Kenyatta
              National Hospital, and Aga Khan University Hospital, and an oral health burden
              that spans all three of Google.org's scientific interest areas: genomics (genetic
              susceptibility to caries and fluorosis), climate (fluoride-water-diet nexus), and
              life sciences (oral microbiome dynamics in Sub-Saharan populations).
            </p>
            <p>
              JinoX will anchor its initial dataset collection and clinical deployment network
              in Kenya before expanding to East Africa and the broader continent to create an
              open infrastructure that future researchers can build upon.
            </p>
            <div className="kenya-facts">
              {KENYA_FACTS.map((fact) => (
                <div key={fact.label}>
                  <div className="kenya-fact-num">{fact.num}</div>
                  <div className="kenya-fact-label">{fact.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SECTION 3: SOLUTION ========== */}
        <section aria-labelledby="solution">
          <SectionHeader
            num="03"
            id="solution"
            title="Solution Architecture: Six Integrated Layers"
          />

          <p>
            JinoX AI is not a single model or application. It is a{" "}
            <strong>self-improving scientific system</strong> composed of six interdependent
            layers, where each generates outputs that feed the next, creating compounding
            scientific value over time.
          </p>

          <div className="layers">
            {SOLUTION_LAYERS.map((layer) => (
              <div key={layer.num} className="layer-card" data-num={layer.num}>
                <div className="layer-title">{layer.title}</div>
                <p className="layer-desc">{layer.desc}</p>
                <div className="layer-outcome">{layer.outcome}</div>
              </div>
            ))}
          </div>

          {/* ========== FLYWHEEL ========== */}
          <div className="flywheel">
            <div className="flywheel-title">The JinoX Self-Improving Flywheel</div>
            <div className="flywheel-steps">
              {FLYWHEEL_STEPS.map((step, index) => (
                <div key={step.label} className="flywheel-step">
                  <div className={step.highlight ? "flywheel-node highlight" : "flywheel-node"}>
                    {step.label}
                  </div>
                  {index < FLYWHEEL_STEPS.length - 1 && (
                    <div className="flywheel-arrow" aria-hidden="true">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="flywheel-desc">
              Each deployment generates new annotated clinical data. That data retrains the
              model. The simulation engine becomes more accurate. Predictions improve. This is
              a compounding scientific asset rather than a one-time project.
            </p>
          </div>
        </section>

        {/* ========== MVP SPOTLIGHT SECTION ========== */}
        <section id="mvp" aria-labelledby="mvp-heading">
          <div className="mvp-spotlight">
            <div className="mvp-spotlight-top">
              <div className="mvp-badge">
                <Sparkles size={12} aria-hidden="true" />
                Live Prototype Available
              </div>
              <span className="mvp-url-label">jinox-v1.vercel.app</span>
            </div>

            <h2 id="mvp-heading" className="mvp-spotlight-title">
              Experience the Active JinoX v1 Clinical Prototype
            </h2>

            <p className="mvp-spotlight-desc">
              We have built an operational, low-latency web application prototype demonstrating
              the core diagnostic workflow: smartphone photo intake, real-time tooth and
              gingival lesion segmentation, county-level environmental risk correlation, and
              triage classification for community healthcare workers.
            </p>

            <div className="mvp-feature-grid">
              {MVP_FEATURES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="mvp-feature-card">
                  <div className="mvp-feature-title">
                    <Icon size={14} className="text-white" aria-hidden="true" />
                    {title}
                  </div>
                  <p className="mvp-feature-desc">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mvp-spotlight-actions">
              <LiveMvpButton label="Launch Live MVP (v1)" />

              <a
                href={MEDIUM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="read-article-btn"
              >
                Read Background Article
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ========== SECTION 4: SCIENTIFIC INNOVATION ========== */}
        <section aria-labelledby="innovation">
          <SectionHeader num="04" id="innovation" title="Scientific & Technical Innovation" />

          <h3>AI Innovation</h3>
          <p>
            JinoX will train the world's first multimodal foundation model for oral health. This
            model will simultaneously process radiographic imaging, structured clinical data,
            genomic sequences, and environmental signals. Existing oral health AI models are
            narrow, single-modality, and trained almost entirely on Western clinical datasets.
            JinoX will be trained on African patient data from the start, making it the only
            model that reflects the biological and environmental context of the continent's 1.4
            billion people.
          </p>

          <h3>Biological Science</h3>
          <p>
            The digital twin simulation engine will create, for the first time, a
            computationally tractable virtual model of the oral cavity as a biological system,
            integrating tooth morphology, periodontal dynamics, salivary chemistry, and
            microbiome composition. This enables in-silico hypothesis testing that would
            otherwise require expensive or infeasible longitudinal clinical studies. Novel
            hypotheses about fluorosis pathways, caries progression under high-starch diets
            (prevalent in Kenya), and the role of the oral microbiome in systemic disease can be
            tested computationally before clinical validation.
          </p>

          <h3>Data Science &amp; Environmental Health</h3>
          <p>
            The integration of fluoride concentration data (drawn from Kenya's hydrogeological
            surveys and WRMA water quality reports), climate zone data, and oral disease
            outcomes is a methodologically novel research direction. No existing study has
            attempted to build a predictive AI model connecting environmental variables to oral
            disease outcomes at sub-county resolution across Sub-Saharan Africa. JinoX will
            produce this as an open dataset and a publishable scientific contribution.
          </p>

          <blockquote className="callout">
            "JinoX does not apply existing AI to oral health. It builds the scientific
            infrastructure (such as the datasets, models, and simulation tools) that the field
            currently lacks entirely."
          </blockquote>
        </section>

        {/* ========== SECTION 5: IMPACT ========== */}
        <section aria-labelledby="impact">
          <SectionHeader num="05" id="impact" title="Expected Impact" />

          <div className="metrics-wrapper">
            <table className="metrics">
              <caption className="sr-only">
                JinoX AI 18-month expected impact targets by domain
              </caption>
              <thead>
                <tr>
                  <th scope="col">Domain</th>
                  <th scope="col">Impact Area</th>
                  <th scope="col">18-Month Target</th>
                  <th scope="col">Category</th>
                </tr>
              </thead>
              <tbody>
                {IMPACT_METRICS.map((metric) => (
                  <tr key={metric.domain}>
                    <td>{metric.domain}</td>
                    <td>{metric.area}</td>
                    <td className="metric-target">{metric.target}</td>
                    <td className="metric-cat">{metric.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ========== SECTION 6: RESPONSIBLE AI ========== */}
        <section aria-labelledby="ethics">
          <SectionHeader num="06" id="ethics" title="Responsible AI & Ethics Framework" />

          {ETHICS_SECTIONS.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}

          {/* ========== VISION ========== */}
          <div className="vision">
            <div className="vision-eyebrow">Long-Term Vision</div>
            <div className="vision-title">
              "JinoX AI becomes the global intelligence layer for oral and craniofacial science:
              built in Africa, open to the world."
            </div>
            <p className="vision-subtitle">
              Future expansions include regenerative dentistry simulation, biomaterials
              discovery, integration with Kenya's broader digital health stack (SHA/SHIF), and
              cross-disciplinary linkage with microbiome and systemic disease research,
              positioning oral health as a window into whole-body health intelligence.
            </p>
          </div>
        </section>
      </main>

      {/* ====== FOOTER ====== */}
      <footer className="footer">
        <div>
          <div className="footer-brand">JinoX AI</div>
          <div className="footer-actions">
            <a
              href={MVP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Globe size={13} className="text-white" aria-hidden="true" />
              Live MVP App (jinox-v1.vercel.app)
              <ExternalLink size={11} aria-hidden="true" />
            </a>
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Medium Vision Article
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-meta">
          Google.org Impact Challenge: AI for Science
          <br />
          AI for Health &amp; Life Sciences · AI for Climate Resilience
          <br />
          Kenya · Open-Source · 2026
        </div>
      </footer>

      {/* ====== BACK TO TOP BUTTON ====== */}
      <button
        onClick={scrollToTop}
        className={`back-to-top-btn ${showStickyNav ? "visible" : ""}`}
        aria-label="Back to top"
        aria-hidden={!showStickyNav}
        type="button"
      >
        <ChevronUp size={20} aria-hidden="true" />
      </button>
    </>
  );
}
