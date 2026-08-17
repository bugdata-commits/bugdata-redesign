/**
 * Signal Foundry design reminder: A high-trust editorial intelligence interface.
 * Deep ink, Signal Brass accents, asymmetric rails, evidence-first copy, and calm deliberate motion.
 */
import { FormEvent, useState } from "react";
import "../signal-refinements.css";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const logoMark = "/manus-storage/bugdata-logo-mark_21968513.png";
const heroImage = "/manus-storage/bugdata-hero-foundry_43409685.jpg";
const workflowImage = "/manus-storage/bugdata-workflow-visual_280ba6f9.jpg";
const intelligenceImage = "/manus-storage/bugdata-intelligence-visual_12de098b.jpg";

const navigation = [
  { label: "Systems", href: "#systems" },
  { label: "Method", href: "#method" },
  { label: "Evidence", href: "#evidence" },
  { label: "Intelligence", href: "#intelligence" },
];

const serviceContexts = {
  general: {
    label: "an AI growth system",
    shortLabel: "your next growth system",
    intent: "how BugData can make our business easier to find, faster to operate, and safer to scale",
    widgetCopy: "Tell us where the business feels slow, invisible, or exposed. We will help identify the system worth building first.",
  },
  search: {
    label: "AI search and SEO",
    shortLabel: "search and SEO",
    intent: "improving search visibility, local discovery, and qualified enquiries",
    widgetCopy: "You are exploring search and authority systems. Tell us what customers should be finding you for.",
  },
  automation: {
    label: "AI automation",
    shortLabel: "AI automation",
    intent: "removing repetitive work, improving response time, and building reliable workflows",
    widgetCopy: "You are exploring automation. Tell us which manual loop or slow handover is costing the team attention.",
  },
  security: {
    label: "digital security",
    shortLabel: "digital security",
    intent: "hardening our website, email, access, and customer data as we grow",
    widgetCopy: "You are exploring security by design. Tell us which digital asset or access risk needs attention first.",
  },
  intelligence: {
    label: "business intelligence",
    shortLabel: "business intelligence",
    intent: "turning public information into clearer market and operating decisions",
    widgetCopy: "You are exploring intelligence systems. Tell us what business or market decision needs a clearer evidence base.",
  },
} as const;

type ServiceContextKey = keyof typeof serviceContexts;

const pathways = [
  {
    index: "01",
    title: "Get found where decisions begin.",
    copy: "Search strategy, locally fluent content, and authority systems that help the right people discover your business.",
    lens: "Decision lens / demand signal, local intent, qualified enquiries",
    icon: Search,
    tag: "AI search + SEO",
    href: "/ai-search-seo",
  },
  {
    index: "02",
    title: "Turn repetitive work into momentum.",
    copy: "We map the friction in your business, then build practical automation around the tools your team already uses.",
    lens: "Decision lens / manual loops, response time, handover quality",
    icon: Bot,
    tag: "Automation systems",
    href: "/ai-automation",
  },
  {
    index: "03",
    title: "Scale without exposing the business.",
    copy: "Digital growth needs sound foundations. We harden access, websites, email, and customer data as the systems grow.",
    lens: "Decision lens / access control, continuity, data confidence",
    icon: ShieldCheck,
    tag: "Security by design",
    href: "/digital-security",
  },
];

const proofPoints = [
  { value: "+127%", label: "traffic reported in one 30-day SEO content sprint" },
  { value: "20h", label: "saved monthly through a focused AI workflow" },
  { value: "3×", label: "ranking lift reported after authority work" },
];

const routeOptions: Array<{ label: string; context: ServiceContextKey }> = [
  { label: "Find demand", context: "search" },
  { label: "Automate the work", context: "automation" },
  { label: "Secure the operation", context: "security" },
  { label: "Understand the market", context: "intelligence" },
];

