"use client";

import React, { useEffect, useRef, useState } from "react";

/* ─────────────────────────── DATA ─────────────────────────── */

const HERO_STATS = [
  { value: 649, suffix: "", label: "Total Registrations" },
  { value: 364, suffix: "", label: "Unique Registrants" },
  { value: 129, suffix: "", label: "Participated Online" },
  { value: 91, suffix: "", label: "Survey Submissions" },
];

const JURISDICTION_INTEREST = [
  { flag: "🏝", label: "Caribbean / Grenada — Citizenship", pct: 44 },
  { flag: "🇲🇹", label: "Malta — Residency & Citizenship", pct: 42 },
  { flag: "🇵🇹", label: "Portugal — Golden Visa", pct: 39 },
  { flag: "🇬🇷", label: "Greece — Real Estate & Residency", pct: 39 },
  { flag: "🇺🇸", label: "US Green Card (EB-5)", pct: 24 },
  { flag: "🇦🇪", label: "Dubai / UAE — Residency", pct: 22 },
];

const FINANCIAL_READINESS = [
  { label: "Planning a Budget", pct: 59, sub: "Liquid capital, active due diligence on allocation", dark: true },
  { label: "Exploring Options", pct: 27, sub: "Watching the macro, setting milestones first", dark: false },
  { label: "Ready to Invest", pct: 11, sub: "Trigger-ready, seeking the right framework", dark: false },
];

const INCOME_BRACKETS = [
  { label: "$150K – $300K", pct: 84, sub: "Dominant income segment — budget-ready for residency, incorporation and tax structuring", bg: "#fff7ed", border: "#fed7aa", accent: "#ea580c" },
  { label: "$300K – $500K", pct: 10, sub: "Ultra-high income with appetite for European CBI programs and structured tax exits", bg: "#eff6ff", border: "#bfdbfe", accent: "#1d4ed8" },
  { label: "$500K – $1M+", pct: 6, sub: "Prime targets for Malta ENI, Grenada CBI, and premium citizenship-by-investment programs", bg: "#f0fdf4", border: "#bbf7d0", accent: "#16a34a" },
];

const FINANCIAL_POWDER = [
  { pct: "2%", desc: "Capital fully allocated — escrow / structure prepared, immediate deployment" },
  { pct: "13%", desc: "Capital-ready (invested + allocated) — the direct deal-conversion segment for partners" },
  { pct: "87%", desc: "Pre-committed to the post-summit content bundle — the strongest consensus in the dataset" },
];

const LEAD_TIERS = [
  { tier: "Hot", range: "Score 49+", pct: 16, note: "Trigger-ready — route to partners immediately", bg: "#fff7ed", border: "#fed7aa", accent: "#ea580c" },
  { tier: "Warm", range: "Score 36–48", pct: 29, note: "Engaged and actively budgeting", bg: "#fefce8", border: "#fde047", accent: "#b45309" },
  { tier: "Qualified", range: "Score 25–35", pct: 33, note: "Real intent, longer decision fuse", bg: "#eff6ff", border: "#bfdbfe", accent: "#1d4ed8" },
  { tier: "Nurture", range: "Score <25", pct: 22, note: "Early-stage — feed the education engine", bg: "#f9fafb", border: "#e5e7eb", accent: "#6b7280" },
];

const PRIORITY_NEEDS = [
  { flag: "✈️", label: "Relocation / 2nd residency / citizenship", pct: 58 },
  { flag: "💻", label: "Building & scaling a borderless business", pct: 51 },
  { flag: "🧾", label: "Offshore strategies — legal tax minimization", pct: 35 },
  { flag: "💵", label: "Tax optimization & entity structuring", pct: 33 },
  { flag: "🏠", label: "Real estate investment — PT / GR / LATAM", pct: 29 },
  { flag: "🛡", label: "Health, mobility & family safety net", pct: 20 },
];

const TIMELINE = [
  { label: "Exploring options — 9 to 12 months", pct: 52, tag: "Top of funnel" },
  { label: "Not ready — still tracking the market", pct: 14, tag: "Top of funnel" },
  { label: "Planning — 6 to 9 months", pct: 12, tag: "Mid funnel" },
  { label: "Ready to move — 3 to 6 months", pct: 12, tag: "Bottom funnel" },
  { label: "Fully mobile / already in process", pct: 10, tag: "Bottom funnel" },
];

const DEEP_DIVES = [
  {
    flag: "🏝", name: "Caribbean / Grenada", n: "44%", split: "US-dominant — passport hedge",
    outbound: "97% outbound (US holders)", ready: "36% near-term ready",
    play: "#1 jurisdiction at 44%. American Plan-B crowd — speed-to-passport (3–6 months) plus E-2 treaty route back into the US. Lead with dual-purpose positioning.",
  },
  {
    flag: "🇲🇹", name: "Malta", n: "42%", split: "15 US · 23 non-US",
    outbound: "82% outbound", ready: "37% near-term ready",
    play: "Premium European track. More citizenship-serious than Portugal's real-estate browsers. Route the move-ready subset to partners immediately.",
  },
  {
    flag: "🇵🇹", name: "Portugal", n: "39%", split: "14 US · 21 non-US",
    outbound: "83% outbound", ready: "29% near-term ready",
    play: "The broad-appeal anchor. Widest top-of-funnel pull with longest decision fuse. Pair with real-estate ROI content.",
  },
  {
    flag: "🇺🇸", name: "US Residency (EB-5 / E-2)", n: "24%", split: "21 of 22 non-US nationals",
    outbound: "82% inbound-focused", ready: "4 ready in 3–6 months",
    play: "Near-entirely foreign inbound engine. ⏰ I-526 deadline Sep 30, 2026 — 4 respondents move-ready now. Separate funnel, separate copy, EB-5 specialists only.",
  },
];

const INCORPORATION = [
  { flag: "🇸🇬", label: "Singapore", pct: 29, note: "Tier-1 reputation, territorial tax, strong banking" },
  { flag: "🇪🇪", label: "Estonia (e-Residency)", pct: 27, note: "Digital-first, 0% on undistributed profits" },
  { flag: "🇲🇹", label: "Malta", pct: 23, note: "EU access, effective 5% corporate rate via refunds" },
  { flag: "🇺🇸", label: "US LLC", pct: 23, note: "Pass-through taxation, US market credibility, widely used by non-resident founders" },
  { flag: "🇦🇪", label: "UAE", pct: 21, note: "0% personal income tax, MENA gateway" },
];

const ROLES = [
  { flag: "👑", label: "Founders, Owners & C-Suite", pct: 55, note: "CEO, Owner, Founder, Partner, MD, President" },
  { flag: "⚖️", label: "Advisors, Legal & Business Dev", pct: 15, note: "Attorney, Investment Advisor, BD" },
  { flag: "🏥", label: "Healthcare, Education & Specialists", pct: 11, note: "Medical Director, Professor, Therapist" },
  { flag: "💻", label: "Tech & Engineering", pct: 8, note: "Developer, SDET, Project Engineer, PM" },
  { flag: "🧩", label: "Other", pct: 11, note: "Manager, retired, reinventing" },
];

const INDUSTRIES = [
  {
    flag: "📊", label: "Professional Services, Legal & Finance", pct: 35,
    color: "#eef2ff", border: "#c7d2fe",
    tags: ["Management Consulting", "Immigration Law", "Corporate Legal", "Tax Advisory", "Investment Banking", "Financial Planning", "Marketing & PR", "International Trade"],
  },
  {
    flag: "✈️", label: "Hospitality, Travel, Education & Creative", pct: 26,
    color: "#fdf4ff", border: "#e9d5ff",
    tags: ["Tourism & Hospitality", "EdTech Platforms", "Events & Conferences", "Journalism & Media", "Charter & Aviation", "Language Schools", "Online Courses"],
  },
  {
    flag: "💻", label: "Tech, Engineering & Software", pct: 19,
    color: "#f0fdf4", border: "#bbf7d0",
    tags: ["Software Development", "IT Infrastructure", "AI & Automation", "Crypto / Web3", "Robotics", "Product Management", "DevOps & Cloud"],
  },
  {
    flag: "🏠", label: "Real Estate, Property & Construction", pct: 14,
    color: "#fff7ed", border: "#fed7aa",
    tags: ["Property Development", "Commercial Real Estate", "Construction Management", "PropTech", "Golden Visa Projects", "LATAM & EU Markets"],
  },
  {
    flag: "🏥", label: "Healthcare & Wellness", pct: 5,
    color: "#fff1f2", border: "#fecdd3",
    tags: ["Medical Practice", "Mental Health", "Wellness & Coaching", "MedTech", "Cardiology", "Healthcare Admin"],
  },
];

const KEY_FINDINGS = [
  { n: "01", lead: "Two audiences, one stage — two separate playbooks.", body: "40% of Americans quietly building a Plan-B abroad (Caribbean leads at 44%, then Malta, Portugal, Greece), and a near-entirely foreign 24% racing into the US via EB-5 before Sep 2026. Do not blend the messaging." },
  { n: "02", lead: "Sell a roadmap, not a close.", body: "66% are 9 to 12 months out and budgeting. Nurture wins at volume; reserve a hot tier of ~31 respondents for immediate partner hand-off." },
  { n: "03", lead: "Pair passport with business structure.", body: "58% want residency. 51% want borderless-business help. The winning hook does both in one sentence." },
  { n: "04", lead: "Teach the cost before the pitch.", body: "Only 13% are capital-ready. This audience needs 'what does it actually cost' content before any partner offer lands." },
  { n: "05", lead: "The 82 / 18 ratio is the business model.", body: "82% are demand-side end-clients. 18% are supply. Capture that cleanly and route the 18% to the partner conversation — not the lead pool." },
  { n: "06", lead: "87% pre-committed to the content bundle.", body: "The strongest single consensus in the dataset — a clear green light for the post-summit playbook and intelligence product." },
];

const SUMMITS = [
  { when: "28–29 Jun 2026", title: "🇺🇸 EB-5 Invest in USA Edition", desc: "This report. EB-5 investment immigration, outbound structuring, cross-border diversification." },
  { when: "August 2026", title: "🇲🇹 Malta Edition", desc: "Malta residency & citizenship, EU golden visa programs, European jurisdictional structuring." },
  { when: "October 2026", title: "🇺🇸 USA Inbound & Outbound Edition", desc: "Dual-track format: US market entry (EB-5/E-2) for global founders + US outbound mobility for Americans going global." },
];

