/**
 * Signal Foundry service page: decisive editorial rail, service-specific evidence language,
 * locally fluent business systems copy, and a clear WhatsApp conversion path.
 */
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, MessageCircle, ShieldCheck, X } from "lucide-react";
import "../service-page.css";
import "../service-page-refinements.css";

type ServiceKey = "search" | "automation" | "security" | "intelligence";

const logoMark = "/manus-storage/bugdata-logo-mark_21968513.png";
const heroImage = "/manus-storage/bugdata-hero-foundry_43409685.jpg";
const workflowImage = "/manus-storage/bugdata-workflow-visual_280ba6f9.jpg";
const intelligenceImage = "/manus-storage/bugdata-intelligence-visual_12de098b.jpg";

const services: Record<ServiceKey, {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  message: string;
  image: string;
  imageAlt: string;
  focus: string;
  framing: string;
  signals: Array<{ title: string; copy: string }>;
  outcomes: string[];
  process: Array<{ title: string; copy: string }>;
  faqs: Array<{ question: string; answer: string }>;
  artifact: { label: string; title: string; note: string; fields: Array<{ label: string; value: string }> };
  operatingThesis: string;
  outcomeThesis: string;
  processThesis: string;
  contactThesis: string;
}> = {
  search: {
    slug: "/ai-search-seo",
    navLabel: "AI search & SEO",
    eyebrow: "Search systems / Zimbabwe",
    title: "Be present when serious buyers begin looking.",
    lead: "BugData builds search and authority systems that make your organisation easier to discover, easier to understand, and more credible when the right decision-makers compare their options.",
    metaTitle: "AI Search & SEO in Zimbabwe | BugData",
    metaDescription: "BugData builds practical AI search and SEO systems for Zimbabwean organisations that want stronger discovery, clearer authority, and more qualified enquiries.",
    message: "Hello BugData, I am interested in AI search and SEO. I would like to discuss improving our search visibility, local discovery, and qualified enquiries.",
    image: heroImage,
    imageAlt: "Business leader reviewing data and strategy in a dark executive setting",
    focus: "Search visibility, locally fluent content, and authority signals.",
    framing: "For organisations that know the right customers are searching but do not yet see a clear, trustworthy answer from the business.",
    signals: [
      { title: "Demand signal", copy: "Identify the questions, services, and locations that should create a direct path to your organisation." },
      { title: "Authority system", copy: "Build useful service pages, evidence-led articles, and practical proof that help people and search engines understand your expertise." },
      { title: "Conversion path", copy: "Turn attention into the next sensible step with clearer intent paths, WhatsApp prompts, and accountable page actions." },
    ],
    outcomes: ["A search structure tied to real services and audience questions.", "Locally relevant content priorities instead of generic keyword lists.", "A clearer route from discovery to enquiry."],
    process: [
      { title: "Map how demand arrives", copy: "We inspect existing visibility, audience language, and the places where people need a better answer." },
      { title: "Build the decision pages", copy: "We create the service, proof, and insight structure that gives buyers and search engines useful context." },
      { title: "Strengthen what earns trust", copy: "We refine internal links, technical signals, and page actions so visibility can compound." },
    ],
    faqs: [
      { question: "Is this only about keywords?", answer: "No. Useful SEO needs clear service positioning, helpful content, technical foundations, and an obvious next step for visitors." },
      { question: "Can BugData work with an existing website?", answer: "Yes. The starting point is a practical audit of what is already useful, what is unclear, and where a stronger search path can be built." },
    ],
    artifact: { label: "Intelligence artifact / Search demand map", title: "The evidence path behind discoverability.", note: "A concise view of where the right audience begins, what answer they need, and where the next action should happen.", fields: [{ label: "Intent", value: "Decision question" }, { label: "Proof", value: "Service page" }, { label: "Action", value: "Qualified enquiry" }] },
    operatingThesis: "Make the decision pages buyers and search engines can trust.",
    outcomeThesis: "More useful discovery. Stronger authority. Better enquiries.",
    processThesis: "A visibility sequence tied to how buyers actually decide.",
    contactThesis: "Make the next discovery path clearer.",
  },
  automation: {
    slug: "/ai-automation",
    navLabel: "AI automation",
    eyebrow: "Automation systems / Zimbabwe",
    title: "Turn repetitive work into dependable momentum.",
    lead: "BugData maps the manual loops that slow your team down, then designs responsible automation around the tools, handovers, and customer moments that matter most.",
    metaTitle: "AI Automation in Zimbabwe | BugData",
    metaDescription: "BugData designs practical AI automation systems for Zimbabwean organisations to reduce repetitive work, improve response time, and build reliable workflows.",
    message: "Hello BugData, I am interested in AI automation. I would like to discuss reducing repetitive work, improving response time, and building reliable workflows.",
    image: workflowImage,
    imageAlt: "Operational workflow desk with planning tools and technology materials",
    focus: "Manual loops, response time, handovers, and reliable operational flow.",
    framing: "For teams carrying too much repetitive work, inconsistent follow-up, or manual coordination between customer demand and delivery.",
    signals: [
      { title: "Friction map", copy: "Find the repeatable tasks, lost context, and delayed handovers that quietly consume attention every week." },
      { title: "Workflow blueprint", copy: "Prioritise a practical first system with clear ownership, inputs, checks, and an outcome worth measuring." },
      { title: "Responsible rollout", copy: "Introduce automation with human judgment, clear documentation, and safeguards for the work that should not be left to a machine." },
    ],
    outcomes: ["A visible list of the most valuable manual loops to improve.", "A documented first workflow before unnecessary tools are added.", "Clearer ownership and a more dependable customer response path."],
    process: [
      { title: "Observe the actual work", copy: "We start with the team’s lived workflow, not an automation template or a promise of replacing people." },
      { title: "Design the smallest useful system", copy: "The first build targets a repeatable point of friction where speed and consistency can improve together." },
      { title: "Document and refine", copy: "We create a usable operating path, then adjust it with the people who rely on it." },
    ],
    faqs: [
      { question: "Will automation replace our team?", answer: "The goal is to remove unnecessary repetition and create better handovers, so people can spend more time on judgment, relationships, and higher-value work." },
      { question: "Do we need a large software project first?", answer: "No. Good automation starts with a valuable workflow and the simplest suitable implementation, not a large technology programme." },
    ],
    artifact: { label: "Intelligence artifact / Workflow baseline", title: "The handover map before anything gets automated.", note: "A practical way to see what triggers the work, who owns the handover, and where judgment must remain human.", fields: [{ label: "Trigger", value: "Customer or team event" }, { label: "Handover", value: "Named owner" }, { label: "Check", value: "Human review" }] },
    operatingThesis: "Make the handover visible before you automate it.",
    outcomeThesis: "Less repetition. Clearer ownership. More dependable flow.",
    processThesis: "A workflow sequence built around real work—not tool theatre.",
    contactThesis: "Find the manual loop worth fixing first.",
  },
  security: {
    slug: "/digital-security",
    navLabel: "Digital security",
    eyebrow: "Security by design / Zimbabwe",
    title: "Grow with a digital foundation people can trust.",
    lead: "BugData helps growing organisations put practical safeguards around websites, email, access, data, and the workflows customers depend on—before a weak point becomes a business problem.",
    metaTitle: "Digital Security Services in Zimbabwe | BugData",
    metaDescription: "BugData provides practical digital security foundations for Zimbabwean organisations, including web, email, access, data, and operational safeguards.",
    message: "Hello BugData, I am interested in digital security. I would like to discuss strengthening our website, email, access, and customer data as we grow.",
    image: heroImage,
    imageAlt: "Secure business technology workspace in a dark executive setting",
    focus: "Access, continuity, data confidence, and resilient customer-facing systems.",
    framing: "For organisations adding more digital touchpoints without a clear view of the access, data, and continuity risks attached to them.",
    signals: [
      { title: "Exposure review", copy: "Establish a practical view of the web, email, access, device, and data surfaces that need attention first." },
      { title: "Security baseline", copy: "Set proportionate controls, clear ownership, and repeatable habits that strengthen the organisation without paralysing its work." },
      { title: "Continuity mindset", copy: "Improve how the business protects customer trust when systems, people, or vendors change." },
    ],
    outcomes: ["A visible security baseline tied to actual business systems.", "Clearer priorities for access, website, email, and data safeguards.", "A practical plan for reducing avoidable exposure as the business grows."],
    process: [
      { title: "See the operating surface", copy: "We translate technical exposure into the business systems and customer moments it could affect." },
      { title: "Prioritise proportionately", copy: "The aim is a sensible sequence of improvements based on operational risk, not a generic checklist." },
      { title: "Make safeguards usable", copy: "We help convert controls into day-to-day habits and documented ownership." },
    ],
    faqs: [
      { question: "Is this a full cybersecurity audit?", answer: "The first conversation clarifies the level of assurance and technical depth your organisation needs, then sets a practical scope around the systems that matter most." },
      { question: "Can this support a new website or automation project?", answer: "Yes. Security should be designed into new growth systems rather than added as a late-stage concern." },
    ],
    artifact: { label: "Intelligence artifact / Security baseline", title: "The operating surface behind business trust.", note: "A focused view of the systems, safeguards, and owners that influence digital continuity as the organisation grows.", fields: [{ label: "Asset", value: "Web, email, access" }, { label: "Control", value: "Proportionate safeguard" }, { label: "Owner", value: "Continuity role" }] },
    operatingThesis: "See the digital operating surface before it exposes you.",
    outcomeThesis: "Fewer blind spots. Clearer safeguards. Stronger continuity.",
    processThesis: "A practical security sequence shaped around business exposure.",
    contactThesis: "Strengthen the system customers already trust.",
  },
  intelligence: {
    slug: "/business-intelligence",
    navLabel: "Business intelligence",
    eyebrow: "Intelligence systems / Zimbabwe",
    title: "Turn public information into a decision-ready advantage.",
    lead: "BugData builds practical intelligence workflows that help organisations turn scattered public data, market signals, and operational information into concise briefs that support better decisions.",
    metaTitle: "Business Intelligence Services in Zimbabwe | BugData",
    metaDescription: "BugData designs practical business intelligence workflows for Zimbabwean organisations that need clearer market context, sourced research, and decision-ready briefs.",
    message: "Hello BugData, I am interested in business intelligence. I would like to discuss turning public information into clearer market and operating decisions.",
    image: intelligenceImage,
    imageAlt: "Abstract intelligence landscape with layered contours and brass data signals",
    focus: "Market context, sourced research, operational insight, and decision-ready briefs.",
    framing: "For leaders who have information everywhere but need a clearer, more trustworthy basis for deciding what to do next.",
    signals: [
      { title: "Decision question", copy: "Start with the choice that needs more clarity, rather than collecting information without a practical use." },
      { title: "Source workflow", copy: "Bring the right public sources, operating data, and assumptions into one transparent research path." },
      { title: "Action brief", copy: "Turn context into a concise, sourced brief that explains what changed, why it matters, and what deserves a closer look." },
    ],
    outcomes: ["A sharper question before research effort begins.", "A repeatable way to collect, check, and interpret useful information.", "Briefs that give decision-makers context without overwhelming them."],
    process: [
      { title: "Frame the decision", copy: "We define the question, the decision owner, and the evidence that would genuinely help." },
      { title: "Build the evidence path", copy: "We assemble a sourced, accountable workflow for gathering and checking relevant information." },
      { title: "Deliver the decision brief", copy: "The result is a clear operating artifact—not a pile of links or an opaque dashboard." },
    ],
    faqs: [
      { question: "Is this only for investors?", answer: "No. Any team making high-stakes market, customer, operational, or product decisions can benefit from a clearer intelligence workflow." },
      { question: "Can this use our internal information as well?", answer: "Yes. The first step is to define safe, useful source boundaries and how internal context should be handled." },
    ],
    artifact: { label: "Intelligence artifact / Decision brief", title: "The source path behind a better next move.", note: "A concise evidence structure that turns a decision question into transparent sources, context, and an action worth reviewing.", fields: [{ label: "Question", value: "Decision to make" }, { label: "Sources", value: "Checked evidence" }, { label: "Action", value: "Next move" }] },
    operatingThesis: "Frame the decision before you collect more information.",
    outcomeThesis: "Sharper questions. Better evidence. More confident action.",
    processThesis: "A research sequence designed for decision-makers, not dashboards.",
    contactThesis: "Turn a difficult decision into a clearer brief.",
  },
};