const contextFromPath = (): ServiceContextKey => {
  if (typeof window === "undefined") return "general";
  const path = window.location.pathname.toLowerCase();
  if (path.includes("automation")) return "automation";
  if (path.includes("security") || path.includes("infosec")) return "security";
  if (path.includes("intelligence") || path.includes("market")) return "intelligence";
  if (path.includes("seo") || path.includes("search")) return "search";
  return "general";
};

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedPath, setSelectedPath] = useState("Find demand");
  const [submitted, setSubmitted] = useState(false);
  const [widgetOpen, setWidgetOpen] = useState(false);
  const [activeContext, setActiveContext] = useState<ServiceContextKey>(contextFromPath);
  const activeService = serviceContexts[activeContext];

  const scrollToAssessment = () => {
    setMobileOpen(false);
    document.querySelector("#assessment")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const startServiceJourney = (context: ServiceContextKey) => {
    setActiveContext(context);
    scrollToAssessment();
  };

  const openWhatsApp = (context: ServiceContextKey = activeContext) => {
    const service = serviceContexts[context];
    const viewedPage = window.location.pathname === "/" ? "the BugData AI Growth & Intelligence page" : window.location.pathname;
    const message = `Hello BugData, I am interested in ${service.label}. I am currently viewing ${viewedPage} and would like to discuss ${service.intent}.`;
    window.open(`https://wa.me/263782067259?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const company = String(form.get("company") || "");
    const challenge = String(form.get("challenge") || "");
    const message = `Hello BugData, I am ${name || "interested"}${company ? ` from ${company}` : ""}. I am interested in ${activeService.label}. The system I need help with is: ${challenge || activeService.intent}.`;
    setSubmitted(true);
    window.open(`https://wa.me/263782067259?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand-lockup" href="#top" aria-label="BugData home">
          <img className="brand-mark" src={logoMark} alt="BugData signal mark" />
          <span className="brand-word">BUGDATA</span>
          <span className="brand-sub">Growth systems / ZW</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button className="nav-cta desktop-cta" onClick={scrollToAssessment}>
          Start with the signal audit <ArrowUpRight size={15} strokeWidth={2.2} />
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {mobileOpen && (
          <div className="mobile-menu">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>
                <span>{item.label}</span><ChevronRight size={18} />
              </a>
            ))}
            <button className="nav-cta" onClick={scrollToAssessment}>
              Start with the signal audit <ArrowUpRight size={15} />
            </button>
          </div>
        )}
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-visual" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow light-eyebrow"><span className="signal-dot" /> Zimbabwe’s AI growth & intelligence partner</div>
            <h1 id="hero-heading">Build the systems that make <em>growth</em> easier to repeat.</h1>
            <p className="hero-copy">
              BugData combines search, automation, security, and business intelligence for organizations ready to become easier to find, faster to operate, and safer to scale.
            </p>
            <div className="hero-actions">
              <button className="primary-action" onClick={scrollToAssessment}>
                <span>Map my next growth system</span><ArrowUpRight size={18} />
              </button>
              <a className="text-action" href="#systems">
                Explore the operating layer <ArrowDownRight size={17} />
              </a>
            </div>
          </div>
          <aside className="hero-signal-card" aria-label="Current BugData system status">
            <div className="card-topline"><span className="live-pip" /> SYSTEM SIGNAL / LIVE <img src={logoMark} alt="" /></div>
            <div className="signal-list">
              <div><span>Search visibility</span><b>Mapped</b></div>
              <div><span>Lead follow-up</span><b>Automated</b></div>
              <div><span>Digital security</span><b>Reviewed</b></div>
            </div>
            <p>One operating layer. Four compounding capabilities.</p>
          </aside>
          <div className="hero-index" aria-hidden="true"><span>01</span><span>Signal first</span></div>
        </section>

        <section className="intro-band rail-section" data-section="01" aria-label="What BugData does">
          <div className="intro-rail"><span className="rail-number">01</span><span>What we build</span></div>
          <div className="intro-statement">
            <p className="eyebrow"><span className="signal-dot" /> More than another agency</p>
            <h2>We do not add more tools to your business. We make the <span>right systems</span> work together.</h2>
          </div>
          <div className="intro-note">
            <span className="note-line" />
            <p>Harare / Bulawayo / Zimbabwe-wide. Practical growth systems, built for the way work actually moves here.</p>
          </div>
        </section>

        <section id="systems" className="systems-section rail-section" data-section="02" aria-labelledby="systems-heading">
          <div className="section-heading-grid">
            <div>
              <p className="eyebrow"><span className="signal-dot" /> The operating layer</p>
              <h2 id="systems-heading">Three systems.<br />One compounding advantage.</h2>
            </div>
            <p className="section-aside">Each system can start independently. Together, they create a stronger path from attention to action to trusted growth.</p>
          </div>
          <div className="pathway-list">
            {pathways.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <article className="pathway-card" key={pathway.index}>
                  <div className="pathway-index">{pathway.index}</div>
                  <div className="pathway-icon"><Icon size={23} strokeWidth={1.6} /></div>
                  <div className="pathway-main">
                    <p className="pathway-tag">{pathway.tag}</p>
                    <h3>{pathway.title}</h3>
                    <p>{pathway.copy}</p>
                    <span className="evidence-lens">{pathway.lens}</span>
                  </div>
                  <a className="pathway-link" href={pathway.href} aria-label={`Explore ${pathway.title}`}>
                    <ArrowUpRight size={21} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section id="method" className="method-section rail-section" data-section="03" aria-labelledby="method-heading">
          <div className="method-visual-panel">
            <img src={workflowImage} alt="A desk with notes, technology, and workflow materials" />
            <div className="visual-caption"><span className="signal-dot" /> From signal to system / Zimbabwe operating context</div>
          </div>
          <div className="method-copy-panel">
            <p className="eyebrow"><span className="signal-dot" /> The BugData method</p>
            <h2 id="method-heading">Start with the friction that slows the business down.</h2>
            <p className="method-lede">Our AI Time Machine method begins with the work that steals the most attention, then builds a better path around it.</p>
            <div className="method-steps">
              <div><span>01</span><article><h3>Signal audit</h3><p>We identify the drop-offs, manual loops, search gaps, and security weak points holding the business back.</p></article></div>
              <div><span>02</span><article><h3>System blueprint</h3><p>You see the highest-value workflow first: what it changes, who owns it, and how it will be measured.</p></article></div>
              <div><span>03</span><article><h3>Compounding rollout</h3><p>We build, document, monitor, and refine the next system so progress keeps stacking.</p></article></div>
            </div>
            <button className="underlined-action" onClick={scrollToAssessment}>See what we would audit first <ArrowUpRight size={17} /></button>
          </div>
        </section>

        <section id="evidence" className="evidence-section rail-section" data-section="04" aria-labelledby="evidence-heading">
          <div className="evidence-head">
            <div>
              <p className="eyebrow light-eyebrow"><span className="signal-dot" /> Evidence, not noise</p>
              <h2 id="evidence-heading">A serious growth system should leave a visible trail.</h2>
            </div>
            <p>We frame every project around a baseline, a system change, and an outcome worth checking. The figures below are outcome signals from the current BugData operating model.</p>
            <img className="evidence-mark" src={logoMark} alt="BugData signal mark" />
          </div>
          <div className="proof-grid">
            {proofPoints.map((point, index) => (
              <article className="proof-card" key={point.value}>
                <span className="proof-index">0{index + 1}</span>
                <strong>{point.value}</strong>
                <p>{point.label}</p>
                <span className="proof-rule" />
                <small>Measured progress / context matters</small>
              </article>
            ))}
          </div>
          <div className="evidence-foot"><span>Need to see the numbers behind the work?</span><button onClick={scrollToAssessment}>Request an evidence-led assessment <ArrowUpRight size={16} /></button></div>
        </section>

        <section id="intelligence" className="intelligence-section rail-section" data-section="05" aria-labelledby="intelligence-heading">
          <div className="intelligence-copy">
            <p className="eyebrow"><span className="signal-dot" /> BugData intelligence</p>
            <h2 id="intelligence-heading">Make public information more useful to the people making decisions.</h2>
            <p>Beyond automation and growth, BugData is building a practical intelligence layer for Zimbabwean organizations: clear explainers, local operating insight, and sourced research workflows that turn information into a decision-ready brief.</p>
            <div className="intelligence-features">
              <span><Check size={15} /> Business intelligence briefings</span>
              <span><Check size={15} /> Responsible AI playbooks</span>
              <span><Check size={15} /> Market-data workflow design</span>
            </div>
            <a className="primary-action dark-action" href="/business-intelligence">
              <span>Ask about intelligence systems</span><ChartNoAxesCombined size={18} />
            </a>
          </div>
          <div className="intelligence-art">
            <img src={intelligenceImage} alt="Abstract topographic intelligence landscape with brass signal lines" />
            <div className="intel-stat"><span>Signal</span><b>Clarity<br />before action.</b></div>
          </div>
        </section>

        <section className="route-section rail-section" data-section="06" aria-labelledby="route-heading">
          <div className="route-heading"><p className="eyebrow"><span className="signal-dot" /> Choose your starting point</p><h2 id="route-heading">What needs to work better first?</h2></div>
          <div className="route-options" role="list">
            {routeOptions.map((option, index) => (
              <button
                key={option.label}
                onClick={() => { setSelectedPath(option.label); setActiveContext(option.context); }}
                className={selectedPath === option.label ? "route-option active" : "route-option"}
                role="listitem"
              >
                <span>0{index + 1}</span><strong>{option.label}</strong><ArrowUpRight size={19} />
              </button>
            ))}
          </div>
          <div className="route-result">
            <Sparkles size={18} />
            <p><b>{selectedPath}</b> is a good place to start. Decision note: we map the business signal, existing tools, and clearest next system before recommending work.</p>
            <button onClick={scrollToAssessment}>Start here <ChevronRight size={16} /></button>
          </div>
        </section>

        <section id="assessment" className="assessment-section rail-section" data-section="07" aria-labelledby="assessment-heading">
          <div className="assessment-copy">
            <p className="eyebrow light-eyebrow"><span className="signal-dot" /> 30-minute working session</p>
            <h2 id="assessment-heading">Leave with a clearer next move than you arrived with.</h2>
            <p>Tell us where the business feels slow, invisible, or exposed. We will use the session to identify the system worth building first.</p>
            <div className="contact-quick">
              <a href="tel:+263782067259">+263 782 067 259</a>
              <span>Harare & Bulawayo / Serving Zimbabwe</span>
            </div>
          </div>
          <form className="assessment-form" onSubmit={handleSubmit}>
            <label>
              <span>Your name</span>
              <input required name="name" placeholder="How should we address you?" />
            </label>
            <label>
              <span>Business or organization</span>
              <input name="company" placeholder="Where does the work happen?" />
            </label>
            <label>
              <span>What needs to work better?</span>
              <textarea required name="challenge" rows={4} placeholder="For example: we lose enquiries on WhatsApp, our website is invisible, or reporting takes too long." />
            </label>
            <button className="form-submit" type="submit">Open the WhatsApp assessment <ArrowUpRight size={18} /></button>
            {submitted && <p className="form-confirmation">Your WhatsApp assessment message is ready to send. We will use it to prepare for the conversation.</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <img src={logoMark} alt="" />
          <div><strong>BUGDATA</strong><span>Bridging ambition & the 21st-century economy.</span></div>
        </div>
        <div className="footer-links">
          <a href="mailto:bugdata.zw@gmail.com">bugdata.zw@gmail.com</a>
          <a href="https://www.bugdata.co.zw" target="_blank" rel="noreferrer">bugdata.co.zw</a>
          <span>© 2026 BugData Investments</span>
        </div>
      </footer>

      <aside className={widgetOpen ? "whatsapp-widget is-open" : "whatsapp-widget"} aria-label="Instant WhatsApp contact">
        {widgetOpen && (
          <div className="whatsapp-panel" role="dialog" aria-label="Chat with BugData on WhatsApp">
            <div className="whatsapp-panel-head">
              <div className="whatsapp-mini-mark"><MessageCircle size={17} strokeWidth={2.1} /></div>
              <div><strong>Talk about {activeService.shortLabel}</strong><span><i /> Typically replies during working hours</span></div>
              <button className="whatsapp-close" onClick={() => setWidgetOpen(false)} aria-label="Close WhatsApp chat panel"><X size={16} /></button>
            </div>
            <p>{activeService.widgetCopy}</p>
            <button className="whatsapp-open" onClick={() => openWhatsApp()}>Discuss {activeService.shortLabel} <ArrowUpRight size={16} /></button>
          </div>
        )}
        <button
          className="whatsapp-fab"
          onClick={() => setWidgetOpen((open) => !open)}
          aria-label={widgetOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
          aria-expanded={widgetOpen}
        >
          {widgetOpen ? <X size={21} /> : <MessageCircle size={22} strokeWidth={2.1} />}
          <span>WhatsApp</span>
        </button>
      </aside>
    </div>
  );
}