const METHODOLOGY = [
  { label: "Event", value: "Freedom Business Summit 2026 — USA Edition" },
  { label: "Format", value: "Virtual · 2 days · June 28–29, 2026" },
  { label: "Data sources", value: "FBS post-event intent survey + Global Mobility Score Index (GMSI) assessment — both completed as part of the same attendee funnel" },
];

const DEMOGRAPHICS = [
  { flag: "🌍", label: "Non-US citizens", pct: "60%" },
  { flag: "🇺🇸", label: "US citizens outside the US", pct: "40%" },
  { flag: "🏠", label: "Non-US: living in US", pct: "60%" },
  { flag: "🇺🇸", label: "US citizens based inside the US", pct: "75%" },
  { flag: "👨‍👩‍👧", label: "Planning to relocate with family", pct: "52%" },
  { flag: "📋", label: "No second residency yet", pct: "43%" },
  { flag: "🌐", label: "Already hold multiple passports", pct: "21%" },
  { flag: "🏠", label: "No offshore setup — single jurisdiction", pct: "55%" },
  { flag: "📍", label: "Active in only one country", pct: "49%" },
];

const MOBILITY_STAGES = [
  { range: "1–15", icon: "🔍", name: "Explorer", desc: "Curious and learning the fundamentals", bandColor: "#d1d5db" },
  { range: "16–22", icon: "🚀", name: "Starter", desc: "Testing options, not yet optimized", bandColor: "#fde047" },
  { range: "23–29", icon: "♟", name: "Strategist", desc: "Borderless operations, multiple residencies", bandColor: "#86efac" },
  { range: "30+", icon: "🌐", name: "Global", desc: "Location diversified, future-ready", bandColor: "#22c55e" },
];

const SCORING_DIMS = [
  { label: "Timeline urgency", weight: "High weight", desc: "Time to move: immediate through 12+ months out", bg: "#fff7ed", border: "#fed7aa", accent: "#ea580c" },
  { label: "Financial readiness", weight: "High weight", desc: "Capital stage: fully allocated through early planning", bg: "#fefce8", border: "#fde047", accent: "#b45309" },
  { label: "Jurisdiction specificity", weight: "Medium weight", desc: "Named 1+ specific program vs. general interest only", bg: "#eff6ff", border: "#bfdbfe", accent: "#1d4ed8" },
  { label: "Engagement intent", weight: "Medium weight", desc: "Post-summit commitment: playbook, sessions, partner intro", bg: "#f0fdf4", border: "#bbf7d0", accent: "#16a34a" },
  { label: "Profile match", weight: "Standard weight", desc: "Role and income relative to minimum program thresholds", bg: "#f9fafb", border: "#e5e7eb", accent: "#6b7280" },
];

const MARKET_CONTEXT = [
  { icon: "📈", title: "Record Outbound Mobility Demand", desc: "US citizenship renunciations and second-residency applications hit generational highs in 2023–24. Tax complexity, geopolitical hedging and lifestyle arbitrage are compounding — this audience is not a trend, it is a structural shift." },
  { icon: "🏰", title: "European Programs in Transition", desc: "Portugal ended its real-estate golden visa route. Greece caps remain open. Malta ENI stays selective and premium. The window is real and finite — urgency is structural, not manufactured. Partners who own the audience now own the conversion window." },
  { icon: "🌴", title: "Caribbean Acceleration", desc: "Caribbean/Grenada overtakes Europe as the #1 requested jurisdiction at 44% of respondents. 3–6 month passport timelines plus E-2 treaty routes make it the fastest-moving segment — and the top pick for the American Plan-B crowd." },
  { icon: "🇺🇸", title: "The Inbound Engine (EB-5 / E-2)", desc: "26% of FBS respondents are foreign nationals seeking US entry via investor visas. This segment has decoupled from the outbound flow — it needs its own funnel, separate messaging, and partners who specialise in US immigration, not global mobility." },
];

const DATA_ROOM_ITEMS = [
  { icon: "📊", title: "Full Anonymised Dataset", desc: "91 scored records as CSV and Airtable. Lead score, tier, jurisdiction interest, timeline, role and financial readiness — every field included." },
  { icon: "📍", title: "Jurisdiction Sub-Reports", desc: "Malta, Portugal, Caribbean and EB-5 segments as standalone PDFs, split by mobility direction, near-term readiness and lead tier." },
  { icon: "🧮", title: "Scoring Methodology Doc", desc: "Full 0–73 model: dimension weights, tier thresholds and how to prioritise the hot-tier hand-off list for immediate partner outreach." },
  { icon: "🤝", title: "Partner Routing Guide", desc: "Recommended partner–audience alignment by jurisdiction, role and budget stage. Who to call, which product to lead with, and what objections to pre-empt." },
  { icon: "📬", title: "Post-Summit Playbook Bundle", desc: "87% pre-committed to this bundle. Access to the intelligence product participants were promised — position your offer inside the follow-up sequence." },
  { icon: "🔄", title: "Next Edition Preview", desc: "Caribbean Edition (Sep 2026) early registration profile — advance visibility into incoming audience composition before the event runs." },
];

/* ─────────────────────────── HOOKS ─────────────────────────── */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function CountUp({ value, suffix = "", duration = 1200 }) {
  const [ref, seen] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setN(value); return; }
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Bar({ flag, label, pct, max = 100, note }) {
  const [ref, seen] = useInView(0.2);
  return (
    <div className="bar-row" ref={ref}>
      <div className="bar-top">
        <span className="bar-name">{flag && <span className="bar-flag">{flag}</span>}{label}</span>
        <span className="bar-pct">{pct}%</span>
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: seen ? `${(pct / max) * 100}%` : "0%", transition: "width 1.1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
      {note && <div className="bar-note">{note}</div>}
    </div>
  );
}

function Takeaway({ children }) {
  return (
    <div className="kt">
      <div className="kt-icon">💡</div>
      <div>
        <div className="kt-label">Key Takeaway</div>
        <div className="kt-text">{children}</div>
      </div>
    </div>
  );
}