function upsertMeta(name: string, content: string) {
  let tag = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!tag) { tag = document.createElement("meta"); tag.name = name; document.head.appendChild(tag); }
  tag.content = content;
}

export default function ServicePage({ serviceKey }: { serviceKey: ServiceKey }) {
  const service = services[serviceKey];
  const [widgetOpen, setWidgetOpen] = useState(false);
  const relatedServices = (Object.keys(services) as ServiceKey[]).filter((key) => key !== serviceKey);

  useEffect(() => {
    document.title = service.metaTitle;
    upsertMeta("description", service.metaDescription);
    let canonical = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = `${window.location.origin}${service.slug}`;
    document.getElementById("bugdata-service-schema")?.remove();
    const schema = document.createElement("script");
    schema.id = "bugdata-service-schema";
    schema.type = "application/ld+json";
    schema.text = JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: `${service.navLabel} | BugData`, description: service.metaDescription, serviceType: service.navLabel, areaServed: { "@type": "Country", name: "Zimbabwe" }, provider: { "@type": "Organization", name: "BugData", url: "https://www.bugdata.co.zw" } });
    document.head.appendChild(schema);
    return () => schema.remove();
  }, [service]);

  const openWhatsApp = () => window.open(`https://wa.me/263782067259?text=${encodeURIComponent(service.message)}`, "_blank", "noopener,noreferrer");
  const scrollToContact = () => document.querySelector("#service-contact")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="service-page">
      <header className="service-header">
        <a className="brand-lockup" href="/" aria-label="BugData home"><img className="brand-mark" src={logoMark} alt="BugData signal mark" /><span className="brand-word">BUGDATA</span><span className="brand-sub">Growth systems / ZW</span></a>
        <nav className="service-nav" aria-label="Service navigation">
          <a href="/ai-search-seo">Search & SEO</a><a href="/ai-automation">Automation</a><a href="/digital-security">Security</a><a href="/business-intelligence">Intelligence</a>
        </nav>
        <button className="service-header-cta" onClick={openWhatsApp}>Talk on WhatsApp <ArrowUpRight size={15} /></button>
      </header>

      <main>
        <section className="service-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,15,26,.98) 0%, rgba(7,15,26,.87) 45%, rgba(7,15,26,.35) 100%), url(${service.image})` }}>
          <div className="service-rail" aria-hidden="true"><span>01</span><i /></div>
          <div className="service-hero-copy">
            <a className="service-back" href="/#systems"><ArrowLeft size={15} /> All growth systems</a>
            <p className="service-kicker"><span /> {service.eyebrow}</p>
            <h1>{service.title}</h1>
            <p className="service-lead">{service.lead}</p>
            <div className="service-hero-actions"><button className="service-primary" onClick={scrollToContact}>Start with a focused session <ArrowUpRight size={17} /></button><button className="service-text-action" onClick={openWhatsApp}>Discuss this service <MessageCircle size={16} /></button></div>
          </div>
          <aside className="service-focus-card"><span>System focus / Zimbabwe operating context</span><strong>{service.focus}</strong><p>{service.framing}</p></aside>
        </section>

        <section className="service-signal-section">
          <div className="service-section-head"><p className="section-overline"><span /> The operating layer</p><h2>{service.operatingThesis}</h2><p>Each engagement begins with a business signal, an accountable system change, and a clear way to judge whether the new path is working.</p></div>
          <div className="service-signal-grid">{service.signals.map((signal, index) => <article key={signal.title}><span>0{index + 1}</span><h3>{signal.title}</h3><p>{signal.copy}</p></article>)}</div>
          <aside className="service-artifact"><div><p>{service.artifact.label}</p><h3>{service.artifact.title}</h3><span>{service.artifact.note}</span></div><div className="artifact-fields">{service.artifact.fields.map((field, index) => <p key={field.label}><i>0{index + 1}</i><b>{field.label}</b><span>{field.value}</span></p>)}</div></aside>
        </section>

        <section className="service-outcomes-section">
          <div className="service-image-cell"><img src={serviceKey === "automation" ? heroImage : service.image} alt={service.imageAlt} /><span>Operating environment / Harare · Bulawayo · Zimbabwe</span></div>
          <div className="service-outcomes-copy"><p className="section-overline light"><span /> What good looks like</p><h2>{service.outcomeThesis}</h2><div className="service-outcome-list">{service.outcomes.map((outcome) => <p key={outcome}><Check size={17} /> {outcome}</p>)}</div><button className="service-text-action light-button" onClick={openWhatsApp}>Ask about {service.navLabel.toLowerCase()} <ArrowUpRight size={16} /></button></div>
        </section>

        <section className="service-process-section">
          <div className="service-process-head"><p className="section-overline"><span /> The BugData method</p><h2>{service.processThesis}</h2></div>
          <div className="service-process-list">{service.process.map((step, index) => <article key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div><ChevronRight size={19} /></article>)}</div>
        </section>

        <section className="service-faq-section"><div><p className="section-overline light"><span /> Useful context</p><h2>Questions worth asking before the work begins.</h2></div><div className="service-faqs">{service.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<ChevronRight size={18} /></summary><p>{faq.answer}</p></details>)}</div></section>

        <section id="service-contact" className="service-contact-section"><div><p className="section-overline"><span /> Start with the signal</p><h2>{service.contactThesis}</h2><p>We will use the first conversation to understand the current situation and identify the clearest useful next step.</p></div><div className="service-contact-card"><ShieldCheck size={24} /><span>Service context / {service.navLabel}</span><strong>Open a WhatsApp conversation with the right context already included.</strong><button onClick={openWhatsApp}>Discuss {service.navLabel} <ArrowUpRight size={17} /></button></div></section>

        <section className="service-related-section"><p className="section-overline"><span /> Explore the operating layer</p><div className="service-related-grid">{relatedServices.map((key) => <a href={services[key].slug} key={key}><span>Related system</span><h3>{services[key].navLabel}</h3><p>{services[key].focus}</p><ArrowUpRight size={19} /></a>)}</div></section>
      </main>

      <footer className="service-footer"><div className="footer-brand"><img src={logoMark} alt="" /><div><strong>BUGDATA</strong><span>Bridging ambition & the 21st-century economy.</span></div></div><div className="footer-links"><a href="mailto:bugdata.zw@gmail.com">bugdata.zw@gmail.com</a><a href="/">Home</a><span>© 2026 BugData Investments</span></div></footer>

      <aside className="service-whatsapp" aria-label="Instant WhatsApp contact">
        {widgetOpen && <div className="service-whatsapp-panel" role="dialog" aria-label={`Chat about ${service.navLabel}`}><div><span className="service-whatsapp-icon"><MessageCircle size={17} /></span><p><strong>Talk about {service.navLabel}</strong><small><i /> Typically replies during working hours</small></p><button onClick={() => setWidgetOpen(false)} aria-label="Close WhatsApp panel"><X size={16} /></button></div><p>{service.framing}</p><button onClick={openWhatsApp}>Open WhatsApp <ArrowUpRight size={16} /></button></div>}
        <button className="service-whatsapp-fab" onClick={() => setWidgetOpen((open) => !open)} aria-expanded={widgetOpen} aria-label={widgetOpen ? "Close WhatsApp chat" : `Chat about ${service.navLabel} on WhatsApp`}>{widgetOpen ? <X size={21} /> : <MessageCircle size={22} />}<span>WhatsApp</span></button>
      </aside>
    </div>
  );
}