function IntentBar({ rank, flag, label, pct, max }) {
  const [ref, seen] = useInView(0.2);
  const widthPct = (pct / max) * 100;
  const isTop = rank <= 2;
  return (
    <div className={"ibar" + (isTop ? " ibar--top" : "")} ref={ref}>
      <div className="ibar-meta">
        <span className="ibar-rank">#{rank}</span>
        <span className="ibar-flag">{flag}</span>
        <span className="ibar-label">{label}</span>
        <span className="ibar-pct">{pct}%</span>
      </div>
      <div className="ibar-track">
        <div className="ibar-fill" style={{ width: seen ? `${widthPct}%` : "0%", transition: "width 1.1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
}

function SBar({ value, emoji, label, sub, dark }) {
  const [ref, seen] = useInView(0.2);
  return (
    <div className={"sbar" + (dark ? " sbar--dark" : "")} ref={ref}>
      <div className="sbar-top">
        <span className="sbar-emoji">{emoji}</span>
        <span className="sbar-label">{label}</span>
        <span className="sbar-num"><CountUp value={value} suffix="%" /></span>
      </div>
      <div className="sbar-track">
        <div className="sbar-fill" style={{ width: seen ? `${value}%` : "0%", transition: "width 1.1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
      {sub && <div className="sbar-sub">{sub}</div>}
    </div>
  );
}

function ConsensusViz() {
  const [ref, seen] = useInView(0.2);
  return (
    <div className="cv-wrap" ref={ref}>
      <div className="cv-left">
        <div className="cv-emoji">📚</div>
        <div className="cv-label">Pre-committed to post-summit playbooks</div>
        <div className="cv-num"><CountUp value={87} suffix="%" /></div>
        <div className="cv-sub">The single strongest consensus signal in the entire dataset — a clear green light for the post-summit playbook and intelligence product.</div>
      </div>
      <div className="cv-grid">
        {Array.from({length: 100}, (_, i) => (
          <div key={i}
            className={"cv-dot" + (seen && i < 87 ? " cv-dot--on" : "")}
            style={seen && i < 87 ? {transitionDelay: `${i * 8}ms`} : undefined}
          />
        ))}
      </div>
    </div>
  );
}

function IndCard({ flag, label, pct, tags, color, border }) {
  const [ref, seen] = useInView(0.15);
  return (
    <div className={"ind-card" + (seen ? " ind-card--in" : "")} ref={ref} style={{ "--ind-color": color, "--ind-border": border }}>
      <div className="ind-card-head">
        <div className="ind-card-left">
          <span className="ind-card-emoji">{flag}</span>
          <span className="ind-card-name">{label}</span>
        </div>
        <div className="ind-card-pct">{pct}%</div>
      </div>
      <div className="ind-bar-track">
        <div className="ind-bar-fill" style={{ width: seen ? `${pct}%` : "0%", transition: "width 1.1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
      <div className="ind-tags">
        {tags.map((t) => <span key={t} className="ind-tag">{t}</span>)}
      </div>
    </div>
  );
}

function Sec({ id, num, badge, title, lead, children, shaded }) {
  const [ref, seen] = useInView(0.05);
  return (
    <section id={id} ref={ref} className={"sec" + (shaded ? " sec--shaded" : "") + (seen ? " sec--in" : "")}>
      <div className="sec-inner">
        <div className="sec-meta">
          {num && <span className="sec-num">{num}</span>}
          {badge && <span className="sec-badge">{badge}</span>}
        </div>
        {title && <h2>{title}</h2>}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/* ─────────────────────────── PAGE ─────────────────────────── */

export default function FBSPartnerReport() {
  return (
    <div className="root">
      <style>{CSS}</style>

      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <a href="#top" className="nav-logo">Freedom Business Summit</a>
          <a href="mailto:denis@fsummit.net" className="btn-nav">Partner with us</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-badges">
            <span className="hero-badge green">
              <span className="hero-dot pulse" />
              Virtual Event · 28–29 June 2026
            </span>
            <span className="hero-badge">Post-Event Analytics Report</span>
            <span className="hero-badge edition">🏅 2nd Edition</span>
          </div>
          <h3 className="hero-eyebrow">Freedom Business Summit 2026</h3>
          <h1>America Mobility Edition <span className="flag-lg">🇺🇸</span></h1>
          <h4 className="hero-tagline">Data-Driven Partner Intelligence</h4>
          <div className="hero-desc-wrap">
            <p className="hero-desc-1">Real audience data, intent signals, and partner opportunity summary from the <strong>2nd edition</strong> of the USA virtual summit — our second US Mobility event, following the March 2026 edition.</p>
            <p className="hero-desc-2">Built for immigration firms, CBI agents, and relocation partners. Every data point reflects real engagement from people actively planning their global mobility move.</p>
          </div>
          <div className="hero-cta">
            <a href="mailto:denis@fsummit.net" className="btn-accent">Partner with us →</a>
            <a href="#summary" className="btn-primary">Explore the Report</a>
          </div>
          <div className="hero-stats">
            {HERO_STATS.map((s, i) => (
              <React.Fragment key={s.label}>
                {i > 0 && <div className="hs-div" />}
                <div className="hs-item">
                  <div className="hs-num"><CountUp value={s.value} suffix={s.suffix} /></div>
                  <div className="hs-lbl">{s.label}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ── 00 REPORT SUMMARY ── */}
      <Sec id="overview" num="00" badge="📋 Report Summary"
        title="What This Report Covers"
        lead="Post-event intelligence from the Freedom Business Summit 2026 — USA Edition. 649 total registrations · 364 unique attendees · 129 participated online · 91 completed intent surveys, scored and tiered for partner routing.">
        <div className="overview-banner">
          <div className="ob-item">
            <div className="ob-num">649</div>
            <div className="ob-lbl">📋 Total Registrations</div>
          </div>
          <div className="ob-div" />
          <div className="ob-item">
            <div className="ob-num">364</div>
            <div className="ob-lbl">👥 Unique Registrants</div>
          </div>
          <div className="ob-div" />
          <div className="ob-item">
            <div className="ob-num">129</div>
            <div className="ob-lbl">💻 Participated Online</div>
          </div>
          <div className="ob-div" />
          <div className="ob-item">
            <div className="ob-num">91</div>
            <div className="ob-lbl">📝 Survey Submissions</div>
          </div>
          <div className="ob-div" />
          <div className="ob-item">
            <div className="ob-num">2</div>
            <div className="ob-lbl">📅 Event Days</div>
          </div>
        </div>
        <div className="overview-highlights">
          <div className="oh-card">
            <div className="oh-icon">🎯</div>
            <div className="oh-title">Pre-Qualified Cohort</div>
            <div className="oh-text">Every respondent completed a full intent survey. No raw registrations — only people who actively shared their goals, budget stage, and jurisdiction preferences.</div>
          </div>
          <div className="oh-card">
            <div className="oh-icon">📊</div>
            <div className="oh-title">Scored & Tiered</div>
            <div className="oh-text">Each submission carries a 0–73 lead score. Hot (49+), Warm (36–48), Qualified (25–35), and Nurture (&lt;25) tiers are ready for partner routing on day one.</div>
          </div>
          <div className="oh-card">
            <div className="oh-icon">🤝</div>
            <div className="oh-title">Partner Intelligence</div>
            <div className="oh-text">Built for immigration firms, CBI agents, and structuring specialists. Every section maps data directly to partner opportunity — with a recommended play for each segment.</div>
          </div>
        </div>
      </Sec>

      <div className="divider" />

      {/* ── 01 EXECUTIVE SUMMARY ── */}
      <Sec id="summary" num="01" badge="📋 Executive Summary" shaded
        title="Big Picture"
        lead="Pre-qualified, scored, and tiered. Every data point in this report comes from a structured intent survey completed at the June 2026 event — not a raw registration list.">
        <div className="exec-visual">
          {/* Profile chips */}
          <div className="ep-row">
            <div className="ep-chip">
              <span className="ep-emoji">👑</span>
              <div className="ep-body">
                <span className="ep-stat">55%</span>
                <span className="ep-lbl">Founders, owners & C-suite</span>
              </div>
            </div>
            <div className="ep-chip">
              <span className="ep-emoji">💵</span>
              <div className="ep-body">
                <span className="ep-stat">$150K–$300K</span>
                <span className="ep-lbl">Dominant income bracket</span>
              </div>
            </div>
            <div className="ep-chip">
              <span className="ep-emoji">⏱</span>
              <div className="ep-body">
                <span className="ep-stat">9–12 months</span>
                <span className="ep-lbl">Median time to action</span>
              </div>
            </div>
            <div className="ep-chip">
              <span className="ep-emoji">✈️</span>
              <div className="ep-body">
                <span className="ep-stat">2nd residency</span>
                <span className="ep-lbl">Top stated priority — 58%</span>
              </div>
            </div>
          </div>
          {/* Direction split */}
          <div className="exec-split">
            <div className="es-bar">
              <div className="es-seg es-seg--out" style={{width:"74%"}} />
              <div className="es-seg es-seg--in" style={{width:"26%"}} />
            </div>
            <div className="es-cards">
              <div className="es-card">
                <div className="es-pct">74%</div>
                <div className="es-title">🌍 Outbound — Global Mobility</div>
                <div className="es-desc">40% US citizens + 60% non-US nationals — all building second residencies and passports. Caribbean/Grenada leads at 44%, Malta 42%, Portugal & Greece at 39%. The American Plan-B is real.</div>
                <div className="es-note">97% of US attendees are going outbound</div>
              </div>
              <div className="es-card es-card--right">
                <div className="es-pct es-pct--dim">26%</div>
                <div className="es-title">🇺🇸 Inbound — US Entry</div>
                <div className="es-desc">Almost entirely foreign nationals pursuing EB-5 or E-2 treaty investor visas. Requires a completely separate funnel, messaging, and dedicated partners.</div>
                <div className="es-note">95% are non-US nationals</div>
              </div>
            </div>
          </div>
        </div>
        <ConsensusViz />
        <div className="snap-bars">
          <SBar value={82} emoji="🤝" label="End-clients actively seeking trusted providers" sub="Only 18% are supply-side — that ratio defines the FBS value proposition" dark />
          <SBar value={55} emoji="👑" label="Founders, owners & C-suite" sub="Direct buying authority — no procurement committee" />
          <SBar value={74} emoji="🌍" label="Outbound / global mobility focus" sub="26% are inbound to the US via EB-5 / E-2" />
          <SBar value={34} emoji="⚡" label="Near-term or move-ready (3–9 months)" sub="Ready for immediate partner hand-off" />
          <SBar value={58} emoji="✈️" label="Top demand: second residency or citizenship" sub="51% also want borderless-business help — the key combination" />
        </div>
        <Takeaway>
          This is a pre-qualified, scored cohort — not raw registrations. <strong>82% are demand-side clients seeking service providers.</strong> Partners enter a curated pipeline, not a cold list.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 02 METHODOLOGY & SAMPLE ── */}
      <Sec id="methodology" num="02" badge="🔬 Methodology & Sample"
        title="How This Data Was Collected"
        lead="649 total registrations · 364 unique attendees · 129 participated online — 91 completed both the intent survey and GMSI assessment, creating the qualified, scored dataset this report is built on.">

        {/* Funnel flow */}
        <div className="funnel-flow">
          <div className="ff-node">
            <div className="ff-num">364</div>
            <div className="ff-lbl">Unique Registrants</div>
            <div className="ff-src">👥 Freedom Business Summit 2026</div>
          </div>
          <div className="ff-connector ff-connector--simple">
            <div className="ff-conn-arrow">→</div>
            <div className="ff-conn-mini">35% attended</div>
          </div>
          <div className="ff-node ff-node--mid">
            <div className="ff-num">129</div>
            <div className="ff-lbl">Participated Online</div>
            <div className="ff-src">💻 Live event attendees</div>
          </div>
          <div className="ff-connector">
            <div className="ff-conn-steps">
              <div className="ff-conn-step">📝 Post-event survey</div>
              <div className="ff-conn-plus">+</div>
              <div className="ff-conn-step">📊 GMSI assessment</div>
            </div>
            <div className="ff-conn-arrow">→</div>
          </div>
          <div className="ff-node ff-node--final">
            <div className="ff-num">91</div>
            <div className="ff-lbl">Qualified & Scored</div>
            <div className="ff-src">🎯 Partner-ready</div>
          </div>
        </div>

        <div className="mig">
          <div className="mig-card">
            <div className="mig-icon">🏆</div>
            <div className="mig-key">Event</div>
            <div className="mig-val">Freedom Business Summit 2026 — USA Edition</div>
          </div>
          <div className="mig-card">
            <div className="mig-icon">📅</div>
            <div className="mig-key">Format</div>
            <div className="mig-val">Virtual · 2 days · June 28–29, 2026</div>
          </div>
          <div className="mig-card">
            <div className="mig-icon">📊</div>
            <div className="mig-key">Data Sources</div>
            <div className="mig-val">FBS post-event intent survey + Global Mobility Score Index (GMSI) assessment — both completed as part of the same attendee funnel</div>
          </div>
        </div>
        <div className="panel-title" style={{marginTop:"28px",marginBottom:"16px"}}>🧮 Lead Scoring — Five Weighted Dimensions (0–73 Total)</div>
        <div className="scoring-grid">
          {SCORING_DIMS.map((d) => (
            <div className="score-card" key={d.label} style={{"--sc-bg": d.bg, "--sc-border": d.border, "--sc-accent": d.accent}}>
              <div className="score-label">{d.label}</div>
              <div className="score-weight">{d.weight}</div>
              <div className="score-desc">{d.desc}</div>
            </div>
          ))}
        </div>
        <Takeaway>
          A score of <strong>36+ (Warm tier) means the respondent named a specific jurisdiction, has begun budgeting, and committed to at least one post-event action.</strong> That is the minimum threshold for a warm partner introduction.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* Section 03 Strategic Market Context — hidden */}

      {/* ── 04 AUDIENCE COMPOSITION ── */}
      <Sec id="audience" num="04" badge="👥 Audience Composition" shaded
        title="Who Is the Audience?"
        lead="High-income, action-oriented globalists. Tax efficiency and additional mobility options while scaling internationally.">

        {/* Most Requested Jurisdictions */}
        <div className="panel-title" style={{marginTop:"32px",marginBottom:"16px"}}>🏳️ Most Requested Jurisdictions — Ranked by Demand</div>
        <div className="juris-ranked">
          {JURISDICTION_INTEREST.map((j, i) => (
            <div className="jr-row" key={j.label}>
              <span className="jr-rank">#{i + 1}</span>
              <span className="jr-flag">{j.flag}</span>
              <span className="jr-label">{j.label}</span>
              <span className="jr-pct">{j.pct}%</span>
              <div className="jr-bar-wrap">
                <Bar label="" pct={j.pct} />
              </div>
            </div>
          ))}
        </div>

        <Takeaway>
          <strong>74% are outbound and 43% have no second residency yet.</strong> Caribbean/Grenada (44%) overtakes Malta (42%) as the #1 destination — US holders hedging passports with E-2 access. Portugal (39%) and Greece (39%) close the European tier.
        </Takeaway>

        {/* Demographics */}
        <div className="panel-title" style={{marginTop:"32px",marginBottom:"16px"}}>👤 Demographics</div>
        <div className="demo-grid">
          <div className="demo-card">
            <div className="demo-card-title">📋 Audience Demographics</div>
            {DEMOGRAPHICS.map((d) => (
              <div className="demo-row" key={d.label}>
                <span className="demo-label">{d.flag} {d.label}</span>
                <span className="demo-pct">{d.pct}</span>
              </div>
            ))}
          </div>
          <div className="demo-card">
            <div className="demo-card-title">📈 Global Mobility Score Index — Stages</div>
            <div className="gmsi-scale">
              {MOBILITY_STAGES.map((s) => (
                <div className="gmsi-stage" key={s.name}>
                  <div className="gmsi-stage-icon">{s.icon}</div>
                  <div className="gmsi-band" style={{background: s.bandColor}} />
                  <div className="gmsi-name">{s.name}</div>
                  <div className="gmsi-range">Score {s.range}</div>
                  <div className="gmsi-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Sec>

      <div className="divider" />

      {/* ── 05 FINANCIAL READINESS ── */}
      <Sec id="financial" num="05" badge="💰 Financial Readiness"
        title="A Buying Audience with Capital to Deploy"
        lead="High-income operators with the runway to fund CBI and golden visas — but psychologically uncommitted. Financial readiness is the truer signal than income bracket.">

        <div className="fin-top-grid">
          {FINANCIAL_READINESS.map((f) => (
            <div key={f.label} className={"fin-card" + (f.dark ? " fin-card--dark" : "")}>
              <div className="fin-pct">{f.pct}%</div>
              <div className="fin-lbl">{f.label}</div>
              <div className="fin-desc">{f.sub}</div>
            </div>
          ))}
        </div>

        <div className="panel-title" style={{marginTop:"28px",marginBottom:"16px"}}>💵 Income Breakdown</div>
        <div className="fin-top-grid">
          {INCOME_BRACKETS.map((f) => (
            <div key={f.label} className="inc-card" style={{"--ic-bg":f.bg,"--ic-border":f.border,"--ic-accent":f.accent}}>
              <div className="inc-pct">{f.pct}%</div>
              <div className="inc-lbl">{f.label}</div>
              <div className="inc-desc">{f.sub}</div>
            </div>
          ))}
        </div>

        <Takeaway>
          Only <strong>13% are capital-ready.</strong> The capital is real but un-triggered — this audience needs "what does it actually cost" content before any partner pitch lands.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 06 LEAD QUALITY & FUNNEL SEGMENTATION ── */}
      <Sec id="quality" num="06" badge="🎯 Lead Quality & Funnel Segmentation" shaded
        title="A Scored, Tiered Pipeline Ready for Partner Routing"
        lead="Every submission carries a 0–73 lead score (mean 35, median 34). The distribution gives partners a clean priority rail — Hot to Nurture — with no guesswork.">
        <div className="tier-grid">
          {LEAD_TIERS.map((t) => (
            <div className="tier-card" key={t.tier} style={{"--tc-bg":t.bg,"--tc-border":t.border,"--tc-accent":t.accent}}>
              <div className="tier-top">
                <span className="tier-name">{t.tier}</span>
                <span className="tier-range">{t.range}</span>
              </div>
              <div className="tier-pct">{t.pct}%</div>
              <div className="tier-note">{t.note}</div>
            </div>
          ))}
        </div>
        <div className="pipeline-split">
          <div className="ps-card ps-card--hot">
            <div className="ps-num">45%</div>
            <div className="ps-lbl">Hot + Warm — fast-track to partners</div>
            <div className="ps-sub">Engaged, budgeting, and ready for an introduction.</div>
          </div>
          <div className="ps-card">
            <div className="ps-num">55%</div>
            <div className="ps-lbl">Qualified + Nurture — the long-game pipeline</div>
            <div className="ps-sub">Real intent, longer fuse. Volume nurture at low cost per touch.</div>
          </div>
        </div>
        <Takeaway>
          <strong>45% sit in the Hot + Warm tiers</strong> — engaged, budgeting, worth fast hand-off. The remaining 55% is a maturing pipeline that grows in value over the following two quarters.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 07 MOBILITY STRATEGY & TIMELINE ── */}
      <Sec id="strategy" num="07" badge="🧭 Mobility Strategy & Timeline"
        title="34% Are Immediately Actionable — 66% Require a Nurture Play"
        lead="Self-description across all 91 respondents. The critical variable: mobility direction. It determines messaging, partner type, and everything downstream.">

        <div className="strat-grid">
          <div className="strat-card strat-card--accent">
            <div className="strat-pct">45%</div>
            <div className="strat-lbl">🧑‍🤝‍🧑 Individual or family exploring relocation</div>
          </div>
          <div className="strat-card strat-card--accent">
            <div className="strat-pct">41%</div>
            <div className="strat-lbl">🏢 Business owner exploring expansion or structuring</div>
          </div>
          <div className="strat-card">
            <div className="strat-pct">9%</div>
            <div className="strat-lbl">🛰 Service provider in the industry</div>
          </div>
          <div className="strat-card">
            <div className="strat-pct">5%</div>
            <div className="strat-lbl">📈 Investor exploring internationally</div>
          </div>
        </div>

        <div className="panel-title" style={{marginTop:"32px", marginBottom:"16px"}}>⏱️ When This Capital Will Move</div>
        <div className="card" style={{marginBottom:"16px"}}>
          {TIMELINE.map((b) => <Bar key={b.label} label={b.label} pct={b.pct} note={b.tag} />)}
        </div>

        <div className="pipeline-split">
          <div className="ps-card ps-card--hot">
            <div className="ps-num">34%</div>
            <div className="ps-lbl">Near-term & committed</div>
            <div className="ps-sub">3–9 months out or fully mobile. Your hot hand-off list.</div>
          </div>
          <div className="ps-card">
            <div className="ps-num">66%</div>
            <div className="ps-lbl">Long-fuse explorers</div>
            <div className="ps-sub">9–12 months or not yet ready. The volume nurture engine.</div>
          </div>
        </div>

        <Takeaway>
          Don't sell them a closing. <strong>Sell them a roadmap.</strong> Set partner expectations to "warm and educatable at volume," with a reserved hot tier of 34% for immediate conversion.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 08 CORE INTENT ── */}
      <Sec id="intent" num="08" badge="💡 Core Intent" shaded
        title="What They Came to Find"
        lead="Priority needs are multi-select, as a share of all 91 respondents. The headline magnet is a second passport — but borderless-business help is right behind it and easy to underestimate.">
        <div className="intent-viz">
          {PRIORITY_NEEDS.map((b, i) => (
            <IntentBar key={b.label} rank={i + 1} flag={b.flag} label={b.label} pct={b.pct} max={58} />
          ))}
        </div>
        <Takeaway>
          <strong>58% want residency; 51% want borderless-business help.</strong> The winning positioning pairs every "get a passport" hook with a "structure your business globally" payoff. That intersection is exactly what FBS Intelligence is built to serve.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 09 JURISDICTION DEMAND ── */}
      <Sec id="jurisdiction" num="09" badge="📍 Jurisdiction Demand"
        title="Three Distinct Audiences Require Three Separate Playbooks"
        lead="Jurisdiction interest is multi-select. The four programs below represent meaningful, move-ready demand clusters — with minimal overlap between them.">
        <div className="juris-grid">
          {DEEP_DIVES.map((d) => (
            <div className="juris-card" key={d.name}>
              <div className="juris-head">
                <span className="juris-flag">{d.flag}</span>
                <div>
                  <div className="juris-name">{d.name}</div>
                  <div className="juris-n">{d.n}</div>
                </div>
              </div>
              <div className="juris-chips">
                <span>{d.split}</span>
                <span>{d.outbound}</span>
                <span className="chip--ready">{d.ready}</span>
              </div>
              <p className="juris-play">{d.play}</p>
            </div>
          ))}
        </div>

        <div className="panel-title" style={{marginTop:"32px",marginBottom:"16px"}}>🏢 Incorporation Preferences — Where They Would Structure a New Entity</div>
        <div className="card">
          {INCORPORATION.map((b) => <Bar key={b.label} flag={b.flag} label={b.label} pct={b.pct} note={b.note} />)}
        </div>

        <Takeaway>
          <strong>Europe = outbound volume. Caribbean = US passport-hedge. EB-5 = foreign inbound.</strong> Build the mainstage around Europe; run Caribbean and EB-5 as two clearly separate satellite tracks. Do not co-mingle messaging.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 10 DECISION MAKERS ── */}
      <Sec id="roles" num="10" badge="👔 Decision Makers" shaded
        title="This Is a Buying Audience — Not a Research Audience"
        lead="Over half are founder-level decision-makers who can say yes without a committee. The pitch is personal freedom plus business leverage, not enterprise procurement.">

        <div className="roles-banner">
          <div className="roles-big"><CountUp value={55} suffix="%" /></div>
          <div className="roles-text">Are founders, owners, and C-suite executives — the final decision-makers for residency, incorporation, tax structuring, and investment. They have the budget authority to act immediately.</div>
        </div>

        <div className="roles-grid">
          {ROLES.map((r) => (
            <div className="role-card" key={r.label}>
              <div className="role-pct">{r.pct}%</div>
              <div className="role-lbl">{r.flag} {r.label}</div>
              <div className="role-note">{r.note}</div>
            </div>
          ))}
        </div>

        <div className="panel-title" style={{marginTop:"32px",marginBottom:"16px"}}>🏭 Industry Breakdown</div>
        <div className="ind-cards">
          {INDUSTRIES.map((b) => (
            <IndCard key={b.label} {...b} />
          ))}
        </div>

        <Takeaway>
          <strong>55% are founders, owners or C-suite with direct buying authority.</strong> When a partner receives an FBS introduction, they are meeting the person who signs the engagement.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 11 KEY FINDINGS ── */}
      <Sec id="findings" num="11" badge="🗝️ Verdict"
        title="Six Findings Every Partner Should Internalize"
        lead="If you read nothing else, read these. They define the campaign strategy, messaging hierarchy, and partner routing logic for every program that follows.">
        <div className="findings-list">
          {KEY_FINDINGS.map((f) => (
            <div className="finding" key={f.n}>
              <div className="finding-n">{f.n}</div>
              <div className="finding-body">
                <div className="finding-lead">{f.lead}</div>
                <div className="finding-text">{f.body}</div>
              </div>
            </div>
          ))}
        </div>
        <Takeaway>
          The data is unambiguous: the #1 thing this audience wants is access to <strong>trusted providers (82%).</strong> FBS is the bridge — and partnering is how you get introduced to 91 qualified prospects who are already planning their move.
        </Takeaway>
      </Sec>

      <div className="divider" />

      {/* ── 12 SUMMIT SERIES ── */}
      <Sec id="series" num="12" badge="🚀 Execution Layer" shaded
        title="The Summit Series — Built Around Outcomes, Not Content"
        lead="Each edition is structured around one goal: maximizing partner outcomes in a specific region — residency pipelines, capital deployment, structuring, and relocation execution.">
        <div className="editions-grid">
          {SUMMITS.map((s) => (
            <div className="edition-card" key={s.title}>
              <div className="edition-when">{s.when}</div>
              <div className="edition-title">{s.title}</div>
              <div className="edition-desc">{s.desc}</div>
              <a href="mailto:denis@fsummit.net" className="edition-link">Apply to join, speak or partner →</a>
            </div>
          ))}
        </div>
      </Sec>

      <div className="divider" />

      {/* ── CTA ── */}
      <section className="partner-cta" id="partner">
        <div className="partner-cta-inner">
          <div className="sec-badge-light">Partnership Opportunities</div>
          <h2>Ready to Partner with<br />Freedom Business Summit?</h2>
          <p>Get direct access to qualified, high-intent founders and investors actively planning their global mobility strategy right now.</p>
          <div className="cta-btns">
            <a href="mailto:denis@fsummit.net" className="btn-green-cta">Partner with us →</a>
            <a href="mailto:denis@fsummit.net" className="btn-white-cta">Request Speaking Access</a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-inner">
          <div className="flogo">Freedom Business Summit</div>
          <p>© 2026 Freedom Business Summit. Prepared from 91 USA-edition submissions through 28 Jun 2026.</p>
          <div className="footer-links">
            <a href="https://fsummit.net" target="_blank" rel="noreferrer">fsummit.net ↗</a>
            <a href="mailto:denis@fsummit.net">Contact us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ─────────────────────────── CSS ─────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

*{box-sizing:border-box;margin:0;padding:0;}
.root{
  --green:#22c55e;
  --green-dark:#16a34a;
  --green-deep:#14532d;
  --ink:#111827;
  --ink-2:#1f2937;
  --muted:#6b7280;
  --muted-2:#9ca3af;
  --border:#e5e7eb;
  --bg:#ffffff;
  --bg-shaded:#f9fafb;
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  color:var(--ink);
  background:var(--bg);
  -webkit-font-smoothing:antialiased;
  line-height:1.5;
  overflow-x:hidden;
}

/* NAV */
nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);}
.nav-inner{max-width:1100px;margin:0 auto;padding:0 28px;display:flex;align-items:center;justify-content:space-between;height:60px;}
.nav-logo{font-size:15px;font-weight:800;color:var(--ink);text-decoration:none;letter-spacing:-.01em;}
.btn-nav{font-size:13.5px;font-weight:700;color:var(--ink);border:1.5px solid var(--border);border-radius:999px;padding:7px 17px;text-decoration:none;transition:all .2s;}
.btn-nav:hover{background:var(--ink);color:#fff;border-color:var(--ink);}

/* HERO */
.hero{
  position:relative;overflow:hidden;
  background:#fff;border-bottom:1px solid var(--border);
  padding:80px 0 72px;
}
.hero-glow{
  position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(ellipse 70% 55% at 15% 50%, rgba(34,197,94,.07) 0%, transparent 65%),
    radial-gradient(ellipse 50% 40% at 85% 30%, rgba(59,130,246,.05) 0%, transparent 60%),
    radial-gradient(ellipse 40% 35% at 60% 80%, rgba(168,85,247,.04) 0%, transparent 60%);
  animation:glowPulse 10s ease-in-out infinite alternate;
}
@keyframes glowPulse{
  0%{opacity:.7;transform:scale(1);}
  100%{opacity:1;transform:scale(1.06);}
}
.hero-grid{
  position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(34,197,94,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(34,197,94,.04) 1px,transparent 1px);
  background-size:52px 52px;
  mask-image:radial-gradient(ellipse 90% 80% at 50% 0%,#000 20%,transparent 100%);
}
.hero-inner{position:relative;max-width:1100px;margin:0 auto;padding:0 28px;}

.hero-badges{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:28px;}
.hero-badge{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;border:1.5px solid var(--border);border-radius:999px;padding:6px 14px;color:var(--muted);}
.hero-badge.green{border-color:#bbf7d0;color:#15803d;background:#f0fdf4;}
.hero-badge.edition{border-color:#e0e7ff;color:#4338ca;background:#eef2ff;font-weight:700;}
.hero-dot{width:7px;height:7px;border-radius:50%;background:var(--green);flex-shrink:0;}
.hero-dot.pulse{animation:dotPulse 2.2s ease-in-out infinite;}
@keyframes dotPulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(34,197,94,.4);}50%{opacity:.7;box-shadow:0 0 0 5px rgba(34,197,94,0);}}

.hero-eyebrow{font-size:15px;font-weight:600;color:var(--muted);margin-bottom:10px;letter-spacing:.01em;}
h1{font-size:clamp(28px,9vw,82px);font-weight:900;letter-spacing:-.04em;line-height:.95;margin-bottom:18px;color:var(--ink);}
.flag-lg{font-weight:400;}
.hero-tagline{font-size:clamp(17px,2.2vw,22px);font-weight:700;color:var(--ink);margin-bottom:24px;letter-spacing:-.01em;}
.hero-desc-wrap{max-width:680px;margin-bottom:36px;}
.hero-desc-1{font-size:clamp(15px,1.8vw,17px);color:var(--muted);margin-bottom:10px;line-height:1.65;}
.hero-desc-2{font-size:clamp(15px,1.8vw,17px);color:var(--muted);line-height:1.65;}

.hero-cta{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:48px;}
.btn-accent{display:inline-flex;align-items:center;background:var(--green);color:#fff;font-weight:700;font-size:15px;border-radius:999px;padding:13px 26px;text-decoration:none;transition:background .2s,transform .15s;}
.btn-accent:hover{background:var(--green-dark);transform:translateY(-2px);}
.btn-primary{display:inline-flex;align-items:center;background:var(--ink);color:#fff;font-weight:700;font-size:15px;border-radius:999px;padding:13px 26px;text-decoration:none;transition:background .2s,transform .15s;}
.btn-primary:hover{background:#374151;transform:translateY(-2px);}

.hero-stats{display:flex;align-items:center;flex-wrap:wrap;border-top:1px solid var(--border);padding-top:32px;gap:0;}
.hs-item{display:flex;flex-direction:column;gap:5px;padding:0 36px 0 0;}
.hs-item:first-child{padding-left:0;}
.hs-num{font-size:clamp(28px,4vw,40px);font-weight:900;letter-spacing:-.04em;color:var(--ink);line-height:1;}
.hs-lbl{font-size:13px;color:var(--muted);font-weight:500;line-height:1.3;}
.hs-div{width:1px;height:50px;background:var(--border);margin:0 36px 0 0;flex-shrink:0;}

/* SECTIONS */
.sec{padding:80px 0;opacity:0;transform:translateY(20px);transition:opacity .7s ease,transform .7s ease;}
.sec--in{opacity:1;transform:none;}
.sec--shaded{background:var(--bg-shaded);}
.sec-inner{max-width:1100px;margin:0 auto;padding:0 28px;}
.sec-meta{display:flex;align-items:center;gap:12px;margin-bottom:14px;}
.sec-num{font-size:12px;font-weight:900;letter-spacing:.12em;color:var(--muted-2);text-transform:uppercase;}
.sec-badge{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);}
h2{font-size:clamp(26px,3.8vw,40px);font-weight:900;letter-spacing:-.03em;line-height:1.05;margin-bottom:16px;max-width:800px;}
.lead{font-size:clamp(15px,1.8vw,17px);color:var(--muted);max-width:760px;margin-bottom:36px;line-height:1.65;}
.panel-title{font-size:12.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);}
.divider{height:1px;background:var(--border);}

/* SNAP BARS */
.snap-bars{background:#fff;border:1.5px solid var(--border);border-radius:18px;overflow:hidden;margin-bottom:20px;}
.sbar{padding:18px 24px;border-bottom:1px solid var(--border);}
.sbar:last-child{border-bottom:none;}
.sbar--dark{background:var(--ink-2);}
.sbar-top{display:flex;align-items:center;gap:12px;margin-bottom:10px;}
.sbar-emoji{font-size:20px;flex-shrink:0;}
.sbar-label{flex:1;min-width:0;font-size:14.5px;font-weight:600;color:var(--ink);line-height:1.35;}
.sbar--dark .sbar-label{color:#fff;}
.sbar-num{font-size:28px;font-weight:900;letter-spacing:-.04em;color:var(--ink);flex-shrink:0;font-variant-numeric:tabular-nums;}
.sbar--dark .sbar-num{color:var(--green);}
.sbar-track{height:8px;background:#e5e7eb;border-radius:999px;overflow:hidden;}
.sbar--dark .sbar-track{background:rgba(255,255,255,.12);}
.sbar-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#374151,var(--ink));}
.sbar--dark .sbar-fill{background:linear-gradient(90deg,var(--green-dark),var(--green));}
.sbar-sub{font-size:12px;color:var(--muted);margin-top:7px;line-height:1.4;}
.sbar--dark .sbar-sub{color:rgba(255,255,255,.42);}

/* OVERVIEW SECTION */
.overview-banner{display:flex;align-items:center;background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:32px;margin-bottom:20px;flex-wrap:wrap;gap:0;}
.ob-item{flex:1;min-width:100px;text-align:center;}
.ob-num{font-size:clamp(32px,4vw,46px);font-weight:900;letter-spacing:-.04em;color:var(--ink);line-height:1;margin-bottom:8px;}
.ob-lbl{font-size:13px;color:var(--muted);font-weight:600;line-height:1.3;}
.ob-div{width:1px;height:60px;background:var(--border);margin:0 8px;flex-shrink:0;}
.overview-highlights{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
.oh-card{background:#fff;border:1.5px solid var(--border);border-radius:16px;padding:24px;}
.oh-icon{font-size:24px;margin-bottom:12px;}
.oh-title{font-size:16px;font-weight:800;color:var(--ink);margin-bottom:8px;}
.oh-text{font-size:14px;color:var(--muted);line-height:1.6;}

/* DIRECTION CARDS */
.dir-cards{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
.dir-card{background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:28px 26px;}
.dir-card--main{border-color:var(--ink);background:var(--bg-shaded);}
.dir-pct{font-size:clamp(48px,7vw,70px);font-weight:900;letter-spacing:-.04em;line-height:1;color:var(--ink);margin-bottom:10px;}
.dir-pct.c-muted{color:var(--ink);}
.dir-title{font-size:18px;font-weight:800;color:var(--ink);margin-bottom:10px;}
.dir-desc{font-size:14px;color:var(--muted);line-height:1.6;margin-bottom:18px;}
.dir-breakdown{border-top:1px solid rgba(0,0,0,.07);padding-top:14px;display:flex;flex-direction:column;gap:8px;}
.dir-row{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted);}
.dir-row strong{color:var(--ink);font-weight:700;}

/* JURISDICTION RANKED */
.juris-ranked{background:#fff;border:1.5px solid var(--border);border-radius:16px;padding:24px 26px;margin-bottom:16px;}
.jr-row{display:grid;grid-template-columns:28px 28px 1fr 48px 200px;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);}
.jr-row:last-child{border-bottom:none;}
.jr-rank{font-size:12px;font-weight:800;color:var(--muted-2);}
.jr-flag{font-size:18px;}
.jr-label{font-size:14px;font-weight:600;color:var(--ink);min-width:0;word-break:break-word;}
.jr-pct{font-size:15px;font-weight:900;color:var(--ink);font-variant-numeric:tabular-nums;text-align:right;}
.jr-bar-wrap .bar-row{margin-bottom:0;}
.jr-bar-wrap .bar-top{display:none;}
.jr-bar-wrap .bar-track{height:8px;}

/* FINANCIAL */
.fin-top-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:14px;}
.fin-card{background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:28px 24px;transition:transform .2s,border-color .2s;}
.fin-card:hover{transform:translateY(-3px);border-color:#86efac;}
.fin-card--dark{background:var(--ink-2);border-color:var(--ink-2);}
.fin-pct{font-size:clamp(40px,6vw,58px);font-weight:900;letter-spacing:-.04em;line-height:1;color:var(--ink);margin-bottom:10px;}
.fin-card--dark .fin-pct{color:var(--green);}
.fin-lbl{font-size:16px;font-weight:800;color:var(--ink);margin-bottom:8px;}
.fin-card--dark .fin-lbl{color:#fff;}
.fin-desc{font-size:13.5px;color:var(--muted);line-height:1.5;}
.fin-card--dark .fin-desc{color:rgba(255,255,255,.55);}

.fin-bottom-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:16px;}
.powder-card{background:var(--bg-shaded);border:1.5px solid var(--border);border-radius:16px;padding:22px 20px;}
.powder-num{font-size:30px;font-weight:900;letter-spacing:-.03em;color:var(--ink);margin-bottom:8px;}
.powder-desc{font-size:13px;color:var(--muted);line-height:1.5;}

/* CAVEAT */
.caveat{background:#fefce8;border:1.5px solid #fde047;border-radius:14px;padding:16px 20px;margin-bottom:16px;font-size:13.5px;color:#713f12;line-height:1.55;}
.caveat strong{color:#431407;}

/* LEAD TIERS */
.tier-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px;}
.tier-card{background:var(--tc-bg,#fff);border:1.5px solid var(--tc-border,var(--border));border-radius:16px;padding:22px 20px;transition:transform .2s;}
.tier-card:hover{transform:translateY(-3px);}
.tier-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;}
.tier-name{font-size:15px;font-weight:800;color:var(--tc-accent,var(--ink));}
.tier-range{font-size:11.5px;color:var(--muted);font-weight:600;}
.tier-pct{font-size:36px;font-weight:900;letter-spacing:-.04em;color:var(--tc-accent,var(--ink));line-height:1;margin-bottom:8px;}
.tier-note{font-size:13px;color:var(--muted);line-height:1.4;}

/* DEMOGRAPHICS */
.demo-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;}
.demo-card{background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:22px 24px;}
.demo-card-title{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:14px;}
.demo-row{display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--border);}
.demo-row:last-child{border-bottom:none;}
.demo-label{font-size:13.5px;color:var(--ink);font-weight:500;}
.demo-pct{font-size:15px;font-weight:900;color:var(--ink);font-variant-numeric:tabular-nums;margin-left:12px;flex-shrink:0;}
.ms-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.ms-card{border:1.5px solid;border-radius:14px;padding:14px 16px;}
.ms-range{font-size:11.5px;font-weight:700;color:var(--muted);margin-bottom:4px;}
.ms-name{font-size:15px;font-weight:800;color:var(--ink);margin-bottom:5px;}
.ms-desc{font-size:12.5px;color:var(--muted);line-height:1.4;}

/* PIPELINE SPLIT */
.pipeline-split{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;}
.ps-card{background:#fff;border:1.5px solid var(--border);border-radius:16px;padding:24px;}
.ps-card--hot{background:var(--ink);border-color:var(--ink);}
.ps-num{font-size:42px;font-weight:900;letter-spacing:-.04em;line-height:1;color:var(--ink);margin-bottom:8px;}
.ps-card--hot .ps-num{color:var(--green);}
.ps-lbl{font-size:15px;font-weight:800;color:var(--ink);margin-bottom:5px;}
.ps-card--hot .ps-lbl{color:#fff;}
.ps-sub{font-size:13px;color:var(--muted);line-height:1.4;}
.ps-card--hot .ps-sub{color:rgba(255,255,255,.55);}

/* STRATEGY */
.strat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px;}
.strat-card{background:#fff;border:1.5px solid var(--border);border-radius:16px;padding:22px 20px;transition:transform .2s;}
.strat-card:hover{transform:translateY(-3px);}
.strat-card--accent{border-color:var(--ink);background:var(--bg-shaded);}
.strat-pct{font-size:34px;font-weight:900;letter-spacing:-.04em;color:var(--ink);line-height:1;margin-bottom:10px;}
.strat-card:not(.strat-card--accent) .strat-pct{color:var(--muted);}
.strat-lbl{font-size:13.5px;font-weight:600;color:var(--ink);line-height:1.4;}

/* INTENT VIZ */
.intent-viz{margin-bottom:16px;background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:8px 24px;}
.ibar{padding:16px 0;border-bottom:1px solid var(--border);}
.ibar:last-child{border-bottom:none;}
.ibar--top .ibar-label{font-weight:800;color:var(--ink);}
.ibar--top .ibar-pct{color:var(--ink);}
.ibar-meta{display:grid;grid-template-columns:28px 28px 1fr 52px;align-items:center;gap:12px;margin-bottom:10px;}
.ibar-rank{font-size:12px;font-weight:800;color:var(--muted-2);}
.ibar-flag{font-size:18px;}
.ibar-label{font-size:14.5px;font-weight:600;color:var(--ink);min-width:0;}
.ibar-pct{font-size:18px;font-weight:900;color:var(--muted);text-align:right;font-variant-numeric:tabular-nums;}
.ibar--top .ibar-pct{font-size:22px;color:var(--ink);}
.ibar-track{height:10px;background:#f3f4f6;border-radius:999px;overflow:hidden;}
.ibar--top .ibar-track{height:14px;}
.ibar-fill{height:100%;border-radius:999px;background:#d1d5db;}
.ibar--top .ibar-fill{background:linear-gradient(90deg,var(--ink),#374151);}

/* JURISDICTION CARDS */
.juris-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;}
.juris-card{background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:26px;transition:transform .2s,border-color .2s;}
.juris-card:hover{transform:translateY(-3px);border-color:#86efac;}
.juris-head{display:flex;align-items:center;gap:14px;margin-bottom:14px;}
.juris-flag{font-size:30px;}
.juris-name{font-size:18px;font-weight:800;color:var(--ink);}
.juris-n{font-size:13px;color:var(--muted);font-weight:700;margin-top:3px;}
.juris-chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:14px;}
.juris-chips span{font-size:12px;font-weight:600;color:var(--muted);background:var(--bg-shaded);border-radius:999px;padding:4px 11px;border:1px solid var(--border);}
.chip--ready{color:#15803d!important;background:#f0fdf4!important;border-color:#bbf7d0!important;}
.juris-play{font-size:14px;color:var(--muted);line-height:1.6;margin:0;}

/* CARDS / BARS */
.card{background:#fff;border:1.5px solid var(--border);border-radius:16px;padding:26px;margin-bottom:16px;}
.bar-row{margin-bottom:16px;}
.bar-row:last-child{margin-bottom:0;}
.bar-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:7px;}
.bar-name{font-size:14px;font-weight:600;color:var(--ink);min-width:0;word-break:break-word;}
.bar-flag{margin-right:6px;}
.bar-pct{font-size:14px;font-weight:900;color:var(--ink);white-space:nowrap;font-variant-numeric:tabular-nums;}
.bar-track{height:8px;background:#e5e7eb;border-radius:999px;overflow:hidden;}
.bar-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#374151,var(--ink));}
.bar-note{font-size:12px;color:var(--muted);margin-top:5px;}

/* ROLES */
.roles-banner{display:flex;align-items:center;gap:24px;background:var(--ink-2);border:1.5px solid var(--ink-2);border-radius:18px;padding:28px;margin-bottom:16px;}
.roles-big{font-size:clamp(52px,7vw,72px);font-weight:900;letter-spacing:-.04em;color:var(--green);line-height:1;flex-shrink:0;}
.roles-text{font-size:15px;color:rgba(255,255,255,.7);line-height:1.6;}
.roles-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px;}
.role-card{background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:20px 18px;transition:border-color .2s;}
.role-card:hover{border-color:#86efac;}
.role-pct{font-size:26px;font-weight:900;letter-spacing:-.03em;color:var(--ink);margin-bottom:5px;}
.role-lbl{font-size:13.5px;font-weight:700;color:var(--ink);margin-bottom:4px;}
.role-note{font-size:12px;color:var(--muted);line-height:1.35;}

/* INDUSTRY CARDS */
.ind-cards{display:flex;flex-direction:column;gap:12px;margin-bottom:16px;}
.ind-card{background:var(--ind-color,#fff);border:1.5px solid var(--ind-border,var(--border));border-radius:18px;padding:22px 24px;opacity:0;transform:translateY(12px);transition:opacity .5s ease,transform .5s ease;}
.ind-card.ind-card--in{opacity:1;transform:none;}
.ind-card-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;}
.ind-card-left{display:flex;align-items:center;gap:12px;}
.ind-card-emoji{font-size:22px;}
.ind-card-name{font-size:15px;font-weight:800;color:var(--ink);}
.ind-card-pct{font-size:28px;font-weight:900;letter-spacing:-.04em;color:var(--ink);}
.ind-bar-track{height:6px;background:rgba(0,0,0,.07);border-radius:999px;overflow:hidden;margin-bottom:14px;}
.ind-bar-fill{height:100%;border-radius:999px;background:var(--ink);opacity:.25;}
.ind-card:first-child .ind-bar-fill{opacity:.7;background:var(--ink);}
.ind-tags{display:flex;flex-wrap:wrap;gap:7px;}
.ind-tag{font-size:12px;font-weight:600;color:var(--ink);background:rgba(255,255,255,.7);border:1px solid rgba(0,0,0,.09);border-radius:999px;padding:4px 11px;}

/* FINDINGS */
.findings-list{margin-bottom:16px;}
.finding{display:flex;gap:20px;padding:22px 0;border-bottom:1px solid var(--border);}
.finding:first-child{border-top:1px solid var(--border);}
.finding-n{font-size:13px;font-weight:900;color:var(--muted-2);letter-spacing:.06em;min-width:28px;padding-top:3px;}
.finding-body{flex:1;}
.finding-lead{font-size:16px;font-weight:800;color:var(--ink);letter-spacing:-.01em;line-height:1.3;margin-bottom:6px;}
.finding-text{font-size:14.5px;color:var(--muted);line-height:1.6;}

/* EDITIONS */
.editions-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
.edition-card{background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:28px 24px;transition:transform .2s,border-color .2s;}
.edition-card:hover{transform:translateY(-3px);border-color:#86efac;}
.edition-when{font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;}
.edition-title{font-size:18px;font-weight:800;color:var(--ink);margin-bottom:8px;}
.edition-desc{font-size:14px;color:var(--muted);line-height:1.55;margin-bottom:18px;}
.edition-link{font-size:13.5px;font-weight:700;color:var(--ink);text-decoration:none;}
.edition-link:hover{text-decoration:underline;}

/* TAKEAWAY */
.kt{display:flex;align-items:flex-start;gap:14px;background:#f0fdf4;border:1.5px solid #bbf7d0;border-radius:14px;padding:22px;margin-top:16px;}
.kt-icon{font-size:20px;flex-shrink:0;margin-top:2px;}
.kt-label{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--green-dark);margin-bottom:6px;}
.kt-text{font-size:15px;color:var(--green-deep);line-height:1.6;}
.kt-text strong{color:var(--green-deep);font-weight:800;}

/* CTA */
.partner-cta{background:var(--ink);color:#fff;padding:96px 0;text-align:center;}
.partner-cta-inner{max-width:640px;margin:0 auto;padding:0 28px;}
.sec-badge-light{display:block;text-align:center;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#86efac;margin-bottom:16px;}
.partner-cta h2{color:#fff;max-width:none;margin:0 auto 16px;font-size:clamp(28px,4vw,42px);}
.partner-cta p{font-size:17px;color:rgba(255,255,255,.66);margin-bottom:36px;line-height:1.65;}
.cta-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}
.btn-green-cta{display:inline-flex;align-items:center;background:var(--green);color:#fff;font-weight:700;font-size:15px;border-radius:999px;padding:13px 28px;text-decoration:none;transition:background .2s,transform .15s;}
.btn-green-cta:hover{background:var(--green-dark);transform:translateY(-2px);}
.btn-white-cta{display:inline-flex;align-items:center;background:transparent;color:#fff;font-weight:700;font-size:15px;border:1.5px solid rgba(255,255,255,.3);border-radius:999px;padding:13px 28px;text-decoration:none;transition:border-color .2s,transform .15s;}
.btn-white-cta:hover{border-color:#fff;transform:translateY(-2px);}

/* FOOTER */
footer{background:#030712;color:#fff;padding:44px 0;}
.footer-inner{max-width:1100px;margin:0 auto;padding:0 28px;display:flex;flex-direction:column;gap:14px;}
.flogo{font-size:15px;font-weight:800;color:#fff;}
footer p{font-size:13px;color:rgba(255,255,255,.35);}
.footer-links{display:flex;gap:22px;}
.footer-links a{font-size:13.5px;font-weight:600;color:rgba(255,255,255,.5);text-decoration:none;}
.footer-links a:hover{color:var(--green);}

/* EXECUTIVE VISUAL */
.exec-visual{margin-bottom:32px;}
.ep-row{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px;}
.ep-chip{display:flex;align-items:center;gap:12px;background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:16px 18px;}
.ep-emoji{font-size:22px;flex-shrink:0;}
.ep-body{display:flex;flex-direction:column;gap:3px;}
.ep-stat{font-size:15px;font-weight:900;color:var(--ink);letter-spacing:-.02em;line-height:1.2;}
.ep-lbl{font-size:12px;color:var(--muted);font-weight:500;line-height:1.3;}
.exec-split{background:#fff;border:1.5px solid var(--border);border-radius:18px;overflow:hidden;}
.es-bar{display:flex;height:8px;}
.es-seg{height:100%;}
.es-seg--out{background:var(--ink);}
.es-seg--in{background:#d1d5db;}
.es-cards{display:grid;grid-template-columns:1fr 1fr;}
.es-card{padding:24px 26px;border-right:1px solid var(--border);}
.es-card--right{border-right:none;}
.es-pct{font-size:clamp(36px,5vw,52px);font-weight:900;letter-spacing:-.04em;line-height:1;color:var(--ink);margin-bottom:8px;}
.es-pct--dim{color:var(--muted);}
.es-title{font-size:15px;font-weight:800;color:var(--ink);margin-bottom:8px;}
.es-desc{font-size:13.5px;color:var(--muted);line-height:1.6;margin-bottom:10px;}
.es-note{font-size:12px;color:var(--muted-2);font-weight:600;border-top:1px solid var(--border);padding-top:10px;}

/* FUNNEL FLOW */
.funnel-flow{display:flex;align-items:center;background:#fff;border:1.5px solid var(--border);border-radius:18px;overflow:hidden;margin-bottom:20px;}
.ff-node{flex:1;padding:28px 24px;text-align:center;}
.ff-node--final{background:var(--bg-shaded);}
.ff-num{font-size:clamp(40px,5vw,56px);font-weight:900;letter-spacing:-.04em;color:var(--ink);line-height:1;margin-bottom:8px;}
.ff-node--final .ff-num{color:var(--green);}
.ff-lbl{font-size:14px;font-weight:700;color:var(--ink);margin-bottom:6px;}
.ff-src{font-size:12px;color:var(--muted);font-weight:500;}
.ff-connector{display:flex;flex-direction:column;align-items:center;padding:0 20px;gap:6px;flex-shrink:0;}
.ff-conn-track{width:40px;height:2px;background:var(--border);}
.ff-conn-label{font-size:10.5px;color:var(--muted-2);text-align:center;line-height:1.4;max-width:90px;}
.ff-conn-arrow{font-size:20px;color:var(--muted-2);}

/* METHODOLOGY */
.method-table{background:#fff;border:1.5px solid var(--border);border-radius:18px;overflow:hidden;margin-bottom:16px;}
.method-row{display:grid;grid-template-columns:160px 1fr;align-items:baseline;padding:16px 24px;border-bottom:1px solid var(--border);}
.method-row:last-child{border-bottom:none;}
.method-label{font-size:12.5px;font-weight:700;color:var(--muted);letter-spacing:.01em;}
.method-value{font-size:14px;font-weight:600;color:var(--ink);line-height:1.5;}

.scoring-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:16px;}
.score-card{background:var(--sc-bg,#fff);border:1.5px solid var(--sc-border,var(--border));border-radius:14px;padding:16px 14px;}
.score-label{font-size:13px;font-weight:800;color:var(--ink);margin-bottom:4px;line-height:1.3;}
.score-weight{font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--sc-accent,var(--muted-2));margin-bottom:8px;}
.score-desc{font-size:12.5px;color:var(--muted);line-height:1.45;}

/* GMSI SCALE */
.gmsi-scale{display:flex;border:1.5px solid var(--border);border-radius:14px;overflow:hidden;margin-top:4px;}
.gmsi-stage{flex:1;padding:16px 14px;border-right:1px solid var(--border);background:#fff;}
.gmsi-stage:last-child{border-right:none;}
.gmsi-stage-icon{font-size:22px;display:block;margin-bottom:8px;}
.gmsi-band{height:4px;border-radius:2px;margin-bottom:10px;}
.gmsi-name{font-size:13px;font-weight:800;color:var(--ink);margin-bottom:3px;}
.gmsi-range{font-size:11px;font-weight:700;letter-spacing:.07em;color:var(--muted-2);margin-bottom:7px;}
.gmsi-desc{font-size:11.5px;color:var(--muted);line-height:1.45;}

/* MARKET CONTEXT */
.context-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;}
.context-card{background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:26px 24px;transition:transform .2s;}
.context-card:hover{transform:translateY(-3px);}
.context-icon{font-size:26px;margin-bottom:14px;}
.context-title{font-size:16px;font-weight:800;color:var(--ink);margin-bottom:10px;}
.context-desc{font-size:14px;color:var(--muted);line-height:1.65;}

/* DATA ROOM */
.dr-section{background:var(--ink);padding:80px 0;}
.dr-inner{max-width:1100px;margin:0 auto;padding:0 28px;}
.dr-header{text-align:center;margin-bottom:40px;}
.dr-badge{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#86efac;margin-bottom:16px;}
.dr-title{font-size:clamp(26px,3.8vw,38px);font-weight:900;letter-spacing:-.03em;color:#fff;margin-bottom:14px;line-height:1.05;}
.dr-lead{font-size:16px;color:rgba(255,255,255,.5);line-height:1.65;max-width:600px;margin:0 auto;}
.dr-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:40px;}
.dr-card{background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.08);border-radius:16px;padding:22px 20px;transition:background .2s,border-color .2s;}
.dr-card:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.15);}
.dr-card-icon{font-size:22px;margin-bottom:10px;}
.dr-card-title{font-size:14px;font-weight:800;color:#fff;margin-bottom:6px;}
.dr-card-desc{font-size:13px;color:rgba(255,255,255,.42);line-height:1.55;}
.dr-cta{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;}
.dr-cta-text{font-size:15px;color:rgba(255,255,255,.45);line-height:1.55;max-width:500px;}
.dr-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}

/* CONSENSUS VIZ */
.cv-wrap{display:flex;align-items:center;gap:36px;background:var(--ink-2);border-radius:20px;padding:28px 32px;margin-bottom:20px;}
.cv-left{flex:1;min-width:0;}
.cv-emoji{font-size:26px;margin-bottom:12px;}
.cv-label{font-size:15px;font-weight:700;color:rgba(255,255,255,.8);line-height:1.4;margin-bottom:12px;}
.cv-num{font-size:clamp(52px,7vw,68px);font-weight:900;letter-spacing:-.04em;color:var(--green);line-height:1;}
.cv-sub{font-size:12.5px;color:rgba(255,255,255,.42);margin-top:10px;line-height:1.45;}
.cv-grid{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;flex-shrink:0;width:230px;}
.cv-dot{aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.1);transition:background .25s ease;}
.cv-dot--on{background:var(--green);}

/* INCOME CARDS */
.inc-card{background:var(--ic-bg,#fff);border:1.5px solid var(--ic-border,var(--border));border-radius:18px;padding:28px 24px;transition:transform .2s;}
.inc-card:hover{transform:translateY(-3px);}
.inc-pct{font-size:clamp(40px,6vw,58px);font-weight:900;letter-spacing:-.04em;line-height:1;color:var(--ic-accent,var(--ink));margin-bottom:10px;}
.inc-lbl{font-size:16px;font-weight:800;color:var(--ink);margin-bottom:8px;}
.inc-desc{font-size:13.5px;color:var(--muted);line-height:1.5;}

/* METHOD INFO GRID */
.mig{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;}
.mig-card{background:#fff;border:1.5px solid var(--border);border-radius:16px;padding:22px 20px;}
.mig-icon{font-size:22px;margin-bottom:10px;}
.mig-key{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-2);margin-bottom:6px;}
.mig-val{font-size:14px;font-weight:600;color:var(--ink);line-height:1.5;}

/* FUNNEL CONNECTOR REDESIGN */
.ff-node--mid{background:#f3f4f6;}
.ff-connector--simple{display:flex;flex-direction:column;align-items:center;padding:0 12px;gap:4px;flex-shrink:0;}
.ff-conn-mini{font-size:10.5px;font-weight:700;color:var(--muted-2);letter-spacing:.04em;text-transform:uppercase;}
.ff-conn-steps{display:flex;flex-direction:column;gap:6px;align-items:center;margin-bottom:8px;}
.ff-conn-step{font-size:12px;font-weight:600;color:var(--ink);background:var(--bg-shaded);border:1px solid var(--border);border-radius:999px;padding:5px 13px;white-space:nowrap;}
.ff-conn-plus{font-size:12px;font-weight:800;color:var(--muted-2);}

/* RESPONSIVE */
@media(max-width:880px){
  .overview-highlights{grid-template-columns:1fr;}
  .overview-banner{display:grid;grid-template-columns:repeat(3,1fr);gap:0;padding:24px 20px;}
  .ob-div{display:none;}
  .ob-item{padding:16px 8px;border-bottom:1px solid var(--border);}
  .ob-item:nth-child(n+4){border-bottom:none;}
  .fin-top-grid,.fin-bottom-grid{grid-template-columns:1fr 1fr;}
  .dir-cards,.juris-grid,.pipeline-split{grid-template-columns:1fr;}
  .tier-grid,.strat-grid{grid-template-columns:1fr 1fr;}
  .roles-grid{grid-template-columns:1fr 1fr;}
  .editions-grid{grid-template-columns:1fr;}
  .hero-stats{display:grid;grid-template-columns:1fr 1fr;gap:24px 16px;padding-top:28px;}
  .hs-div{display:none;}
  .hs-item{padding:0;}
  .jr-row{grid-template-columns:28px 28px 1fr 48px;gap:8px;}
  .jr-bar-wrap{display:none;}
  .jr-row .bar-row{margin-bottom:0;}
  .scoring-grid{grid-template-columns:repeat(3,1fr);}
  .dr-grid{grid-template-columns:1fr 1fr;}
}
@media(max-width:560px){
  .sec{padding:48px 0;}
  .hero{padding:48px 0 40px;}
  .hero-inner{padding:0 20px;}
  .sec-inner{padding:0 20px;}
  .ep-row{grid-template-columns:1fr 1fr;}
  .es-cards{grid-template-columns:1fr;}
  .es-card{border-right:none;border-bottom:1px solid var(--border);}
  .es-card--right{border-bottom:none;}
  .demo-grid{grid-template-columns:1fr;}
  .funnel-flow{flex-direction:column;}
  .ff-connector,.ff-connector--simple{padding:6px 0;gap:4px;}
  .ff-conn-track,.ff-conn-steps{display:none;}
  .ff-conn-arrow{font-size:18px;transform:rotate(90deg);}
  .ff-node{padding:20px 16px;border-bottom:1px solid var(--border);}
  .ff-node--final{border-bottom:none;}
  .scoring-grid{grid-template-columns:1fr 1fr;}
  .context-grid{grid-template-columns:1fr;}
  .dr-grid{grid-template-columns:1fr;}
  .dr-section{padding:56px 0;}
  .dr-inner{padding:0 20px;}
  .method-row{grid-template-columns:1fr;gap:4px;}
  .hero-badges{gap:7px;}
  .hero-badge{font-size:11.5px;padding:5px 11px;}
  .hero-cta{flex-direction:column;gap:10px;}
  .btn-accent,.btn-primary{width:100%;justify-content:center;text-align:center;}
  .overview-banner{grid-template-columns:1fr 1fr;padding:16px;}
  .ob-item:nth-child(n+4){border-bottom:1px solid var(--border);}
  .ob-item:nth-child(n+6){border-bottom:none;}
  .fin-top-grid,.fin-bottom-grid,.tier-grid,.strat-grid,.roles-grid{grid-template-columns:1fr;}
  .gmsi-scale{flex-direction:column;}
  .gmsi-stage{border-right:none;border-bottom:1px solid var(--border);}
  .gmsi-stage:last-child{border-bottom:none;}
  .intent-row{grid-template-columns:28px 50px 1fr;gap:10px;}
  .roles-banner{flex-direction:column;text-align:center;}
  .ibar-meta{grid-template-columns:24px 24px 1fr 44px;gap:8px;}
  .juris-ranked{padding:16px 18px;}
  .jr-row{grid-template-columns:24px 24px 1fr 42px;gap:8px;}
  .pipeline-split{grid-template-columns:1fr;}
  .hero-stats{grid-template-columns:1fr 1fr;gap:20px 12px;}
  .cv-wrap{flex-direction:column;gap:20px;padding:22px 20px;}
  .cv-grid{width:100%;max-width:280px;margin:0 auto;}
  .cv-num{font-size:52px;}
  .mig{grid-template-columns:1fr;}
  .nav-inner{padding:0 16px;height:52px;}
  .nav-logo{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 148px);}
  .btn-nav{font-size:12px;padding:5px 12px;}
  .sbar{padding:12px 16px;}
  .sbar-top{gap:8px;}
  .sbar-num{font-size:22px;}
  .sbar-label{font-size:13px;}
  .partner-cta{padding:60px 0;}
  .dir-pct{font-size:clamp(32px,10vw,55px);}
  .ps-num{font-size:34px;}
}
@media(max-width:400px){
  .ep-row{grid-template-columns:1fr;}
  .scoring-grid{grid-template-columns:1fr;}
  .hero-stats{grid-template-columns:1fr;gap:16px;}
  .overview-banner{grid-template-columns:1fr;}
  .ob-item{border-bottom:1px solid var(--border);}
  .ob-item:last-child{border-bottom:none;}
}
@media(prefers-reduced-motion:reduce){
  .sec{transition:none;opacity:1;transform:none;}
  .bar-fill{transition:none;}
  .hero-glow{animation:none;}
  .hero-dot.pulse{animation:none;}
}
`;
