"use client";

import * as React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  Building2,
  FlaskConical,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { TravelCard } from "@/components/ui/card-7";
import { ServiceCard } from "@/components/ui/service-card";
import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import { Button } from "@/components/ui/button";
import { submitLead } from "../services/leadService";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ------------------------------------------------------------------ types */

type NavItem = { label: string; href: string };

type HeroScenario = {
  label: string;
  alert: string;
  reply: string;
  replyLink: { label: string; href: string; external?: boolean };
  voice: string;
};

type PartnerLogo = {
  name: string;
  src: string;
};

type MarketChallenge = {
  num: string;
  title: string;
  pain: string;
};

type ProductCardData = {
  id: string;
  anchorId: string;
  name: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
};

type ServiceCardData = {
  id: string;
  badge: string;
  title: string;
  summary: string;
  points: string[];
  outcome: string;
};

type CanvasStep = {
  title: string;
  text: string;
  panel: "create" | "policies" | "simulate" | "deploy";
};

type PolicyRule = {
  id: string;
  title: string;
  text: string;
  on: boolean;
};

type ChannelItem = {
  id: string;
  label: string;
  detail: string;
  icon: "phone" | "chat" | "whats" | "globe";
  on: boolean;
};

type WalkthroughLine = {
  who: "caller" | "agent";
  text: string;
  memory?: string;
  mood: number;
};

type WalkthroughScenario = {
  id: string;
  tabLabel: string;
  caller: string;
  agentLabel: string;
  callerLabel: string;
  topic: string;
  memory: string[];
  outcome: string;
  lines: WalkthroughLine[];
};

type SimRow = {
  id: number;
  persona: string;
  intent: string;
  outcome: "resolved" | "handoff" | "flagged";
  ms: number;
};

/* ------------------------------------------------------------------ content */

const PASTEL_PALETTE = {
  bg: "#F3F8F6",
  accent: "#D96B43",
  agent: "#0F7C6E",
  ridges: ["#DCECE7", "#F2E6DA", "#B7D5CC", "#8AB4A8", "#58877A", "#2C584D"],
};

const NAV_ITEMS: NavItem[] = [
  { label: "Challenges", href: "#challenges" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Solutions", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "How AI Helps", href: "#ai-tech" },
  { label: "Who We Serve", href: "#who-we-serve" },
];

const HERO_SCENARIOS: HeroScenario[] = [
  {
    label: "Patient Experience",
    alert: "Patient on WhatsApp: \"I've had severe headaches for 3 days—which doctor should I see?\"",
    reply: "Sakhi AI guides them to Neurology, books a front-desk slot, and alerts your clinic staff immediately.",
    replyLink: { label: "See Patient Experience", href: "#product-dfo" },
    voice: "Better patient experience without calling reception twice.",
  },
  {
    label: "Field Sales Operation Software",
    alert: "Hospital visit in 15 minutes · Field rep heading to Cardiology department.",
    reply: "Sales Central prepares a quick pre-visit summary with relevant points and syncs visit attendance to payroll.",
    replyLink: { label: "See Field Sales Software", href: "#product-fsm" },
    voice: "Prepared before stepping into the hospital.",
  },
  {
    label: "LIMS",
    alert: "Morning lab rush · Walk-in and corporate check-up samples arriving.",
    reply: "10-second phone lookup, barcoded vials, automatic abnormal value alerts, and instant B2B billing.",
    replyLink: { label: "See LIMS", href: "#product-dlabs" },
    voice: "Faster reports with zero billing mistakes.",
  },
];

const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Medcy Hospitals", src: "/partners/medcy_hospitals_nobg.png" },
  { name: "Vizag IVF Centre", src: "/partners/vizagivf_logo_nobg.png" },
  { name: "Medcy IVF", src: "/partners/medcy_ivf_nobg.png" },
  { name: "ORCA", src: "/partners/orca_logo_nobg.png" },
  { name: "Sri Venkateswara Hospital", src: "/partners/sri_venkateswara_logo_nobg.png" },
  { name: "Kavety Multispeciality Hospital", src: "/partners/kavety_hospital_logo.png" },
  { name: "Global Physio", src: "/partners/global_physio_logo.png" },
  { name: "VD Clinic", src: "/partners/vd_clinic_logo.png" },
  { name: "Surya Hospital", src: "/partners/surya_hospital_logo.png" },
  { name: "Sai Diagnostics", src: "/partners/sai_diagnostics_logo.png" },
];

const MARKET_CHALLENGES: MarketChallenge[] = [
  {
    num: "01",
    title: "Front-Desk Overload & Patient Drop-Offs",
    pain: "Patients struggle to pick the right department, clinic phone lines stay busy, and post-visit follow-ups fall through the cracks.",
  },
  {
    num: "02",
    title: "Unprepared Field Visits & Manual Attendance",
    pain: "Field reps meet doctors without visit context, while paper attendance and manual field logs delay monthly payroll.",
  },
  {
    num: "03",
    title: "Lab Delays & Corporate Billing Errors",
    pain: "Manual sample logs, unflagged abnormal lab values, and spreadsheet discount calculations cost diagnostic labs time and revenue.",
  },
  {
    num: "04",
    title: "Costly & Disconnected Online Visibility",
    pain: "Clinics overpay agencies for basic Google Business Profile upkeep while dealing with scattered referrals and outdated websites.",
  },
];

const DIGITAL_SOLUTIONS: ProductCardData[] = [
  {
    id: "dfo",
    anchorId: "product-dfo",
    name: "Patient Experience",
    summary: "Deliver a better experience for patients and smoother front-end digital operations across WhatsApp and reception.",
    imageUrl: "/solutions/patient_experience_reception.jpg",
    imageAlt: "Clinic front desk staff welcoming a patient at reception",
    href: "/solutions/patient-experience",
  },
  {
    id: "fsm",
    anchorId: "product-fsm",
    name: "Field Sales Operation Software",
    summary: "Manage field sales visits, GPS attendance, payroll, and AI pre-visit briefings in one connected system.",
    imageUrl: "/images/images/field_sales_management.jpg",
    imageAlt: "Field representative using mobile map software before a hospital visit",
    href: "/solutions/field-sales-operations",
  },
  {
    id: "dlabs",
    anchorId: "product-dlabs",
    name: "LIMS",
    summary: "Digitize walk-in lab check-in, barcoded samples, abnormal result alerts, and automated B2B billing.",
    imageUrl: "/solutions/lims.png",
    imageAlt: "Clinical pathology laboratory with automated analyzers and monitoring screens",
    href: "/solutions/lims",
  },
];

const DIGITAL_SERVICES: ServiceCardData[] = [
  {
    id: "gbp",
    badge: "Simple & Low-Cost",
    title: "Google Business Profile (GBP)",
    summary: "Google made GBP simple—so we keep it effortless and very affordable with guided review prompts.",
    points: [
      "Simple patient prompts that generate authentic, keyword-rich 5-star reviews.",
      "Clean clinic, department & doctor profiles tuned for Google Maps and AI search.",
    ],
    outcome: "More local patient calls without heavy agency fees.",
  },
  {
    id: "seo",
    badge: "Organic Growth",
    title: "Healthcare SEO",
    summary: "Help nearby patients find your doctors and treatments first on Google Search.",
    points: [
      "Specialty and symptom pages written in clear language patients actually search.",
      "Fast mobile structure that turns search visitors into booked OP visits.",
    ],
    outcome: "Steady organic enquiries every month.",
  },
  {
    id: "affiliate",
    badge: "sBLOOM + Sales Central",
    title: "Affiliate Referral Network",
    summary: "Pay only when referred patients actually visit your lab or clinic and complete a bill.",
    points: [
      "Easy referral portals in English and Telugu with verified bill matching.",
      "Sales Central guides patient matching to the right doctor and nearby lab safely.",
    ],
    outcome: "Zero upfront ad waste—pay strictly on real visits.",
  },
  {
    id: "influencer",
    badge: "Influencer Hub",
    title: "Healthcare Creator Campaigns",
    summary: "Structured, fixed-fee collaborations with health creators—no messy DMs or surprise revisions.",
    points: [
      "Clear campaign briefs, locked deliverables, and capped review rounds.",
      "Milestone-based payouts with full transparency for clinics and brands.",
    ],
    outcome: "Predictable awareness campaigns with clean ROI.",
  },
  {
    id: "web-infra",
    badge: "Managed Setup",
    title: "Clinic Websites & Infrastructure",
    summary: "Everything your clinic needs online—built, hosted, and kept secure for you.",
    points: [
      "Modern mobile-friendly clinic websites with doctor profiles and instant booking.",
      "Official WhatsApp Business setup, domains, cloud hosting, SSL & daily backups.",
    ],
    outcome: "A reliable 24/7 digital front door with zero tech headaches.",
  },
];

const CANVAS_DATA: {
  title: string;
  text: string;
  steps: CanvasStep[];
  policies: PolicyRule[];
  personas: string[];
  intents: string[];
  channels: ChannelItem[];
  samples: { name: string; size: number }[];
} = {
  title: "MedcyTech Studio",
  text: "See how we combine your clinic's real information with strict safety rules so AI stays helpful and never guesses.",
  steps: [
    {
      title: "1. Your verified clinic info",
      panel: "create",
      text: "Our AI only uses your approved doctor timings, departments, lab tests, and clinic guidelines.",
    },
    {
      title: "2. Built-in safety rules",
      panel: "policies",
      text: "Hard rules ensure prescriptions are never changed and urgent symptoms always go to a real doctor.",
    },
    {
      title: "3. Test common situations",
      panel: "simulate",
      text: "Preview how everyday patient questions and field-rep requests are handled safely before going live.",
    },
    {
      title: "4. Works where your team works",
      panel: "deploy",
      text: "Connects smoothly across WhatsApp, Patient Experience front desk, Field Sales Operation Software, and LIMS.",
    },
  ],
  policies: [
    {
      id: "rx",
      title: "Never alter doctor prescriptions",
      text: "Explains written instructions only—never changes dose or medicines.",
      on: true,
    },
    {
      id: "triage",
      title: "Escalate urgent symptoms immediately",
      text: "Alerts your nurse or doctor right away if a patient reports red-flag pain.",
      on: true,
    },
    {
      id: "margin",
      title: "Keep branch pricing private",
      text: "Only authorized field staff see commercial margins—never shared outside.",
      on: true,
    },
    {
      id: "router",
      title: "Match patients by medical need",
      text: "Suggests the right specialist and nearby lab first—never biased by payout.",
      on: true,
    },
  ],
  personas: ["New patient", "Follow-up visit", "Urgent symptom", "Field rep", "Referral partner"],
  intents: ["Find specialist", "OP token", "Post-care question", "Hospital visit brief", "Lab booking"],
  channels: [
    { id: "opdesk", label: "Patient Experience", detail: "WhatsApp & Clinic Queue", icon: "whats", on: true },
    { id: "fsm", label: "Field Sales Operation Software", detail: "Field Team App", icon: "globe", on: true },
    { id: "sbloom", label: "sBLOOM Referrals", detail: "Guided Patient Intake", icon: "chat", on: true },
    { id: "dlabs", label: "LIMS", detail: "Lab Orders & Reports", icon: "phone", on: true },
  ],
  samples: [
    { name: "clinic-doctors-schedule.json", size: 128000 },
    { name: "patient-safety-rules.md", size: 24500 },
    { name: "lab-test-packages.pdf", size: 240000 },
  ],
};

const AI_CORE_STEPS = [
  {
    id: "input",
    step: "01",
    title: "User Input",
    hint: "Natural questions & requests",
    message: "Understands everyday questions clearly without rigid menus or technical terms.",
    tone: "light" as const,
  },
  {
    id: "core",
    step: "02",
    title: "Sales Central AI",
    hint: "Verified data · Guardrails & rules",
    message: "Evaluates verified knowledge, privacy boundaries, and strict safety rules in real time.",
    tone: "dark" as const,
  },
  {
    id: "action",
    step: "03",
    title: "Safe Action",
    hint: "Clear output & human escalation",
    message: "Delivers accurate guidance automatically and escalates critical cases to a human.",
    tone: "accent" as const,
  },
];

const WALKTHROUGH_SCENARIOS: WalkthroughScenario[] = [
  {
    id: "sakhi",
    tabLabel: "Patient Help (Sakhi AI)",
    caller: "Ananya Verma (Sample)",
    agentLabel: "Patient Experience AI",
    callerLabel: "Patient (Sample)",
    topic: "WhatsApp Follow-Up & Doctor Alert",
    memory: ["Rule: Never diagnose", "Rule: Never change prescription"],
    outcome: "4:15 PM front-desk slot held · Clinic nurse alerted",
    lines: [
      {
        who: "caller",
        mood: -0.65,
        text: "Hi, I visited last week for knee pain and swelling came back today. Should I double my tablet?",
      },
      {
        who: "agent",
        mood: -0.35,
        memory: "Safety check: Dosage question blocked",
        text: "I can't change your medicine dose. Please follow your written prescription while I alert Dr. Nair's desk right now.",
      },
      {
        who: "caller",
        mood: -0.1,
        text: "Okay, can I come in today without waiting hours?",
      },
      {
        who: "agent",
        mood: 0.45,
        memory: "OP Desk: 4:15 PM priority token held",
        text: "I've updated the clinic nurse and held a 4:15 PM OP Desk slot for you. Reply YES to confirm.",
      },
      {
        who: "caller",
        mood: 0.85,
        text: "YES, thank you—glad I checked first.",
      },
    ],
  },
  {
    id: "sales-central",
    tabLabel: "Guided Routing (Sales Central)",
    caller: "Ravi / Advisor (Sample)",
    agentLabel: "Sales Central",
    callerLabel: "Advisor (Sample)",
    topic: "Plain-Language Symptom Routing",
    memory: ["Doctor-first matching active", "Private margins hidden"],
    outcome: "Matched to General Physician + single-stop nearby lab",
    lines: [
      {
        who: "caller",
        mood: -0.45,
        text: "Naku morning nunchi stomach pain and mild fever undi—which doctor or test should we book?",
      },
      {
        who: "agent",
        mood: -0.15,
        memory: "Understood Telugu-English · Checking urgent signs",
        text: "Got it—pain since morning with mild fever. Any severe vomiting or sharp right-side pain?",
      },
      {
        who: "caller",
        mood: 0.1,
        text: "No vomiting, just dull ache and tiredness.",
      },
      {
        who: "agent",
        mood: 0.55,
        memory: "Matched: General Physician + Nearby Single-Stop Lab",
        text: "Matched to an accredited General Physician nearby and a single-stop lab slot. Ready-to-send WhatsApp summary prepared.",
      },
      {
        who: "caller",
        mood: 0.9,
        text: "Super, sharing the booking details now.",
      },
    ],
  },
];

const WHO_WE_SERVE = [
  {
    customer: "Clinics & OPDs",
    tech: "Patient Experience & GBP",
    focus: "More bookings & calmer reception desks.",
    icon: Stethoscope,
  },
  {
    customer: "Multi-Specialty Hospitals",
    tech: "Patient Experience, Field Sales & LIMS",
    focus: "Connected queues, field teams & pathology.",
    icon: Building2,
  },
  {
    customer: "Diagnostic Labs",
    tech: "LIMS",
    focus: "Fast check-ins, barcoding & error-free billing.",
    icon: FlaskConical,
  },
  {
    customer: "Field & Pharma Teams",
    tech: "Field Sales Operation Software",
    focus: "GPS check-ins, payroll & pre-visit briefs.",
    icon: MapPin,
  },
  {
    customer: "Healthcare Partners",
    tech: "Digital Services",
    focus: "Guided patient referrals & creator campaigns.",
    icon: Users,
  },
];

/* ------------------------------------------------------------------ helpers */

function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v));
}

function isEmail(s: string) {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(s.trim());
}

function formatClock(sec: number) {
  const s = Math.max(0, Math.round(sec));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

function formatBytes(n: number) {
  if (n < 1024) return Math.round(n) + " B";
  if (n < 1024 * 1024) return Math.round(n / 1024) + " KB";
  return (n / 1048576).toFixed(1) + " MB";
}

function chunksFor(bytes: number) {
  return Math.max(1, Math.ceil(bytes / 1800));
}

function splitWords(t: string) {
  return t.split(/\s+/).filter(Boolean);
}

function initials(name: string) {
  const p = splitWords(name.replace(/\(.*?\)/g, ""));
  if (!p.length) return "?";
  return ((p[0][0] || "") + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
}

function stepAt(p: number, n: number) {
  return clamp(Math.floor(clamp(p, 0, 1) * n), 0, n - 1);
}

function stepLocal(p: number, n: number, i: number) {
  return clamp(p * n - i, 0, 1);
}

function sensitivityLabel(v: number) {
  if (v < 34) return "Escalate quickly";
  if (v < 67) return "Balanced";
  return "Strict human review";
}

function mulberry32(seed: number) {
  let a = seed | 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulateScenarios(
  count: number,
  o: { seed: number; personas: string[]; intents: string[]; policies: number; sensitivity: number }
) {
  const rnd = mulberry32(o.seed);
  const pool = o.personas.length ? o.personas : ["Patient"];
  const intents = o.intents.length ? o.intents : ["Enquiry"];
  const hard = (p: string) => (/urgent|follow-up/i.test(p) ? 0.06 : /rep|partner/i.test(p) ? 0.02 : 0);
  const handoffBase = 0.05 + (clamp(o.sensitivity, 0, 100) / 100) * 0.14;
  const flagBase = Math.max(0.01, 0.07 - clamp(o.policies, 0, 4) * 0.014);
  const rows: SimRow[] = [];
  let resolved = 0;
  let handoff = 0;
  let flagged = 0;
  for (let i = 0; i < count; i++) {
    const persona = pool[Math.floor(rnd() * pool.length)];
    const intent = intents[Math.floor(rnd() * intents.length)];
    const r = rnd();
    const h = hard(persona);
    let outcome: SimRow["outcome"] = "resolved";
    if (r < flagBase + h * 0.4) outcome = "flagged";
    else if (r < flagBase + h * 0.4 + handoffBase + h) outcome = "handoff";
    if (outcome === "resolved") resolved++;
    else if (outcome === "handoff") handoff++;
    else flagged++;
    rows.push({ id: i + 1, persona, intent, outcome, ms: Math.round(240 + rnd() * 420) });
  }
  return { calls: rows, resolved, handoff, flagged };
}

function tally(rows: SimRow[], upto: number) {
  let resolved = 0;
  let handoff = 0;
  let flagged = 0;
  const n = clamp(Math.floor(upto), 0, rows.length);
  for (let i = 0; i < n; i++) {
    const o = rows[i].outcome;
    if (o === "resolved") resolved++;
    else if (o === "handoff") handoff++;
    else flagged++;
  }
  return { done: n, resolved, handoff, flagged };
}

function callTimeline(lines: { text: string }[], wps = 2.6, gap = 0.65) {
  let t = 0.4;
  const marks = lines.map((l) => {
    const d = Math.max(1.6, splitWords(l.text).length / wps);
    const m = { start: t, end: t + d };
    t += d + gap;
    return m;
  });
  return { marks, total: t };
}

function lineAt(marks: { start: number; end: number }[], t: number) {
  let idx = -1;
  for (let i = 0; i < marks.length; i++) if (marks[i].start <= t) idx = i;
  return idx;
}

function litWords(text: string, local: number) {
  const n = splitWords(text).length;
  return clamp(Math.ceil(n * clamp(local, 0, 1)), 0, n);
}

function moodAt(lines: { mood: number }[], marks: { start: number }[], t: number) {
  if (!lines.length) return 0;
  if (t <= marks[0].start) return lines[0].mood;
  for (let i = 0; i < marks.length - 1; i++) {
    if (t < marks[i + 1].start) {
      const k = clamp((t - marks[i].start) / (marks[i + 1].start - marks[i].start), 0, 1);
      const e = k * k * (3 - 2 * k);
      return lines[i].mood + (lines[i + 1].mood - lines[i].mood) * e;
    }
  }
  return lines[lines.length - 1].mood;
}

function sentimentPath(
  lines: { mood: number }[],
  marks: { start: number }[],
  total: number,
  t: number,
  w: number,
  h: number,
  samples = 60
) {
  let d = "";
  let x = 0;
  let y = h / 2;
  const upto = clamp(t, 0, total);
  for (let k = 0; k <= samples; k++) {
    const tt = Math.min((k / samples) * total, upto);
    const v = moodAt(lines, marks, tt);
    x = (tt / total) * w;
    y = h / 2 - v * (h / 2 - 5);
    d += (k ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    if (tt >= upto) break;
  }
  return { d, x, y };
}

function moodLabel(v: number) {
  if (v < -0.4) return "Listening";
  if (v < 0.05) return "Checking Safety";
  if (v < 0.5) return "Guided";
  return "Completed";
}

function ridgePath(seed: number, base: number, amp: number, w = 1600, h = 900) {
  const rnd = mulberry32(seed);
  const ph = rnd() * 6.283;
  const n = 40;
  let d = "M0 " + h;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w;
    const y =
      base -
      amp *
        (0.55 * Math.sin(i * 0.33 + ph) + 0.3 * Math.sin(i * 0.91 + ph * 2) + 0.15 * (rnd() * 2 - 1));
    d += " L" + x.toFixed(1) + " " + y.toFixed(1);
  }
  return d + " L" + w + " " + h + " Z";
}

/* ------------------------------------------------------------------ styles */

const MEDCY_TEMPLATE_CSS = `
.cnl-root{--cnl-bg:#F3F8F6;--cnl-night-bg:#0C1F1B;--cnl-accent:#D96B43;--cnl-agent:#0F7C6E;--cnl-ink:#11231E;--cnl-mute:#4B635B;--cnl-faint:#718A81;--cnl-line:rgba(17,35,30,.1);--cnl-soft:#E4EFEA;--cnl-card:#FFFFFF;--cnl-card-ink:#11231E;--cnl-card-mute:#526961;--cnl-card-line:rgba(17,35,30,.09);--cnl-card-soft:#EDF5F2;--cnl-dark:#0D211C;--cnl-serif:"Instrument Serif","Playfair Display","Newsreader",Georgia,serif;--cnl-sans:"Inter Tight","Inter",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;--cnl-mono:"JetBrains Mono","SF Mono",ui-monospace,Menlo,Consolas,monospace;--cnl-in:24px;--cnl-r:16px;--cnl-sp:1;--cnl-ease:cubic-bezier(.22,1,.36,1);position:relative;background:var(--cnl-bg);color:var(--cnl-ink);font-family:var(--cnl-sans);font-size:15px;line-height:1.55;overflow-x:clip;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;isolation:isolate}
.cnl-root :where(*,*::before,*::after){box-sizing:border-box}
.cnl-root :where(h1,h2,h3,h4,p,ol,ul,figure,blockquote){margin:0;padding:0}
.cnl-root :where(ol,ul){list-style:none}
.cnl-root :where(a){color:inherit;text-decoration:none}
.cnl-root :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
.cnl-root :where(input,select,textarea){font:inherit;color:inherit}
.cnl-root :where(a,button,input,textarea,label,[tabindex]):focus-visible{outline:2px solid var(--cnl-agent);outline-offset:3px;border-radius:8px}
.cnl-root [data-sec]{scroll-margin-top:80px}
.cnl-svg{display:block;max-width:none;flex:none}
.cnl-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.cnl-kicker{display:inline-flex;align-items:center;gap:10px;font:500 11px/1 var(--cnl-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--cnl-ink)}
.cnl-kicker::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--cnl-accent);box-shadow:0 0 0 4px color-mix(in oklab,var(--cnl-accent) 18%,transparent)}

.cnl-nav{position:sticky;top:0;z-index:40;height:76px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;padding:0 28px;transition:background-color .35s,box-shadow .35s,transform .5s var(--cnl-ease)}
.cnl-nav.is-scrolled{background:color-mix(in oklab,var(--cnl-bg) 88%,transparent);-webkit-backdrop-filter:blur(14px) saturate(1.25);backdrop-filter:blur(14px) saturate(1.25);box-shadow:0 1px 0 var(--cnl-line)}
.cnl-nav.is-hidden{transform:translateY(-102%)}
.cnl-brand{display:inline-flex;align-items:center;gap:10px;font-size:18px;font-weight:600;letter-spacing:-.025em;min-width:150px;justify-self:start}
.cnl-brand img{height:48px;width:auto;max-width:none;display:block;object-fit:contain}
.cnl-links{position:relative;display:flex;align-items:center;gap:2px;margin:0;justify-self:center}
.cnl-links::before{content:"";position:absolute;top:0;left:0;height:34px;width:var(--cnl-lw,0px);transform:translateX(var(--cnl-lx,0px));border-radius:999px;background:var(--cnl-soft);opacity:var(--cnl-lo,0);transition:transform .4s var(--cnl-ease),width .4s var(--cnl-ease),opacity .25s}
.cnl-link{position:relative;height:34px;display:inline-flex;align-items:center;padding:0 12px;font-size:13.5px;color:var(--cnl-mute);border-radius:999px;transition:color .2s;white-space:nowrap}
.cnl-link:hover{color:var(--cnl-ink)}
.cnl-nav-end{display:flex;align-items:center;gap:14px;justify-self:end}
.cnl-signin{font-size:13.5px;color:var(--cnl-mute);transition:color .2s;white-space:nowrap}
.cnl-signin:hover{color:var(--cnl-ink)}
.cnl-burger{display:none;width:38px;height:38px;border-radius:999px;align-items:center;justify-content:center;background:var(--cnl-soft)}
.cnl-sheet{position:fixed;inset:0;z-index:60;background:var(--cnl-bg);display:flex;flex-direction:column;padding:16px 20px 28px;animation:cnl-fade .35s var(--cnl-ease)}
.cnl-sheet-top{display:flex;align-items:center;justify-content:space-between;height:44px}
.cnl-sheet-links{display:flex;flex-direction:column;gap:6px;margin-top:32px}
.cnl-sheet-links a{font-family:var(--cnl-serif);font-size:36px;line-height:1.18;letter-spacing:-.02em;animation:cnl-rise .6s var(--cnl-ease) both}
.cnl-sheet-end{margin-top:auto;display:flex;gap:12px;align-items:center}

.cnl-pill{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:36px;padding:0 18px;border-radius:999px;background:var(--cnl-ink);color:var(--cnl-bg);font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;transition:background-color .25s,box-shadow .3s;box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 6px 18px -8px rgba(12,31,27,.45)}
.cnl-pill.is-lg{height:46px;padding:0 24px;font-size:14.5px}
.cnl-pill.is-light{background:#fff;color:#0C1F1B}
.cnl-pill.is-outline{background:rgba(255,255,255,.82);color:var(--cnl-ink);box-shadow:inset 0 0 0 1px rgba(17,35,30,.15),0 6px 18px -10px rgba(12,31,27,.18)}
.cnl-pill:disabled{opacity:.45;cursor:not-allowed}
.cnl-roll{position:relative;display:inline-block;overflow:hidden;height:1.3em;line-height:1.3em}
.cnl-roll>span{display:block;transition:transform .5s var(--cnl-ease)}
.cnl-roll::after{content:attr(data-t);position:absolute;left:0;top:100%;transition:transform .5s var(--cnl-ease)}
.cnl-pill:hover .cnl-roll>span,.cnl-pill:hover .cnl-roll::after{transform:translateY(-100%)}

.cnl-hero{min-height:calc(100svh - 76px);display:flex;flex-direction:column;justify-content:space-between;padding:24px 0 0}
.cnl-hero-copy{display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 20px}
.cnl-badge{display:inline-flex;align-items:center;gap:10px;height:30px;padding:0 12px 0 13px;border-radius:999px;background:var(--cnl-soft);font:500 10.5px/1 var(--cnl-mono);letter-spacing:.07em;text-transform:uppercase;color:var(--cnl-ink);margin-bottom:16px;transition:background-color .25s}
.cnl-badge:hover{background:color-mix(in oklab,var(--cnl-soft) 70%,var(--cnl-ink) 8%)}
.cnl-badge-dot{position:relative;width:7px;height:7px;border-radius:50%;background:var(--cnl-agent)}
.cnl-badge-dot::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:1px solid var(--cnl-agent);opacity:0;animation:cnl-ping 2.6s var(--cnl-ease) infinite}
.cnl-title{font-family:var(--cnl-serif);font-weight:400;font-size:clamp(38px,5.6vw,68px);line-height:1.03;letter-spacing:-.028em;color:var(--cnl-ink)}
.cnl-line{display:block;overflow:hidden;padding:0 .06em .1em;margin-bottom:-.1em}
.cnl-line-in{display:inline-block;transform-origin:0 100%}
.cnl-sub{margin-top:16px;max-width:56ch;font-size:15.5px;line-height:1.65;color:var(--cnl-mute)}
.cnl-hero-cta{margin-top:20px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.cnl-hero-stage{margin-top:30px;position:relative}
.cnl-vista.cnl-hero-vista{border-radius:0;clip-path:inset(0 var(--cnl-in) round var(--cnl-r))}

.cnl-vista{position:relative;overflow:hidden;border-radius:16px;background:#2C584D;isolation:isolate;contain:paint}
.cnl-vista-media{position:absolute;left:0;right:0;top:-8%;bottom:-8%;will-change:transform}
.cnl-vista-drift{position:absolute;inset:0;will-change:transform}
.cnl-ridges{position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none}
.cnl-vista-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(12,31,27,.06) 25%,rgba(12,31,27,.38))}

.cnl-chat{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px 20px 68px}
.cnl-b{flex:none;display:flex;gap:10px;border-radius:14px;font-size:13px;line-height:1.48;box-shadow:0 24px 50px -24px rgba(0,0,0,.55),0 2px 6px -2px rgba(0,0,0,.16)}
.cnl-b-dot{width:7px;height:7px;border-radius:50%;flex:none;margin-top:.52em}
.cnl-b-alert{background:var(--cnl-dark);color:#F3F8F6;padding:12px 16px;max-width:380px;margin-left:72px}
.cnl-b-alert .cnl-b-dot{background:var(--cnl-accent)}
.cnl-b-agent{position:relative;background:#fff;color:#11231E;max-width:400px;margin-right:48px}
.cnl-b-agent .cnl-b-dot{background:var(--cnl-agent)}
.cnl-b-in{display:flex;gap:10px;padding:13px 16px}
.cnl-b-text [data-w]{display:inline-block}
.cnl-b-link{display:inline-flex;align-items:center;gap:5px;margin-top:7px;color:var(--cnl-agent);font-weight:600;font-size:12.5px}
.cnl-b-link:hover{text-decoration:underline;text-underline-offset:3px}
.cnl-typing{position:absolute;left:16px;top:50%;transform:translateY(-50%);width:56px;height:30px;display:flex;align-items:center;justify-content:center;gap:4px;opacity:0;visibility:hidden;pointer-events:none}
.cnl-typing i{width:5px;height:5px;border-radius:50%;background:#718A81;animation:cnl-bob 1s ease-in-out infinite}
.cnl-typing i:nth-child(2){animation-delay:.15s}
.cnl-typing i:nth-child(3){animation-delay:.3s}
.cnl-voice{flex:none;display:inline-flex;align-items:center;gap:10px;min-height:36px;padding:7px 14px;border-radius:999px;background:var(--cnl-dark);color:#F3F8F6;font-size:12.5px;line-height:1.35;max-width:min(440px,100%);box-shadow:0 24px 50px -24px rgba(0,0,0,.55)}
.cnl-voice [data-w]{display:inline-block}
.cnl-eq{display:flex;align-items:center;gap:2px;height:14px;flex:none}
.cnl-eq i{width:2px;height:100%;border-radius:2px;background:currentColor;transform-origin:50% 50%;animation:cnl-eq .9s ease-in-out infinite}
.cnl-eq i:nth-child(2){animation-delay:-.3s}
.cnl-eq i:nth-child(3){animation-delay:-.6s}
.cnl-eq i:nth-child(4){animation-delay:-.15s}
.cnl-powered{flex:none;display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:rgba(255,255,255,.82);margin-top:0}
.cnl-powered b{font-weight:600;color:#fff;letter-spacing:-.01em}
.cnl-scenes{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:6px;padding:4px;border-radius:999px;background:rgba(12,31,27,.52);border:1px solid rgba(255,255,255,.14);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);max-width:calc(100% - 24px);overflow-x:auto}
.cnl-scene{position:relative;height:30px;padding:0 14px;white-space:nowrap;border-radius:999px;font-size:12px;color:rgba(255,255,255,.82);overflow:hidden;transition:background-color .3s,color .3s}
.cnl-scene:hover{color:#fff}
.cnl-scene[aria-pressed=true]{background:rgba(255,255,255,.18);color:#fff}
.cnl-scene i{position:absolute;left:12px;right:12px;bottom:4px;height:1.5px;border-radius:2px;background:#fff;transform-origin:0 50%;transform:scaleX(0)}
.cnl-scene[aria-pressed=true] i{transform:scaleX(var(--cnl-cp,0))}

.cnl-logos{padding:72px 0 24px;text-align:center}
.cnl-logos-label{font-size:13px;color:var(--cnl-faint);margin-bottom:28px;padding:0 20px}
.cnl-marquee{position:relative;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.cnl-track{display:flex;align-items:center;width:max-content;animation:cnl-marquee 42s linear infinite}
.cnl-marquee:hover .cnl-track{animation-play-state:paused}
.cnl-logo{display:flex;align-items:center;justify-content:center;height:56px;padding:0 36px;filter:grayscale(.35);opacity:.72;transition:filter .45s,opacity .45s,transform .45s var(--cnl-ease)}
.cnl-logo:hover{filter:none;opacity:1;transform:translateY(-2px)}
.cnl-logo-img{display:block;max-width:none;height:34px;width:auto;object-fit:contain}

.cnl-sec{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:78px 24px 44px;max-width:1240px;margin:0 auto}
.cnl-way{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:78px 24px 44px;text-align:center;max-width:1160px;margin:0 auto}
.cnl-paths-sec{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:78px 24px 48px}
.cnl-h2{font-family:var(--cnl-serif);font-weight:400;font-size:clamp(30px,3.8vw,46px);line-height:1.08;letter-spacing:-.025em;margin-top:12px;color:var(--cnl-ink)}
.cnl-h2 span{display:block}
.cnl-h2 [data-word]{display:inline}
.cnl-sec-head{text-align:center;display:flex;flex-direction:column;align-items:center;max-width:740px;margin:0 auto}
.cnl-sec-text{margin-top:10px;max-width:56ch;font-size:14.5px;line-height:1.65;color:var(--cnl-mute)}

.cnl-market-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:26px;text-align:left}
.cnl-market-item{background:var(--cnl-card);border:1px solid var(--cnl-card-line);border-radius:16px;padding:18px 22px;display:flex;flex-direction:column;gap:6px;box-shadow:0 12px 32px -26px rgba(12,31,27,.16)}
.cnl-market-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.cnl-market-pain{font-size:13.5px;color:var(--cnl-card-mute);line-height:1.5}
.cnl-market-claim{font-size:14px;color:var(--cnl-ink);font-weight:500;line-height:1.5}

.cnl-tracks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;max-width:760px;width:100%;margin:30px auto 0;text-align:left}
.cnl-track-box{aspect-ratio:1/1;padding:26px;border-radius:16px;background:var(--cnl-card);border:1px solid var(--cnl-card-line);display:flex;flex-direction:column;justify-content:space-between;gap:14px;box-shadow:0 16px 38px -28px rgba(12,31,27,.18);transition:transform .3s var(--cnl-ease)}
.cnl-track-box:hover{transform:translateY(-3px)}
.cnl-track-box.is-primary{border-color:rgba(15,124,110,.32);background:linear-gradient(135deg,#FFFFFF,#EDF7F4)}
.cnl-track-box h3{font-family:var(--cnl-serif);font-size:27px;font-weight:400;color:var(--cnl-ink);margin-top:12px;line-height:1.15}
.cnl-track-box p{font-size:13.5px;color:var(--cnl-card-mute);margin-top:8px;line-height:1.5}

.cnl-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:24px}
.cnl-grid-services{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:22px}
.cnl-card{background:var(--cnl-card);border:1px solid var(--cnl-card-line);border-radius:16px;padding:18px 20px;box-shadow:0 18px 45px -32px rgba(12,31,27,.18);display:flex;flex-direction:column;justify-content:space-between;transition:transform .35s var(--cnl-ease),box-shadow .35s var(--cnl-ease)}
.cnl-card:hover{transform:translateY(-3px);box-shadow:0 26px 55px -30px rgba(12,31,27,.24)}
.cnl-card.is-soft{background:rgba(255,255,255,.82);padding:16px 18px}
.cnl-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.cnl-mono-tag{font:500 10px/1 var(--cnl-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--cnl-faint)}
.cnl-status-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:999px;font:500 10px/1 var(--cnl-mono);letter-spacing:.04em}
.cnl-status-pill[data-tone=live]{background:rgba(15,124,110,.12);color:#0F7C6E}
.cnl-status-pill[data-tone=pending]{background:var(--cnl-soft);color:var(--cnl-mute)}
.cnl-card-title{font-family:var(--cnl-serif);font-weight:400;font-size:22px;line-height:1.15;letter-spacing:-.02em;color:var(--cnl-ink)}
.cnl-list{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.cnl-list li{display:flex;align-items:flex-start;gap:8px;font-size:12.5px;line-height:1.45;color:var(--cnl-card-mute)}
.cnl-list li i{width:5px;height:5px;border-radius:50%;background:var(--cnl-agent);flex:none;margin-top:6px}
.cnl-value-note{margin-top:10px;padding:8px 10px;border-radius:10px;background:var(--cnl-card-soft);font-size:12px;color:var(--cnl-ink);font-weight:500;line-height:1.4}
.cnl-card-foot{margin-top:12px;padding-top:10px;border-top:1px solid var(--cnl-card-line);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.cnl-prod-link{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--cnl-agent);white-space:nowrap}
.cnl-prod-link:hover{text-decoration:underline;text-underline-offset:3px}

.cnl-canvas{position:relative;min-height:220svh;padding:24px 0}
.cnl-canvas-pin{position:sticky;top:0;min-height:100svh;display:grid;grid-template-columns:minmax(0,4.6fr) minmax(0,7.4fr);gap:44px;align-items:center;padding:76px 40px 32px;max-width:1320px;margin:0 auto}
.cnl-canvas-name{display:flex;align-items:center;gap:14px}
.cnl-canvas-name h3{font-family:var(--cnl-serif);font-size:32px;font-weight:400;letter-spacing:-.02em}
.cnl-orb{position:relative;width:36px;height:36px;border-radius:10px;background:var(--cnl-card);box-shadow:0 0 0 1px var(--cnl-line),0 6px 16px -8px rgba(0,0,0,.22);flex:none}
.cnl-orb::before{content:"";position:absolute;inset:7px;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fff 0 8%,transparent 30%),conic-gradient(from 210deg,#F5B89E,#B7E4D8,#8DBCF0,#A6E5D4,#F5D9A6,#F5B89E);animation:cnl-spin 9s linear infinite}
.cnl-orb.is-sm{width:22px;height:22px;border-radius:50%;box-shadow:none;background:transparent}
.cnl-orb.is-sm::before{inset:0}
.cnl-canvas-text{margin-top:16px;max-width:40ch;font-size:14.5px;line-height:1.75;color:var(--cnl-mute)}
.cnl-steps{margin-top:30px}
.cnl-steps li{position:relative;border-top:1px solid var(--cnl-line)}
.cnl-steps li:last-child{border-bottom:1px solid var(--cnl-line)}
.cnl-step-bar{position:absolute;left:0;right:0;top:-1px;height:1px;overflow:hidden}
.cnl-step-bar i{display:block;height:100%;background:var(--cnl-ink);transform-origin:0 50%;transform:scaleX(0);transition:transform .2s linear}
.cnl-steps li.is-on .cnl-step-bar i{transform:scaleX(var(--cnl-sp,1))}
.cnl-step-btn{display:flex;align-items:baseline;gap:12px;width:100%;padding:15px 0;font-size:15px;color:var(--cnl-mute);transition:color .3s}
.cnl-step-btn:hover,.cnl-steps li.is-on .cnl-step-btn{color:var(--cnl-ink)}
.cnl-step-num{font:400 12.5px/1 var(--cnl-mono);color:var(--cnl-faint);transition:color .3s}
.cnl-steps li.is-on .cnl-step-num{color:var(--cnl-accent)}
.cnl-step-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s var(--cnl-ease)}
.cnl-step-body>div{overflow:hidden}
.cnl-step-body p{padding:0 0 16px 0;font-size:13.5px;line-height:1.7;color:var(--cnl-mute);max-width:42ch;opacity:0;transform:translateY(-6px);transition:opacity .4s,transform .5s var(--cnl-ease)}
.cnl-steps li.is-on .cnl-step-body{grid-template-rows:1fr}
.cnl-steps li.is-on .cnl-step-body p{opacity:1;transform:none;transition-delay:.12s}
.cnl-canvas-vista{height:min(520px,70svh)}

.cnl-app{position:absolute;left:50%;top:50%;width:min(400px,calc(100% - 28px));transform:translate(-50%,-50%);background:var(--cnl-card);color:var(--cnl-card-ink);border-radius:16px;box-shadow:0 40px 90px -30px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.05)}
.cnl-app-head{position:relative;display:flex;align-items:center;justify-content:center;height:50px;padding:0 14px;border-bottom:1px solid var(--cnl-card-line)}
.cnl-app-head .cnl-orb{position:absolute;left:14px;top:14px}
.cnl-app-title{font-size:13.5px;font-weight:600;letter-spacing:-.01em;animation:cnl-roll-in .55s var(--cnl-ease) both}
.cnl-app-step{position:absolute;right:14px;font:500 10.5px/1 var(--cnl-mono);color:var(--cnl-card-mute);letter-spacing:.04em}
.cnl-app-body{padding:14px 14px 16px;overflow:hidden}
.cnl-seg{position:relative;display:grid;grid-template-columns:repeat(3,1fr);padding:3px;border-radius:9px;background:var(--cnl-card-soft)}
.cnl-seg::before{content:"";position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px) / 3);border-radius:7px;background:var(--cnl-card);box-shadow:0 1px 3px rgba(0,0,0,.12);transform:translateX(calc(var(--cnl-i,0) * 100%));transition:transform .5s var(--cnl-ease)}
.cnl-seg button{position:relative;z-index:1;height:30px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:11.5px;color:var(--cnl-card-mute);border-radius:7px;transition:color .25s}
.cnl-seg button[aria-selected=true]{color:var(--cnl-card-ink);font-weight:600}
.cnl-lbl{margin-top:14px}
.cnl-lbl b{display:block;font-size:12.5px;font-weight:600}
.cnl-lbl span{display:block;font-size:11.5px;color:var(--cnl-card-mute);margin-top:3px}
.cnl-drop{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:108px;margin-top:10px;border:1px dashed color-mix(in oklab,var(--cnl-card-ink) 22%,transparent);border-radius:10px;font-size:11.5px;color:var(--cnl-card-mute);cursor:pointer;transition:border-color .25s,background-color .25s}
.cnl-drop:hover,.cnl-drop.is-over{border-color:var(--cnl-agent);background:color-mix(in oklab,var(--cnl-agent) 6%,transparent)}
.cnl-drop u{text-decoration-color:color-mix(in oklab,currentColor 40%,transparent);text-underline-offset:3px}
.cnl-files{margin-top:10px;display:flex;flex-direction:column;gap:6px}
.cnl-file{display:grid;grid-template-columns:26px 1fr auto;align-items:center;gap:10px;padding:7px 8px;border-radius:9px;background:var(--cnl-card-soft);animation:cnl-rise .45s var(--cnl-ease) both}
.cnl-file>span:first-child{width:26px;height:26px;border-radius:7px;display:flex;align-items:center;justify-content:center;background:var(--cnl-card);color:var(--cnl-card-ink)}
.cnl-file-name{min-width:0}
.cnl-file-name b{display:block;font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cnl-file-name span{display:block;font-size:10.5px;color:var(--cnl-card-mute);font-variant-numeric:tabular-nums}
.cnl-file-bar{display:block;height:2px;margin-top:5px;border-radius:2px;background:var(--cnl-card-line);overflow:hidden}
.cnl-file-bar i{display:block;height:100%;background:var(--cnl-agent);transform-origin:0 50%}
.cnl-x{width:24px;height:24px;border-radius:6px;display:flex;align-items:center;justify-content:center;color:var(--cnl-card-mute)}
.cnl-sample{margin-top:10px;font-size:11.5px;color:var(--cnl-agent);font-weight:600}
.cnl-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 2px;border-bottom:1px solid var(--cnl-card-line)}
.cnl-row:last-of-type{border-bottom:0}
.cnl-row b{display:block;font-size:12.5px;font-weight:600}
.cnl-row span{display:block;font-size:11px;color:var(--cnl-card-mute);margin-top:2px}
.cnl-row-ico{display:flex;align-items:center;gap:10px;min-width:0}
.cnl-row-ico>i{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:var(--cnl-card-soft);flex:none}
.cnl-switch{position:relative;width:32px;height:19px;border-radius:999px;background:color-mix(in oklab,var(--cnl-card-ink) 18%,transparent);flex:none;transition:background-color .3s}
.cnl-switch::after{content:"";position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .4s var(--cnl-ease)}
.cnl-switch[aria-checked=true]{background:var(--cnl-agent)}
.cnl-switch[aria-checked=true]::after{transform:translateX(13px)}
.cnl-range{margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--cnl-card-soft)}
.cnl-range-top{display:flex;justify-content:space-between;align-items:baseline;font-size:12px}
.cnl-range-top b{font-weight:600}
.cnl-range-top span{color:var(--cnl-card-mute);font-size:11px}
.cnl-range input{width:100%;margin:8px 0 0;accent-color:var(--cnl-agent);height:18px}
.cnl-rule{margin-top:10px;font-size:11.5px;line-height:1.55;color:var(--cnl-card-mute)}
.cnl-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.cnl-chip{height:26px;padding:0 10px;border-radius:999px;font-size:11.5px;box-shadow:inset 0 0 0 1px var(--cnl-card-line);color:var(--cnl-card-mute);transition:background-color .25s,color .25s}
.cnl-chip[aria-pressed=true]{background:var(--cnl-card-ink);color:var(--cnl-card);box-shadow:none}
.cnl-run{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:38px;margin-top:12px;border-radius:9px;background:var(--cnl-card-ink);color:var(--cnl-card);font-size:12.5px;font-weight:600}
.cnl-sim-top{display:flex;align-items:baseline;justify-content:space-between;margin-top:12px;font-size:11.5px;color:var(--cnl-card-mute)}
.cnl-sim-top b{font:500 18px/1 var(--cnl-mono);color:var(--cnl-card-ink)}
.cnl-sim-bar{height:3px;border-radius:3px;background:var(--cnl-card-line);margin-top:6px;overflow:hidden}
.cnl-sim-bar i{display:block;height:100%;background:var(--cnl-agent);transform-origin:0 50%}
.cnl-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
.cnl-tile{padding:8px 9px;border-radius:9px;background:var(--cnl-card-soft)}
.cnl-tile b{display:block;font:500 14px/1.1 var(--cnl-mono)}
.cnl-tile span{display:block;font-size:10.5px;color:var(--cnl-card-mute);margin-top:2px}
.cnl-feed{margin-top:8px;display:flex;flex-direction:column;gap:4px;min-height:96px}
.cnl-feed li{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:8px;font-size:11px;padding:5px 8px;border-radius:7px;background:var(--cnl-card-soft)}
.cnl-feed li span{color:var(--cnl-card-mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cnl-feed li code{font:10.5px var(--cnl-mono);color:var(--cnl-card-mute)}
.cnl-tag{font-size:10px;font-weight:600;padding:2px 7px;border-radius:999px;text-transform:capitalize}
.cnl-tag[data-o=resolved]{background:rgba(15,124,110,.14);color:#0F7C6E}
.cnl-tag[data-o=handoff]{background:rgba(42,110,224,.12);color:#1D56B8}
.cnl-tag[data-o=flagged]{background:rgba(217,107,67,.16);color:#B84F2A}
.cnl-checks{margin-top:12px;display:flex;flex-direction:column;gap:7px}
.cnl-checks li{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--cnl-card-mute)}
.cnl-checks li i{width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px var(--cnl-card-line);color:#fff}
.cnl-checks li.is-done{color:var(--cnl-card-ink)}
.cnl-checks li.is-done i{background:var(--cnl-agent);box-shadow:none}
.cnl-golive{margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:rgba(15,124,110,.1);font-size:12px}
.cnl-golive b{display:flex;align-items:center;gap:8px;color:#0F7C6E;font-weight:600}
.cnl-golive button{font-size:11.5px;color:var(--cnl-card-mute);text-decoration:underline}

.cnl-arch{margin-top:24px;background:var(--cnl-card);border:1px solid var(--cnl-card-line);border-radius:16px;padding:18px 20px}
.cnl-arch-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.cnl-arch-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.cnl-arch-step{padding:12px;border-radius:12px;background:var(--cnl-card-soft);border:1px solid var(--cnl-card-line)}
.cnl-arch-step small{display:block;font:500 10px/1 var(--cnl-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--cnl-agent);margin-bottom:4px}
.cnl-arch-step h4{font-size:13.5px;font-weight:600;color:var(--cnl-ink);margin-bottom:3px}
.cnl-arch-step p{font-size:12px;line-height:1.4;color:var(--cnl-card-mute)}

.cnl-call{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:78px 24px 44px;max-width:1240px;margin:0 auto}
.cnl-mode-tabs{display:inline-flex;gap:6px;padding:5px;border-radius:999px;background:var(--cnl-soft);border:1px solid var(--cnl-line);margin-top:16px}
.cnl-mode-tab{height:32px;padding:0 16px;border-radius:999px;font-size:12.5px;font-weight:500;color:var(--cnl-mute);transition:all .25s}
.cnl-mode-tab[aria-pressed=true]{background:var(--cnl-ink);color:var(--cnl-bg)}
.cnl-call-vista{width:100%;max-width:1160px;margin:22px auto 0;height:min(490px,64svh)}
.cnl-call-in{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:18px;padding:36px}
.cnl-player{width:450px;background:rgba(12,31,27,.93);color:#F3F8F6;border-radius:16px;padding:18px;box-shadow:0 40px 90px -30px rgba(0,0,0,.7);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.cnl-player-head{display:flex;align-items:center;gap:11px}
.cnl-avatar{position:relative;width:34px;height:34px;border-radius:50%;overflow:hidden;flex:none;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;background:#1C4339;color:#fff}
.cnl-player-who{min-width:0;flex:1}
.cnl-player-who b{display:block;font-size:13.5px;font-weight:600}
.cnl-player-who span{display:block;font-size:11.5px;color:rgba(255,255,255,.58)}
.cnl-clock{display:inline-flex;align-items:center;gap:7px;font:500 11px/1 var(--cnl-mono);color:rgba(255,255,255,.72)}
.cnl-clock::before{content:"";width:6px;height:6px;border-radius:50%;background:#5B786F}
.cnl-clock.is-live::before{background:var(--cnl-accent);animation:cnl-pulse 1.4s ease-in-out infinite}
.cnl-wave{display:flex;align-items:center;justify-content:space-between;height:40px;margin:12px 2px 6px}
.cnl-wave i{width:3px;height:100%;border-radius:3px;background:rgba(255,255,255,.85);transform:scaleY(.08);transform-origin:50% 50%;transition:background-color .3s}
.cnl-wave[data-who=caller] i{background:#F0A083}
.cnl-wave[data-who=agent] i{background:#73D6C7}
.cnl-tx{position:relative;height:188px;overflow:hidden;margin-top:8px;-webkit-mask-image:linear-gradient(180deg,transparent,#000 12%,#000 78%,transparent);mask-image:linear-gradient(180deg,transparent,#000 12%,#000 78%,transparent)}
.cnl-tx-track{padding:18px 2px 80px}
.cnl-tx-line{padding:7px 0;transition:opacity .5s}
.cnl-tx-line small{display:block;font:500 9.5px/1 var(--cnl-mono);letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.45);margin-bottom:5px}
.cnl-tx-line[data-who=agent] small{color:#73D6C7}
.cnl-tx-line[data-who=caller] small{color:#F0A083}
.cnl-tx-line p{font-size:13.5px;line-height:1.58}
.cnl-tx-line p span{color:rgba(255,255,255,.32);transition:color .25s}
.cnl-tx-line p span.is-lit{color:#fff}
.cnl-tx-line.is-past p span{color:rgba(255,255,255,.58)}
.cnl-tx-line.is-next{opacity:.35}
.cnl-controls{display:flex;align-items:center;gap:10px;margin-top:10px}
.cnl-play{width:36px;height:36px;border-radius:50%;background:#fff;color:#0C1F1B;display:flex;align-items:center;justify-content:center;flex:none}
.cnl-scrub{flex:1;accent-color:#fff;height:18px;margin:0}
.cnl-time{font:500 11px/1 var(--cnl-mono);color:rgba(255,255,255,.65);min-width:74px;text-align:right}
.cnl-outcome{display:flex;align-items:center;gap:8px;margin-top:12px;padding:9px 12px;border-radius:10px;background:rgba(115,214,199,.14);color:#9CE8DC;font-size:12px}
.cnl-mem{width:280px;background:var(--cnl-card);color:var(--cnl-card-ink);border-radius:16px;padding:16px;box-shadow:0 40px 90px -30px rgba(0,0,0,.55);align-self:center}
.cnl-mem h4{margin:0;font:500 10px/1 var(--cnl-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--cnl-card-mute)}
.cnl-mem-list{display:flex;flex-direction:column;gap:6px;margin:12px 0 16px;min-height:130px}
.cnl-mem-list li{display:flex;align-items:center;gap:8px;font-size:12px;padding:7px 9px;border-radius:8px;background:var(--cnl-card-soft)}
.cnl-mem-list li.is-new{box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--cnl-agent) 40%,transparent)}
.cnl-mood{display:flex;align-items:baseline;justify-content:space-between;margin-top:6px}
.cnl-mood b{font-family:var(--cnl-serif);font-weight:400;font-size:22px}
.cnl-mood span{font:500 10.5px/1 var(--cnl-mono);color:var(--cnl-card-mute)}
.cnl-spark{display:block;max-width:none;margin-top:10px;overflow:visible}

.cnl-table-wrap{margin-top:34px;background:var(--cnl-card);border:1px solid var(--cnl-card-line);border-radius:18px;overflow:hidden;box-shadow:0 18px 45px -32px rgba(12,31,27,.16)}
.cnl-table-row{display:grid;grid-template-columns:1.05fr 1.15fr 1.4fr;gap:16px;padding:18px 24px;border-bottom:1px solid var(--cnl-card-line);align-items:center}
.cnl-table-row:last-child{border-bottom:0}
.cnl-table-row.is-head{background:var(--cnl-card-soft);font:600 10.5px/1 var(--cnl-mono);letter-spacing:.09em;text-transform:uppercase;color:var(--cnl-faint);padding:14px 24px}
.cnl-table-row strong{font-size:15px;font-weight:600;color:var(--cnl-ink)}
.cnl-table-row span{font-size:13.5px;color:var(--cnl-card-mute)}

.cnl-cta{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:78px 24px 40px}
.cnl-cta-vista{height:clamp(440px,70svh,580px);width:100%;max-width:1240px;margin:0 auto}
.cnl-cta-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px 22px;color:#fff}
.cnl-cta-in .cnl-kicker{color:#fff}
.cnl-cta-in .cnl-h2{font-size:clamp(38px,5.8vw,68px);color:#fff;text-shadow:0 2px 30px rgba(0,0,0,.25)}
.cnl-cta-in .cnl-sec-text{color:rgba(255,255,255,.84)}
.cnl-form{margin-top:26px;display:flex;align-items:center;gap:6px;width:min(440px,100%);height:52px;padding:5px 5px 5px 18px;border-radius:999px;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.cnl-form input{flex:1;min-width:0;height:100%;border:0;background:transparent;outline:none;color:#fff;font-size:14.5px}
.cnl-form input::placeholder{color:rgba(255,255,255,.68)}
.cnl-form .cnl-pill{height:42px}
.cnl-form-msg{margin-top:12px;min-height:20px;font-size:12.5px;color:rgba(255,255,255,.86)}
.cnl-sent{margin-top:26px;display:inline-flex;align-items:center;gap:10px;height:52px;padding:0 22px;border-radius:999px;background:#fff;color:#0C1F1B;font-size:14px}
.cnl-assure{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 22px;margin-top:18px;font:500 10.5px/1 var(--cnl-mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.78)}
.cnl-assure li{display:flex;align-items:center;gap:7px}

.cnl-foot{padding:80px 28px 0;overflow:hidden}
.cnl-foot-top{display:grid;grid-template-columns:minmax(0,1.4fr) repeat(3,minmax(0,1fr));gap:36px;max-width:1240px;margin:0 auto}
.cnl-foot-brand p{margin-top:14px;max-width:34ch;font-size:13.5px;line-height:1.7;color:var(--cnl-mute)}
.cnl-status{display:inline-flex;align-items:center;gap:8px;margin-top:16px;font-size:12px;color:var(--cnl-mute)}
.cnl-status::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--cnl-agent)}
.cnl-foot h4{margin:0 0 14px;font:500 10.5px/1 var(--cnl-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--cnl-faint)}
.cnl-foot-col li+li{margin-top:9px}
.cnl-foot-col a,.cnl-foot-col button{font-size:13.5px;color:var(--cnl-mute);transition:color .2s}
.cnl-foot-col a:hover,.cnl-foot-col button:hover{color:var(--cnl-ink)}
.cnl-foot-word{margin-top:50px;height:clamp(90px,16vw,230px);overflow:hidden;text-align:center;-webkit-mask-image:linear-gradient(180deg,#000 58%,transparent);mask-image:linear-gradient(180deg,#000 58%,transparent)}
.cnl-foot-word span{display:inline-block;font-family:var(--cnl-serif);font-size:clamp(100px,19vw,270px);line-height:.92;letter-spacing:-.04em;color:var(--cnl-ink)}
.cnl-foot-bottom{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;max-width:1240px;margin:0 auto;padding:22px 0 28px;border-top:1px solid var(--cnl-line);font-size:12.5px;color:var(--cnl-faint)}
.cnl-foot-bottom nav{display:flex;gap:18px}

.cnl-dialog{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(12,31,27,.48);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:cnl-fade .3s both}
.cnl-dialog-box{position:relative;width:min(480px,100%);max-height:calc(100vh - 40px);overflow:auto;background:var(--cnl-card);color:var(--cnl-card-ink);border-radius:18px;padding:26px;box-shadow:0 50px 120px -30px rgba(0,0,0,.6);animation:cnl-pop .5s var(--cnl-ease) both}
.cnl-dialog-box h2{font-family:var(--cnl-serif);font-weight:400;font-size:32px;letter-spacing:-.025em;line-height:1.1}
.cnl-dialog-box>p{margin-top:8px;font-size:13.5px;color:var(--cnl-card-mute);line-height:1.6}
.cnl-dialog-close{position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--cnl-card-mute)}
.cnl-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}
.cnl-field{display:flex;flex-direction:column;gap:6px;min-width:0;font-size:12px;font-weight:500}
.cnl-field.is-wide{grid-column:1/-1}
.cnl-field input,.cnl-field textarea{width:100%;height:40px;padding:0 12px;border-radius:9px;border:0;background:var(--cnl-card-soft);box-shadow:inset 0 0 0 1px var(--cnl-card-line);font-size:13.5px;outline:none}
.cnl-field textarea{height:78px;padding:10px 12px;resize:none}
.cnl-field input:focus,.cnl-field textarea:focus{box-shadow:inset 0 0 0 1.5px var(--cnl-agent)}
.cnl-field.is-bad input{box-shadow:inset 0 0 0 1.5px var(--cnl-accent)}
.cnl-field em{font-style:normal;font-size:11px;color:var(--cnl-accent)}
.cnl-vol{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;padding:4px;border-radius:10px;background:var(--cnl-card-soft)}
.cnl-vol button{height:32px;border-radius:7px;font-size:11.5px;font-weight:500;color:var(--cnl-card-mute)}
.cnl-vol button[aria-checked=true]{background:var(--cnl-card);color:var(--cnl-card-ink);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.cnl-dialog-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:20px}
.cnl-dialog-foot small{font-size:11.5px;color:var(--cnl-card-mute)}
.cnl-done{display:flex;flex-direction:column;align-items:center;text-align:center;padding:24px 4px 8px}
.cnl-done i{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--cnl-agent);color:#fff}
.cnl-done h2{margin-top:18px}
.cnl-done p{margin-top:8px;font-size:13.5px;color:var(--cnl-card-mute);max-width:34ch;line-height:1.6}

@keyframes cnl-ping{0%{transform:scale(.6);opacity:.7}80%,100%{transform:scale(1.8);opacity:0}}
@keyframes cnl-bob{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-3px);opacity:1}}
@keyframes cnl-eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
@keyframes cnl-pulse{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes cnl-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes cnl-spin{to{transform:rotate(360deg)}}
@keyframes cnl-roll-in{from{transform:translateY(60%);opacity:0;filter:blur(4px)}to{transform:none;opacity:1;filter:none}}
@keyframes cnl-rise{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}
@keyframes cnl-pop{from{transform:translateY(10px) scale(.96);opacity:0}to{transform:none;opacity:1}}
@keyframes cnl-fade{from{opacity:0}to{opacity:1}}

@media (max-width:1023px){
.cnl-sec,.cnl-way,.cnl-paths-sec,.cnl-call,.cnl-cta{min-height:auto;padding:72px 24px 48px}
.cnl-canvas{min-height:auto;padding:36px 0}
.cnl-canvas-pin{position:relative;top:auto;min-height:auto;grid-template-columns:1fr;gap:32px;padding:20px 24px}
.cnl-market-grid,.cnl-tracks,.cnl-grid-3,.cnl-grid-services,.cnl-arch-grid{grid-template-columns:1fr}
.cnl-canvas-vista{height:min(520px,70svh)}
.cnl-call-vista{height:auto}
.cnl-call-in{position:relative;flex-direction:column;padding:42px 20px}
.cnl-player,.cnl-mem{width:min(460px,100%)}
.cnl-table-row{grid-template-columns:1fr;gap:6px}
.cnl-table-row.is-head{display:none}
.cnl-foot-top{grid-template-columns:repeat(2,1fr)}
.cnl-foot-brand{grid-column:1/-1}
}
@media (max-width:920px){
.cnl-links,.cnl-signin{display:none}
.cnl-burger{display:inline-flex}
.cnl-nav{display:flex;justify-content:space-between;padding:0 16px;gap:12px}
.cnl-nav-end{margin-left:auto;gap:10px}
}
@media (max-width:640px){
.cnl-root{--cnl-in:12px}
.cnl-brand img{height:38px}
.cnl-track-box{aspect-ratio:auto}
.cnl-paths-sec{min-height:auto;padding:72px 24px 80px}
.cnl-hero{padding-top:28px}
.cnl-chat{padding:24px 16px 68px;gap:10px}
.cnl-b-alert,.cnl-b-agent{margin:0;max-width:min(310px,100%)}
.cnl-b-alert{align-self:flex-end}
.cnl-b-agent{align-self:flex-start}
.cnl-voice{font-size:12px}
.cnl-way,.cnl-sec{padding-top:72px}
.cnl-form{height:auto;flex-direction:column;align-items:stretch;padding:6px;border-radius:22px}
.cnl-form input,.cnl-form .cnl-pill{height:44px}
.cnl-foot-top,.cnl-fields{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){
.cnl-track,.cnl-orb::before,.cnl-badge-dot::after,.cnl-eq i,.cnl-typing i,.cnl-clock.is-live::before{animation:none}
.cnl-roll>span,.cnl-roll::after,.cnl-step-body,.cnl-step-body p,.cnl-logo,.cnl-seg::before,.cnl-switch::after{transition:none}
.cnl-track{flex-wrap:wrap;justify-content:center;width:auto}
}
`;

/* ------------------------------------------------------------------ icons */

const ICONS = {
  chev: <path d="m9 6 6 6-6 6" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
    </>
  ),
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
      <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
  restart: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </>
  ),
  check: <path d="m5 12 5 5 9-10" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 9h16M4 15h16" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  whats: <path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19z" />,
  shield: <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
};

type IconName = keyof typeof ICONS;

function Icon({ name, size = 16, stroke = 1.7 }: { name: IconName; size?: number; stroke?: number }) {
  return (
    <svg
      className="cnl-svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ hooks */

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function useReduced() {
  const [r, setR] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setR(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return r;
}

function useVisible(ref: React.RefObject<HTMLElement | null>, threshold = 0.2) {
  const [v, setV] = React.useState(() => typeof IntersectionObserver === "undefined");
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return v;
}

/* ------------------------------------------------------------------ visual primitives */

function Ridges({ tones }: { tones: string[] }) {
  const id = "cnl" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className="cnl-ridges" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id + "s"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tones[0]} />
          <stop offset="0.7" stopColor={tones[1]} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={"url(#" + id + "s)"} />
      <path d={ridgePath(3, 470, 70)} fill={tones[2]} opacity="0.78" />
      <path d={ridgePath(11, 560, 80)} fill={tones[3]} opacity="0.85" />
      <path d={ridgePath(23, 660, 70)} fill={tones[4]} />
      <path d={ridgePath(41, 780, 60)} fill={tones[5]} />
    </svg>
  );
}

function Vista({
  tones,
  className,
  style,
  children,
}: {
  tones: string[];
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div className={"cnl-vista" + (className ? " " + className : "")} style={style}>
      <div className="cnl-vista-media" data-vista-media="">
        <div className="cnl-vista-drift" data-vista-drift="">
          <Ridges tones={tones} />
        </div>
      </div>
      <div className="cnl-vista-shade" aria-hidden="true" />
      {children}
    </div>
  );
}

function Pill({
  label,
  href,
  onClick,
  size,
  tone,
  type,
  disabled,
  reduced,
}: {
  label: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  size?: "lg";
  tone?: "light" | "outline";
  type?: "submit" | "button";
  disabled?: boolean;
  reduced?: boolean;
}) {
  const ref = React.useRef<HTMLElement | null>(null);
  const cls =
    "cnl-pill" +
    (size ? " is-lg" : "") +
    (tone === "light" ? " is-light" : tone === "outline" ? " is-outline" : "");
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - r.left - r.width / 2) * 0.2,
      y: (e.clientY - r.top - r.height / 2) * 0.28,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const leave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.45)" });
  };
  const inner = (
    <span className="cnl-roll" data-t={label}>
      <span>{label}</span>
    </span>
  );
  if (href) {
    return (
      <a
        ref={(n) => {
          ref.current = n;
        }}
        className={cls}
        href={href}
        onClick={onClick}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      ref={(n) => {
        ref.current = n;
      }}
      className={cls}
      type={type || "button"}
      onClick={onClick}
      disabled={disabled}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {inner}
    </button>
  );
}

function Words({ text }: { text: string }) {
  const ws = splitWords(text);
  return (
    <>
      {ws.map((w, k) => (
        <React.Fragment key={k}>
          <span data-w="">{w}</span>
          {k < ws.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ hero chat */

function HeroChat({
  scenarios,
  reduced,
  onNav,
}: {
  scenarios: HeroScenario[];
  reduced: boolean;
  onNav: (href: string, e?: React.MouseEvent) => void;
}) {
  const [i, setI] = React.useState(0);
  const [hover, setHover] = React.useState(false);
  const wrap = React.useRef<HTMLDivElement | null>(null);
  const alertRef = React.useRef<HTMLDivElement | null>(null);
  const agentRef = React.useRef<HTMLDivElement | null>(null);
  const typingRef = React.useRef<HTMLDivElement | null>(null);
  const bodyRef = React.useRef<HTMLDivElement | null>(null);
  const voiceRef = React.useRef<HTMLDivElement | null>(null);
  const tl = React.useRef<gsap.core.Timeline | null>(null);
  const visible = useVisible(wrap, 0.15);
  const n = scenarios.length;
  const s = scenarios[i % n];

  useIso(() => {
    const a = agentRef.current;
    const c = alertRef.current;
    const v = voiceRef.current;
    const t = typingRef.current;
    const b = bodyRef.current;
    const w = wrap.current;
    if (!a || !c || !v || !t || !b || !w) return;
    const ctx = gsap.context(() => {
      if (reduced) {
        w.style.setProperty("--cnl-cp", "1");
        return;
      }
      const x = gsap.timeline({
        onUpdate: () => w.style.setProperty("--cnl-cp", String(x.progress())),
        onComplete: () => setI((k) => (k + 1) % n),
      });
      x.set([c, a, v, b], { autoAlpha: 0 });
      x.set(t, { autoAlpha: 1 });
      x.fromTo(
        c,
        { y: 18, scale: 0.96, filter: "blur(6px)" },
        { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.75, ease: "expo.out" },
        0.2
      );
      x.fromTo(a, { y: 14, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: "expo.out" }, 0.95);
      x.to(t, { autoAlpha: 0, duration: 0.25 }, 1.65);
      x.set(b, { autoAlpha: 1 }, 1.75);
      x.fromTo(
        b.querySelectorAll("[data-w],[data-link]"),
        { autoAlpha: 0, y: 5 },
        { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.02, ease: "power2.out" },
        1.78
      );
      x.fromTo(v, { y: 12, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "expo.out" }, 2.75);
      x.fromTo(v.querySelectorAll("[data-w]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, stagger: 0.045 }, 2.95);
      x.to({}, { duration: 3.6 });
      x.to([c, a, v], { autoAlpha: 0, y: -12, filter: "blur(6px)", duration: 0.45, stagger: 0.05, ease: "power2.in" });
      tl.current = x;
    }, w);
    return () => {
      ctx.revert();
      tl.current = null;
    };
  }, [i, reduced, n, s.alert, s.reply, s.voice]);

  React.useEffect(() => {
    const x = tl.current;
    if (!x) return;
    if (hover || !visible) x.pause();
    else x.resume();
  }, [hover, visible, i, reduced]);

  return (
    <div
      className="cnl-chat"
      ref={wrap}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      data-chat=""
    >
      <div className="cnl-b cnl-b-alert" ref={alertRef} data-depth="1.3">
        <span className="cnl-b-dot" aria-hidden="true" />
        <p>{s.alert}</p>
      </div>
      <div className="cnl-b cnl-b-agent" ref={agentRef} data-depth="0.8">
        <div className="cnl-typing" ref={typingRef} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="cnl-b-in" ref={bodyRef}>
          <span className="cnl-b-dot" aria-hidden="true" />
          <div>
            <p className="cnl-b-text">
              <Words text={s.reply} />
            </p>
            {s.replyLink.external ? (
              <a className="cnl-b-link" data-link="" href={s.replyLink.href} target="_blank" rel="noopener noreferrer">
                {s.replyLink.label} →
              </a>
            ) : (
              <a className="cnl-b-link" data-link="" href={s.replyLink.href} onClick={(e) => onNav(s.replyLink.href, e)}>
                {s.replyLink.label} →
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="cnl-voice" ref={voiceRef} data-depth="0.4">
        <span className="cnl-eq" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>
          <Words text={s.voice} />
        </span>
      </div>
      <p className="cnl-powered">
        Live product workflow · <b>MedcyTech</b>
      </p>
      <div className="cnl-scenes" role="group" aria-label="Product workflows">
        {scenarios.map((sc, k) => (
          <button key={sc.label} className="cnl-scene" aria-pressed={k === i} onClick={() => setI(k)}>
            {sc.label}
            <i aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ interactive studio canvas */

function IntelligenceCanvas({ tones, reduced }: { tones: string[]; reduced: boolean }) {
  const steps = CANVAS_DATA.steps;
  const n = steps.length;
  const uid = "cnl" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const [active, setActive] = React.useState(0);
  const [pinned, setPinned] = React.useState(false);
  const sec = React.useRef<HTMLElement | null>(null);
  const pin = React.useRef<HTMLDivElement | null>(null);
  const bodyRef = React.useRef<HTMLDivElement | null>(null);
  const trig = React.useRef<ScrollTrigger | null>(null);
  const prevH = React.useRef(0);

  const [mode, setMode] = React.useState(0);
  const [files, setFiles] = React.useState<{ id: number; name: string; size: number; progress: number }[]>([]);
  const [over, setOver] = React.useState(false);
  const [policies, setPolicies] = React.useState(() => CANVAS_DATA.policies.map((p) => ({ ...p })));
  const [sensitivity, setSensitivity] = React.useState(50);
  const [personas, setPersonas] = React.useState(() => CANVAS_DATA.personas.slice(0, 2));
  const [sim, setSim] = React.useState<{
    state: "idle" | "running" | "done";
    done: number;
    runs: number;
    result: { calls: SimRow[]; resolved: number; handoff: number; flagged: number } | null;
  }>({ state: "idle", done: 0, runs: 0, result: null });
  const [channels, setChannels] = React.useState(() => CANVAS_DATA.channels.map((c) => ({ ...c })));
  const [live, setLive] = React.useState(0);

  const addFiles = (list: { name: string; size: number }[]) => {
    const added = list.slice(0, 3).map((f, k) => ({ id: Date.now() + k, name: f.name, size: f.size || 24000, progress: 0 }));
    if (added.length) setFiles((fs) => fs.concat(added).slice(-3));
  };

  React.useEffect(() => {
    if (!files.some((f) => f.progress < 1)) return;
    const id = window.setInterval(
      () => setFiles((fs) => fs.map((f) => (f.progress < 1 ? { ...f, progress: Math.min(1, f.progress + 0.25) } : f))),
      120
    );
    return () => window.clearInterval(id);
  }, [files]);

  const runSim = () => {
    const seed = 41 + sim.runs * 7 + policies.filter((p) => p.on).length * 3;
    const result = simulateScenarios(200, {
      seed,
      personas,
      intents: CANVAS_DATA.intents,
      policies: policies.filter((p) => p.on).length,
      sensitivity,
    });
    setSim((s) => ({ state: "running", done: 0, runs: s.runs + 1, result }));
  };

  React.useEffect(() => {
    if (sim.state !== "running") return;
    const id = window.setInterval(
      () =>
        setSim((s) => {
          const next = Math.min(200, s.done + 25);
          return next >= 200 ? { ...s, state: "done", done: 200 } : { ...s, done: next };
        }),
      90
    );
    return () => window.clearInterval(id);
  }, [sim.state]);

  React.useEffect(() => {
    if (live < 1 || live >= 5) return;
    const id = window.setTimeout(() => setLive((s) => s + 1), 650);
    return () => window.clearTimeout(id);
  }, [live]);

  useIso(() => {
    const s = sec.current;
    if (!s || reduced) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        setPinned(true);
        let cur = 0;
        trig.current = ScrollTrigger.create({
          trigger: s,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const k = stepAt(self.progress, n);
            if (k !== cur) {
              cur = k;
              setActive(k);
            }
            s.style.setProperty("--cnl-sp", String(stepLocal(self.progress, n, k)));
          },
        });
        return () => {
          trig.current = null;
          setPinned(false);
        };
      });
    }, s);
    return () => ctx.revert();
  }, [n, reduced]);

  const panel = steps[active].panel;

  useIso(() => {
    const b = bodyRef.current;
    if (!b || reduced) return;
    const nextH = b.scrollHeight;
    if (prevH.current) {
      gsap.fromTo(b, { height: prevH.current }, { height: nextH, duration: 0.55, ease: "expo.out", clearProps: "height" });
    }
    prevH.current = nextH;
  }, [panel, files.length, sim.state, live, reduced]);

  const choose = (k: number) => {
    setActive(k);
    const t = trig.current;
    if (t && t.end > t.start) {
      const target = t.start + ((k + 0.15) / n) * (t.end - t.start);
      window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    }
  };

  const heads: Record<CanvasStep["panel"], string> = {
    create: "Approved Clinic Info",
    policies: "Safety Guardrails",
    simulate: "Test Common Cases",
    deploy: "Connected Channels",
  };
  const tabs: { label: string; icon: IconName }[] = [
    { label: "OP Desk", icon: "whats" },
    { label: "Sales Central", icon: "bolt" },
    { label: "Referrals", icon: "chat" },
  ];
  const anyOn = channels.some((c) => c.on);
  const t = sim.result ? tally(sim.result.calls, sim.done) : { done: 0, resolved: 0, handoff: 0, flagged: 0 };
  const feed = sim.result && sim.done ? sim.result.calls.slice(Math.max(0, sim.done - 3), sim.done).reverse() : [];
  const checks = [
    "Clinic schedules & tests loaded",
    "Prescription safety rules locked",
    "Doctor & nurse escalation connected",
    "Ready across WhatsApp & Web",
  ];

  let bodyContent: React.ReactNode;
  if (panel === "create") {
    bodyContent = (
      <>
        <div className="cnl-seg" role="tablist" aria-label="Product mode" style={{ "--cnl-i": mode } as React.CSSProperties}>
          {tabs.map((tb, k) => (
            <button key={tb.label} role="tab" aria-selected={k === mode} onClick={() => setMode(k)}>
              <Icon name={tb.icon} size={13} />
              {tb.label}
            </button>
          ))}
        </div>
        <div className="cnl-lbl">
          <b>Load your approved clinic details</b>
          <span>Doctor timings, departments, and lab test catalogs</span>
        </div>
        <label
          className={"cnl-drop" + (over ? " is-over" : "")}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            addFiles(Array.from(e.dataTransfer.files));
          }}
        >
          <input
            type="file"
            multiple
            className="cnl-sr"
            onChange={(e) => {
              addFiles(Array.from(e.target.files || []));
              e.target.value = "";
            }}
          />
          <Icon name="folder" size={18} />
          <span>
            Drop sample files or <u>browse</u>
          </span>
        </label>
        {files.length ? (
          <ul className="cnl-files" aria-live="polite">
            {files.map((f) => (
              <li key={f.id} className="cnl-file">
                <span>
                  <Icon name="doc" size={13} />
                </span>
                <span className="cnl-file-name">
                  <b>{f.name}</b>
                  <span>
                    {f.progress < 1
                      ? "Indexing… " + Math.round(f.progress * 100) + "%"
                      : chunksFor(f.size) + " sections · " + formatBytes(f.size)}
                  </span>
                  {f.progress < 1 ? (
                    <span className="cnl-file-bar">
                      <i style={{ transform: "scaleX(" + f.progress + ")" }} />
                    </span>
                  ) : null}
                </span>
                <button className="cnl-x" aria-label={"Remove " + f.name} onClick={() => setFiles((fs) => fs.filter((x) => x.id !== f.id))}>
                  <Icon name="x" size={13} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <button className="cnl-sample" onClick={() => addFiles(CANVAS_DATA.samples)}>
            Load sample clinic files →
          </button>
        )}
      </>
    );
  } else if (panel === "policies") {
    bodyContent = (
      <>
        {policies.map((p) => (
          <div key={p.id} className="cnl-row">
            <div>
              <b>{p.title}</b>
              <span>{p.text}</span>
            </div>
            <button
              className="cnl-switch"
              role="switch"
              aria-checked={p.on}
              aria-label={p.title}
              onClick={() => setPolicies((ps) => ps.map((x) => (x.id === p.id ? { ...x, on: !x.on } : x)))}
            />
          </div>
        ))}
        <div className="cnl-range">
          <div className="cnl-range-top">
            <b>Doctor escalation speed</b>
            <span>{sensitivityLabel(sensitivity)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={sensitivity}
            aria-label="Doctor escalation speed"
            onChange={(e) => setSensitivity(Number(e.target.value))}
          />
        </div>
        <p className="cnl-rule">
          {policies.filter((p) => p.on).length} of {policies.length} safety rules active.
        </p>
      </>
    );
  } else if (panel === "simulate") {
    bodyContent = (
      <>
        <div className="cnl-lbl" style={{ marginTop: 0 }}>
          <b>Test everyday clinic scenarios</b>
          <span>See how safety rules protect patients and staff</span>
        </div>
        <div className="cnl-chips">
          {CANVAS_DATA.personas.map((p) => (
            <button
              key={p}
              className="cnl-chip"
              aria-pressed={personas.includes(p)}
              onClick={() => setPersonas((ps) => (ps.includes(p) ? ps.filter((x) => x !== p) : ps.concat(p)))}
            >
              {p}
            </button>
          ))}
        </div>
        <button className="cnl-run" onClick={runSim} disabled={sim.state === "running"}>
          <Icon name="bolt" size={14} />
          {sim.state === "running" ? "Testing…" : sim.state === "done" ? "Run test again" : "Test 200 sample scenarios"}
        </button>
        <div>
          <div className="cnl-sim-top">
            <span>Sample cases tested</span>
            <b>{t.done} / 200</b>
          </div>
          <div className="cnl-sim-bar">
            <i style={{ transform: "scaleX(" + t.done / 200 + ")" }} />
          </div>
          <div className="cnl-tiles">
            <div className="cnl-tile">
              <b>{t.done ? ((t.resolved / t.done) * 100).toFixed(0) + "%" : "–"}</b>
              <span>Guided</span>
            </div>
            <div className="cnl-tile">
              <b>{t.handoff}</b>
              <span>Sent to staff</span>
            </div>
            <div className="cnl-tile">
              <b>{t.flagged}</b>
              <span>Blocked safely</span>
            </div>
          </div>
        </div>
        <ul className="cnl-feed">
          {feed.map((c) => (
            <li key={c.id}>
              <code>#{String(c.id).padStart(3, "0")}</code>
              <span>
                {c.persona} · {c.intent}
              </span>
              <em className="cnl-tag" data-o={c.outcome}>
                {c.outcome === "handoff" ? "sent to staff" : c.outcome}
              </em>
              <code>{(c.ms / 1000).toFixed(1)}s</code>
            </li>
          ))}
        </ul>
      </>
    );
  } else {
    bodyContent = (
      <>
        {channels.map((c) => (
          <div key={c.id} className="cnl-row">
            <div className="cnl-row-ico">
              <i aria-hidden="true">
                <Icon name={c.icon} size={14} />
              </i>
              <div>
                <b>{c.label}</b>
                <span>{c.detail}</span>
              </div>
            </div>
            <button
              className="cnl-switch"
              role="switch"
              aria-checked={c.on}
              aria-label={c.label}
              disabled={live > 0 && live < 5}
              onClick={() => setChannels((cs) => cs.map((x) => (x.id === c.id ? { ...x, on: !x.on } : x)))}
            />
          </div>
        ))}
        {live === 0 ? (
          <button className="cnl-run" disabled={!anyOn} onClick={() => setLive(1)}>
            <Icon name="bolt" size={14} />
            {anyOn ? "Preview connected flow" : "Select a channel"}
          </button>
        ) : (
          <ul className="cnl-checks" aria-live="polite">
            {checks.map((c, k) => (
              <li key={c} className={live > k + 1 ? "is-done" : ""}>
                <i aria-hidden="true">{live > k + 1 ? <Icon name="check" size={11} stroke={2.6} /> : null}</i>
                {c}
              </li>
            ))}
          </ul>
        )}
        {live >= 5 ? (
          <div className="cnl-golive" role="status">
            <b>Workflow ready across products</b>
            <button onClick={() => setLive(0)}>Reset</button>
          </div>
        ) : null}
      </>
    );
  }

  return (
    <div ref={sec as React.RefObject<HTMLDivElement>} className={"cnl-canvas" + (pinned ? " is-pinned" : "")}>
      <div ref={pin} className="cnl-canvas-pin">
        <div className="cnl-canvas-copy">
          <div className="cnl-canvas-name" data-reveal="">
            <span className="cnl-orb" aria-hidden="true" />
            <h3>{CANVAS_DATA.title}</h3>
          </div>
          <p className="cnl-canvas-text" data-reveal="">
            {CANVAS_DATA.text}
          </p>
          <ol className="cnl-steps" data-reveal="">
            {steps.map((st, k) => (
              <li key={st.title} className={k === active ? "is-on" : ""}>
                <span className="cnl-step-bar" aria-hidden="true">
                  <i />
                </span>
                <button className="cnl-step-btn" aria-expanded={k === active} aria-controls={uid + "-app"} onClick={() => choose(k)}>
                  <span className="cnl-step-num">{String(k + 1).padStart(2, "0")}</span>
                  {st.title}
                </button>
                <div className="cnl-step-body">
                  <div>
                    <p>{st.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Vista className="cnl-canvas-vista" tones={tones}>
          <div className="cnl-app" id={uid + "-app"} role="region" aria-label={CANVAS_DATA.title + ": " + heads[panel]}>
            <div className="cnl-app-head">
              <span className="cnl-orb is-sm" aria-hidden="true" />
              <span className="cnl-app-title" key={panel}>
                {heads[panel]}
              </span>
              <span className="cnl-app-step">
                {active + 1}/{n}
              </span>
            </div>
            <div className="cnl-app-body" ref={bodyRef}>
              {bodyContent}
            </div>
          </div>
        </Vista>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ workflow player */

function WalkthroughPlayer({ tones, reduced }: { tones: string[]; reduced: boolean }) {
  const [scenarioIdx, setScenarioIdx] = React.useState(0);
  const activeScenario = WALKTHROUGH_SCENARIOS[scenarioIdx] || WALKTHROUGH_SCENARIOS[0];
  const { marks, total } = React.useMemo(() => callTimeline(activeScenario.lines), [activeScenario]);
  const [t, setT] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const box = React.useRef<HTMLDivElement | null>(null);
  const wave = React.useRef<HTMLDivElement | null>(null);
  const track = React.useRef<HTMLDivElement | null>(null);
  const tRef = React.useRef(0);
  const started = React.useRef(false);
  const idx = lineAt(marks, t);
  const BARS = 50;

  const draw = React.useCallback(
    (tt: number) => {
      const w = wave.current;
      if (!w) return;
      const i = lineAt(marks, tt);
      const talking = i >= 0 && tt < marks[i].end;
      w.dataset.who = talking ? activeScenario.lines[i].who : "";
      const bars = w.children;
      for (let k = 0; k < bars.length; k++) {
        const env = Math.sin((k / (bars.length - 1)) * Math.PI) * 0.7 + 0.3;
        const a = talking
          ? Math.abs(Math.sin(k * 0.73 + tt * 9.1) * Math.sin(k * 0.21 + tt * 4.7)) * env * 0.9 + 0.08
          : 0.06 + 0.03 * Math.sin(k + tt * 2);
        (bars[k] as HTMLElement).style.transform = "scaleY(" + a.toFixed(3) + ")";
      }
    },
    [marks, activeScenario]
  );

  React.useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let shown = tRef.current;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let nt = tRef.current + dt;
      if (nt >= total) {
        nt = total;
        tRef.current = nt;
        setT(nt);
        draw(nt);
        setPlaying(false);
        return;
      }
      tRef.current = nt;
      if (!reduced) draw(nt);
      if (Math.floor(nt * 12) !== Math.floor(shown * 12)) {
        shown = nt;
        setT(nt);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, total, draw, reduced]);

  React.useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current && !reduced) {
          started.current = true;
          setPlaying(true);
        } else if (!entry.isIntersecting) {
          setPlaying(false);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useIso(() => {
    const tr = track.current;
    if (!tr) return;
    const el = tr.children[Math.max(0, idx)] as HTMLElement | undefined;
    const y = el ? Math.max(0, el.offsetTop - 24) : 0;
    if (reduced) gsap.set(tr, { y: -y });
    else gsap.to(tr, { y: -y, duration: 0.7, ease: "expo.out" });
  }, [idx, reduced]);

  React.useEffect(() => draw(tRef.current), [draw]);

  const switchScenario = (nextIdx: number) => {
    setScenarioIdx(nextIdx);
    tRef.current = 0;
    setT(0);
    setPlaying(!reduced);
  };

  const seek = (v: number) => {
    tRef.current = v;
    setT(v);
    draw(v);
  };
  const toggle = () => {
    if (!playing && tRef.current >= total - 0.01) seek(0);
    started.current = true;
    setPlaying((p) => !p);
  };

  const mem = activeScenario.memory.concat(
    activeScenario.lines
      .slice(0, idx + 1)
      .filter((l) => l.memory)
      .map((l) => l.memory as string)
  );
  const known = activeScenario.memory.length;
  const mood = moodAt(activeScenario.lines, marks, t);
  const spark = sentimentPath(activeScenario.lines, marks, total, t, 240, 64);
  const ended = t >= total - 0.01;

  return (
    <div className="cnl-call">
      <div className="cnl-sec-head">
        <p className="cnl-kicker" data-reveal="">
          Sample Conversation Preview
        </p>
        <h3 className="cnl-h2" data-reveal="">
          <span>Helpful AI, with doctors</span>
          <span>always in control.</span>
        </h3>
        <div className="cnl-mode-tabs" role="group" aria-label="Sample conversation">
          {WALKTHROUGH_SCENARIOS.map((sc, k) => (
            <button
              key={sc.id}
              type="button"
              className="cnl-mode-tab"
              aria-pressed={k === scenarioIdx}
              onClick={() => switchScenario(k)}
            >
              {sc.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <Vista className="cnl-call-vista" tones={tones}>
        <div className="cnl-call-in" ref={box}>
          <div className="cnl-player" role="group" aria-label="Sample AI conversation">
            <div className="cnl-player-head">
              <span className="cnl-avatar">{initials(activeScenario.caller)}</span>
              <div className="cnl-player-who">
                <b>{activeScenario.caller}</b>
                <span>{activeScenario.topic}</span>
              </div>
              <span className={"cnl-clock" + (playing ? " is-live" : "")}>{formatClock(t)}</span>
            </div>
            <div className="cnl-wave" ref={wave} aria-hidden="true">
              {Array.from({ length: BARS }, (_, k) => (
                <i key={k} />
              ))}
            </div>
            <div className="cnl-tx" aria-live="polite">
              <div className="cnl-tx-track" ref={track}>
                {activeScenario.lines.map((l, k) => {
                  const local = k === idx ? (t - marks[k].start) / (marks[k].end - marks[k].start) : k < idx ? 1 : 0;
                  const lit = litWords(l.text, local);
                  return (
                    <div key={k} className={"cnl-tx-line" + (k < idx ? " is-past" : k > idx ? " is-next" : "")} data-who={l.who}>
                      <small>{l.who === "agent" ? activeScenario.agentLabel : activeScenario.callerLabel}</small>
                      <p>
                        {splitWords(l.text).map((w, j) => (
                          <React.Fragment key={j}>
                            <span className={j < lit ? "is-lit" : ""}>{w}</span>{" "}
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="cnl-controls">
              <button className="cnl-play" aria-label={playing ? "Pause" : ended ? "Replay" : "Play"} onClick={toggle}>
                <Icon name={playing ? "pause" : ended ? "restart" : "play"} size={15} />
              </button>
              <input
                className="cnl-scrub"
                type="range"
                min={0}
                max={Math.round(total * 10)}
                value={Math.round(t * 10)}
                aria-label="Seek preview"
                onChange={(e) => seek(Number(e.target.value) / 10)}
              />
              <span className="cnl-time">
                {formatClock(t)} / {formatClock(total)}
              </span>
            </div>
            {ended ? (
              <p className="cnl-outcome" role="status">
                <Icon name="check" size={14} stroke={2.2} />
                {activeScenario.outcome}
              </p>
            ) : null}
          </div>
          <aside className="cnl-mem" aria-label="Safety checks">
            <h4>Safety Rules Applied</h4>
            <ul className="cnl-mem-list">
              {mem.map((m, k) => (
                <li key={m + k} className={k >= known ? "is-new" : ""}>
                  <Icon name={k >= known ? "shield" : "user"} size={13} />
                  {m}
                </li>
              ))}
            </ul>
            <h4>Status</h4>
            <div className="cnl-mood">
              <b>{moodLabel(mood)}</b>
              <span>{mood > 0 ? "Safe" : "Active"}</span>
            </div>
            <svg className="cnl-spark" width="240" height="64" viewBox="0 0 240 64" aria-hidden="true">
              <line x1="0" y1="32" x2="240" y2="32" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="2 4" />
              <path d={spark.d} fill="none" stroke="var(--cnl-agent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={spark.x} cy={spark.y} r="4" fill="var(--cnl-card)" stroke="var(--cnl-agent)" strokeWidth="2" />
            </svg>
          </aside>
        </div>
      </Vista>
    </div>
  );
}

/* ------------------------------------------------------------------ talk dialog */

function DemoDialog({ onClose }: { onClose: () => void }) {
  const volumes = ["Single Clinic", "Multi-Specialty Hospital", "Diagnostic Lab", "Field / Pharma Team"];
  const [f, setF] = React.useState({ name: "", email: "", company: "", volume: volumes[0], message: "" });
  const [tried, setTried] = React.useState(false);
  const [state, setState] = React.useState<"idle" | "busy" | "sent" | "failed">("idle");
  const box = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const first = box.current?.querySelector("input");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const bad = { name: !f.name.trim(), email: !isEmail(f.email), company: !f.company.trim() };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (bad.name || bad.email || bad.company) return;
    setState("busy");
    const { error } = await submitLead(
      {
        name: f.name.trim(),
        email: f.email.trim(),
        phone: "Not provided",
        organization: f.company.trim(),
        role: f.volume === "Field / Pharma Team" ? "Partner" : "Clinic Owner",
        message: `[${f.volume}] ${f.message.trim() || "Demo request"}`,
      },
      {
        name: f.name.trim(),
        organization: f.company.trim(),
        email: f.email.trim(),
        organizationType: f.volume,
        message: f.message.trim() || "Demo request",
      }
    );
    setState(error ? "failed" : "sent");
  };

  return (
    <div className="cnl-dialog" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cnl-dialog-box" ref={box} role="dialog" aria-modal="true" aria-labelledby="medcy-demo-title">
        <button className="cnl-dialog-close" aria-label="Close" onClick={onClose}>
          <Icon name="x" size={16} />
        </button>
        {state === "sent" ? (
          <div className="cnl-done" role="status">
            <i>
              <Icon name="check" size={22} stroke={2.4} />
            </i>
            <h2 id="medcy-demo-title">Demo request received</h2>
            <p>Our team will reach out to {f.email.trim()} to schedule a walkthrough for {f.company.trim()}.</p>
            <div style={{ marginTop: 20 }}>
              <Pill label="Done" onClick={onClose} />
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="medcy-demo-title">Book a Quick Walkthrough</h2>
            <p>See Patient Experience, Field Sales Operation Software, LIMS, or our low-cost clinic services in action.</p>
            <div className="cnl-fields">
              <label className={"cnl-field" + (tried && bad.name ? " is-bad" : "")}>
                Name
                <input value={f.name} onChange={(e) => setF((x) => ({ ...x, name: e.target.value }))} autoComplete="name" />
              </label>
              <label className={"cnl-field" + (tried && bad.company ? " is-bad" : "")}>
                Clinic / Organization
                <input value={f.company} onChange={(e) => setF((x) => ({ ...x, company: e.target.value }))} autoComplete="organization" />
              </label>
              <label className={"cnl-field is-wide" + (tried && bad.email ? " is-bad" : "")}>
                Work Email
                <input type="email" value={f.email} onChange={(e) => setF((x) => ({ ...x, email: e.target.value }))} autoComplete="email" />
                {tried && bad.email ? <em>Please enter a valid email address.</em> : null}
              </label>
              <div className="cnl-field is-wide">
                <span>Organization Type</span>
                <div className="cnl-vol" role="radiogroup">
                  {volumes.map((v) => (
                    <button key={v} type="button" role="radio" aria-checked={f.volume === v} onClick={() => setF((x) => ({ ...x, volume: v }))}>
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <label className="cnl-field is-wide">
                What would you like to see?
                <textarea
                  value={f.message}
                  onChange={(e) => setF((x) => ({ ...x, message: e.target.value }))}
                  placeholder="Patient Experience, Field Sales Operation Software, LIMS, or GBP / Clinic Website…"
                />
              </label>
            </div>
            <div className="cnl-dialog-foot">
              <small>{state === "failed" ? "Unable to submit right now. Please email marketing@medcytech.com." : "No pressure—just a practical demo."}</small>
              <Pill label={state === "busy" ? "Sending…" : "Request Demo"} type="submit" disabled={state === "busy"} />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ main page */

export default function MedcyTemplateLanding() {
  const location = useLocation();
  const reduced = useReduced();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const linksRef = React.useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [talkOpen, setTalkOpen] = React.useState(false);
  const [hoveredAi, setHoveredAi] = React.useState<string | null>(null);
  const [ctaEmail, setCtaEmail] = React.useState("");
  const [ctaState, setCtaState] = React.useState<"idle" | "error" | "busy" | "sent" | "failed">("idle");

  const scrollToHash = React.useCallback(
    (href: string, e?: React.MouseEvent) => {
      if (href === "#talk") {
        if (e) e.preventDefault();
        setTalkOpen(true);
        return;
      }
      if (!href.startsWith("#")) return;
      const el = rootRef.current?.querySelector(href) as HTMLElement | null;
      if (!el) return;
      if (e) e.preventDefault();
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    },
    [reduced]
  );

  React.useEffect(() => {
    if (!location.hash) return;
    let cancelled = false;
    const scrollTarget = () => {
      if (cancelled) return;
      const el = rootRef.current?.querySelector(location.hash) as HTMLElement | null;
      if (el) {
        ScrollTrigger.refresh();
        el.scrollIntoView({ behavior: "auto", block: "start" });
      }
    };
    const rafId = requestAnimationFrame(() => requestAnimationFrame(scrollTarget));
    const timer = window.setTimeout(scrollTarget, 120);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [location.hash]);

  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > 640 && y - last > 6) setHidden(true);
      else if (last - y > 6 || y < 640) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useIso(() => {
    const r = rootRef.current;
    if (!r) return;
    const absTop = (el: HTMLElement) => {
      let y = 0;
      let n: HTMLElement | null = el;
      while (n) {
        y += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
      }
      return y;
    };
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(r);
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(q(".cnl-nav"), { y: -24, autoAlpha: 0, duration: 0.9, clearProps: "transform,opacity,visibility" })
          .from(q("[data-line]"), { yPercent: 115, rotate: 2, duration: 1.2, stagger: 0.1 }, 0.08)
          .from(q(".cnl-hero-copy [data-intro]"), { y: 18, autoAlpha: 0, duration: 1.0, stagger: 0.08 }, 0.25)
          .from(q("[data-hero-stage]"), { y: 90, autoAlpha: 0, scale: 0.95, duration: 1.4 }, 0.3);

        const hv = r.querySelector(".cnl-hero-vista") as HTMLElement | null;
        if (hv) {
          const st = { start: 0, end: () => Math.max(220, absTop(hv) - window.innerHeight * 0.08), scrub: 0.6 };
          gsap.to(hv, { "--cnl-in": "0px", "--cnl-r": "0px", ease: "none", scrollTrigger: st });
          gsap.fromTo(hv.querySelector("[data-vista-media]"), { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: st });
          const drift = hv.querySelector("[data-vista-drift]");
          const xTo = gsap.quickTo(drift, "x", { duration: 1.2, ease: "power3.out" });
          const yTo = gsap.quickTo(drift, "y", { duration: 1.2, ease: "power3.out" });
          const bubbles = Array.from(hv.querySelectorAll("[data-depth]")) as HTMLElement[];
          const move = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const b = hv.getBoundingClientRect();
            const nx = (e.clientX - b.left) / b.width - 0.5;
            const ny = (e.clientY - b.top) / b.height - 0.5;
            xTo(nx * -24);
            yTo(ny * -14);
            bubbles.forEach((el) => {
              const d = Number(el.dataset.depth || 1);
              gsap.to(el, { xPercent: nx * d * 3, yPercent: ny * d * 4, duration: 1, ease: "power3.out", overwrite: "auto" });
            });
          };
          hv.addEventListener("pointermove", move);
          return () => hv.removeEventListener("pointermove", move);
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        (Array.from(r.querySelectorAll(".cnl-vista")) as HTMLElement[])
          .filter((v) => !v.classList.contains("cnl-hero-vista"))
          .forEach((v) => {
            const pc = v.closest(".cnl-canvas-pin") as HTMLElement | null;
            const big = v.classList.contains("cnl-cta-vista");
            gsap.fromTo(
              v,
              { clipPath: big ? "inset(10% 7% 10% 7% round 34px)" : "inset(6% 4% 6% 4% round 24px)" },
              {
                clipPath: "inset(0% 0% 0% 0% round 16px)",
                ease: "none",
                scrollTrigger: {
                  trigger: v,
                  start: "top 95%",
                  end: big ? "top 25%" : "top 45%",
                  scrub: 0.5,
                  pinnedContainer: pc || undefined,
                },
              }
            );
          });

        (Array.from(r.querySelectorAll("[data-scrub]")) as HTMLElement[]).forEach((h) => {
          gsap.fromTo(
            h.querySelectorAll("[data-word]"),
            { opacity: 0.16 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: h, start: "top 86%", end: "top 42%", scrub: true },
            }
          );
        });

        const items = Array.from(r.querySelectorAll("[data-reveal]")) as HTMLElement[];
        gsap.set(items, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.95, ease: "expo.out", stagger: 0.07, overwrite: true }),
        });

        const fw = r.querySelector("[data-foot-word]");
        if (fw) {
          gsap.fromTo(
            fw,
            { yPercent: 60 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: fw.parentElement, start: "top bottom", end: "bottom bottom", scrub: true },
            }
          );
        }
      });
    }, r);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  const hoverLink = (e: React.PointerEvent | React.FocusEvent) => {
    const box = linksRef.current;
    const el = e.currentTarget as HTMLElement;
    if (!box) return;
    box.style.setProperty("--cnl-lx", el.offsetLeft + "px");
    box.style.setProperty("--cnl-lw", el.offsetWidth + "px");
    box.style.setProperty("--cnl-lo", "1");
  };
  const leaveLink = () => linksRef.current?.style.setProperty("--cnl-lo", "0");

  const handleCtaEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(ctaEmail)) {
      setCtaState("error");
      return;
    }
    setCtaState("busy");
    const { error } = await submitLead(
      {
        name: "Website Visitor",
        email: ctaEmail.trim(),
        phone: "Not provided",
        organization: "Landing CTA",
        message: "Requested product walkthrough via landing page CTA",
        role: "Clinic Owner",
      },
      {
        name: "Website Visitor",
        organization: "Landing CTA",
        email: ctaEmail.trim(),
        organizationType: "Quick Email CTA",
        message: "Requested product walkthrough via landing page CTA",
      }
    );
    setCtaState(error ? "failed" : "sent");
  };

  return (
    <div ref={rootRef} className="cnl-root">
      <style>{MEDCY_TEMPLATE_CSS}</style>

      {/* Sticky Editorial Nav */}
      <header className={"cnl-nav" + (scrolled ? " is-scrolled" : "") + (hidden && !menuOpen ? " is-hidden" : "")}>
        <a className="cnl-brand" href="#top" onClick={(e) => scrollToHash("#top", e)} aria-label="Medcy Health Tech home">
          <img src="/medcy_healthtech_nav_logo.png" alt="Medcy Health Tech" />
        </a>
        <nav className="cnl-links" ref={linksRef} aria-label="Primary navigation" onPointerLeave={leaveLink}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              className="cnl-link"
              href={item.href}
              onPointerEnter={hoverLink}
              onFocus={hoverLink}
              onBlur={leaveLink}
              onClick={(e) => scrollToHash(item.href, e)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="cnl-nav-end">
          <Link className="cnl-signin" to="/about">
            About Us
          </Link>
          <Pill label="Book a Demo" onClick={() => setTalkOpen(true)} reduced={reduced} />
          <button className="cnl-burger" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <Icon name="menu" size={18} />
          </button>
        </div>
        {menuOpen ? (
          <div className="cnl-sheet" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <div className="cnl-sheet-top">
              <span className="cnl-brand">
                <img src="/medcy_healthtech_nav_logo.png" alt="Medcy Health Tech" />
              </span>
              <button className="cnl-burger" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <Icon name="x" size={18} />
              </button>
            </div>
            <div className="cnl-sheet-links">
              {NAV_ITEMS.map((item, k) => (
                <a
                  key={item.href}
                  href={item.href}
                  style={{ animationDelay: 50 + k * 40 + "ms" }}
                  onClick={(e) => {
                    setMenuOpen(false);
                    scrollToHash(item.href, e);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <Link to="/about" onClick={() => setMenuOpen(false)}>
                About Us
              </Link>
            </div>
            <div className="cnl-sheet-end">
              <Pill
                label="Book a Demo"
                size="lg"
                onClick={() => {
                  setMenuOpen(false);
                  setTalkOpen(true);
                }}
              />
            </div>
          </div>
        ) : null}
      </header>

      <main>
        {/* SECTION 1 — HERO */}
        <section id="top" className="cnl-hero" data-sec="top">
          <div className="cnl-hero-copy">
            <a className="cnl-badge" data-intro="" href="#products" onClick={(e) => scrollToHash("#products", e)}>
              <span className="cnl-badge-dot" aria-hidden="true" />
              <span>Healthcare Software & Practical AI</span>
              <Icon name="chev" size={12} stroke={2} />
            </a>
            <h1 className="cnl-title" aria-label="Driving Healthcare Growth Through Better Solutions.">
              <span className="cnl-line" aria-hidden="true">
                <span className="cnl-line-in" data-line="">
                  Driving Healthcare Growth
                </span>
              </span>
              <span className="cnl-line" aria-hidden="true">
                <span className="cnl-line-in" data-line="">
                  Through Better Solutions.
                </span>
              </span>
            </h1>
            <p className="cnl-sub" data-intro="">
              Simple, AI-enabled software for clinics, diagnostic labs, and field teams—built to convert more patients,
              prevent billing mistakes, and grow recurring revenue.
            </p>
            <div className="cnl-hero-cta" data-intro="">
              <Pill
                label="Explore Digital Solutions"
                href="#products"
                size="lg"
                reduced={reduced}
                onClick={(e) => scrollToHash("#products", e)}
              />
              <Pill label="Book a Demo" size="lg" tone="outline" reduced={reduced} onClick={() => setTalkOpen(true)} />
            </div>
          </div>

          <div className="cnl-hero-stage" data-hero-stage="">
            <Vista className="cnl-hero-vista" tones={PASTEL_PALETTE.ridges} style={{ height: "clamp(380px, 49svh, 520px)" }}>
              <HeroChat scenarios={HERO_SCENARIOS} reduced={reduced} onNav={scrollToHash} />
            </Vista>
          </div>
        </section>

        {/* REAL ECOSYSTEM LOGOS MARQUEE */}
        <section className="cnl-logos" aria-label="Healthcare organizations in our ecosystem">
          <p className="cnl-logos-label" data-reveal="">
            Clinics, hospitals and diagnostic centres across our healthcare ecosystem
          </p>
          <div className="cnl-marquee" data-reveal="">
            <ul className="cnl-track">
              {PARTNER_LOGOS.concat(PARTNER_LOGOS).map((logo, k) => (
                <li key={logo.name + k} className="cnl-logo" aria-hidden={k >= PARTNER_LOGOS.length ? true : undefined}>
                  <img className="cnl-logo-img" src={logo.src} alt={logo.name} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 2 — CHALLENGES */}
        <section id="challenges" className="cnl-way" data-sec="challenges">
          <p className="cnl-kicker" data-reveal="">
            The Challenges
          </p>
          <h2 className="cnl-h2" data-scrub="">
            <span>
              {splitWords("What Healthcare").map((w, k) => (
                <React.Fragment key={k}>
                  <span data-word="">{w}</span>{" "}
                </React.Fragment>
              ))}
            </span>
            <span>
              {splitWords("Faces Today.").map((w, k) => (
                <React.Fragment key={k}>
                  <span data-word="">{w}</span>{" "}
                </React.Fragment>
              ))}
            </span>
          </h2>

          <div className="cnl-market-grid" data-reveal="">
            {MARKET_CHALLENGES.map((item) => (
              <article key={item.num} className="cnl-market-item">
                <div className="cnl-market-top">
                  <span className="cnl-mono-tag">Challenge {item.num}</span>
                </div>
                <h3 className="cnl-card-title" style={{ fontSize: 22 }}>
                  {item.title}
                </h3>
                <p className="cnl-market-pain">{item.pain}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 3 — WHAT WE DO (OUR 2 PATHS) */}
        <section id="what-we-do" className="cnl-sec cnl-paths-sec" data-sec="what-we-do">
          <div className="cnl-sec-head">
            <p className="cnl-kicker" data-reveal="">
              What We Do
            </p>
            <h2 className="cnl-h2" data-reveal="">
              Two clear paths for your clinic or lab.
            </h2>
            <p className="cnl-sec-text" data-reveal="">
              Start with our healthcare AI software, or pair it with simple, low-cost digital growth services.
            </p>
          </div>

          <div className="cnl-tracks" data-reveal="">
            <ServiceCard
              title="Digital AI Solutions"
              description="Patient Experience, Field Sales Operation Software & LIMS"
              href="#products"
              onLinkClick={(e) => scrollToHash("#products", e)}
              variant="mint"
              className="min-h-[196px] border border-[#0F7C6E]/20 p-7"
            />
            <ServiceCard
              title="Digital Services"
              description="Low-Cost GBP, Healthcare SEO, Affiliate & Creator Growth"
              href="#services"
              onLinkClick={(e) => scrollToHash("#services", e)}
              variant="peach"
              className="min-h-[196px] border border-[#D96B43]/20 p-7"
            />
          </div>
        </section>

        {/* SECTION 3 — DIGITAL SOLUTIONS */}
        <section id="products" className="cnl-sec" data-sec="products">
          <div className="cnl-sec-head">
            <p className="cnl-kicker" data-reveal="">
              Path 01 · Digital Solutions
            </p>
            <h2 className="cnl-h2" data-reveal="">
              Software built for clinics, labs, and field teams.
            </h2>
            <p className="cnl-sec-text" data-reveal="">
              Three focused products—using practical AI to save staff hours and grow clinic & lab revenue.
            </p>
          </div>

          <div className="cnl-grid-3">
            {DIGITAL_SOLUTIONS.map((prod) => (
              <TravelCard
                key={prod.id}
                id={prod.anchorId}
                style={{ scrollMarginTop: 84 }}
                data-reveal=""
                className="h-[380px] sm:h-[420px] max-w-none"
                imageUrl={prod.imageUrl}
                imageAlt={prod.imageAlt}
                title={prod.name}
                overview={prod.summary}
                actions={
                  <>
                    <Link
                      to={prod.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#4ABFB0] transition-colors"
                    >
                      Explore →
                    </Link>
                    <Button
                      type="button"
                      onClick={() => setTalkOpen(true)}
                      size="sm"
                      className="bg-white text-[#11231E] hover:bg-white/90 rounded-full px-4 font-semibold"
                    >
                      Request Demo
                    </Button>
                  </>
                }
              />
            ))}
          </div>
        </section>

        {/* INTERACTIVE STICKY STUDIO CANVAS */}
        <section id="studio" data-sec="studio">
          <IntelligenceCanvas tones={PASTEL_PALETTE.ridges} reduced={reduced} />
        </section>

        {/* SECTION 4 — DIGITAL SERVICES (SCROLL CARD-DEAL) */}
        <section id="services" className="relative w-full text-white" data-sec="services">
          <CardDeal
            tint="#0F7C6E"
            curl={100}
            cards={DIGITAL_SERVICES.map(
              (svc): DealCard => ({
                label: `${svc.title}: ${svc.summary}`,
                content: (
                  <div className="h-full w-full [container-type:size]">
                    <div className="flex h-full flex-col justify-between p-[6.5cqw]">
                      <div>
                        <span className="block text-[3.3cqw] font-mono uppercase tracking-[0.08em] text-[var(--deal-mute,#526961)] mb-[2cqw]">
                          {svc.badge}
                        </span>
                        <h3
                          className="text-[6.8cqw] leading-[1.1] font-normal tracking-[-0.025em]"
                          style={{ fontFamily: "var(--cnl-serif)" }}
                        >
                          {svc.title}
                        </h3>
                      </div>
                      <p className="text-[3.8cqw] leading-[1.4] text-[var(--deal-mute,#526961)] line-clamp-2">
                        {svc.summary}
                      </p>
                    </div>
                  </div>
                ),
                hoverContent: (
                  <div className="h-full w-full [container-type:size]">
                    <div className="flex h-full flex-col justify-between p-[6.5cqw]">
                      <ul className="space-y-[3.2cqw] pt-[1cqw]">
                        {svc.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-[2.4cqw] text-[3.85cqw] leading-[1.42] text-white/95"
                          >
                            <span className="mt-[1.6cqw] h-[1.5cqw] w-[1.5cqw] shrink-0 rounded-full bg-white/85" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-[2.8cqw] border-t border-white/20 text-[3.6cqw] font-medium text-white">
                        {svc.outcome}
                      </div>
                    </div>
                  </div>
                ),
              })
            )}
          >
            {/* Deep pine night backdrop with rising teal bloom and bottom fade to #F3F8F6 */}
            <div className="pointer-events-none absolute inset-0 bg-[#0C1F1B]" />
            <div
              className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[110svh]"
              style={{
                opacity: "calc(0.10 + var(--form) * 0.90)",
                translate: "0 calc((1 - var(--form)) * 18svh)",
              }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#d9f5ef_0%,#5fd4c2_16%,#159a89_32%,#0f7c6e_48%,#0a483f_66%,#082822_84%,transparent_96%)]" />
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[22svh] bg-[linear-gradient(180deg,rgba(243,248,246,0)_0%,rgba(243,248,246,0.18)_30%,rgba(243,248,246,0.65)_65%,#F3F8F6_100%)]"
              style={{ opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)" }}
            />
            {/* Intro headline: lifts, blurs & fades as the first service card enters */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 pb-[6svh] text-center">
              <div
                style={{
                  opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
                  translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
                  filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
                }}
              >
                <div className="mb-5 flex justify-center">
                  <img
                    src="/sbloom_medcy_logo_light.png"
                    alt="sBLOOM by Medcy Health Tech"
                    className="h-14 sm:h-16 w-auto object-contain"
                  />
                </div>
                <p className="cnl-kicker" style={{ color: "#4ABFB0", justifyContent: "center" }}>
                  Path 02 · Digital Services
                </p>
                <h2
                  className="mt-3 text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[1.04] font-normal tracking-[-0.03em] text-balance text-white"
                  style={{ fontFamily: "var(--cnl-serif)" }}
                >
                  Simple, Low-Cost Digital Services.
                </h2>
                <div className="mt-5 flex flex-col items-center gap-1.5 text-white/80">
                  <ArrowDown className="w-6 h-6 animate-bounce" aria-hidden="true" />
                  <span className="text-xs font-mono uppercase tracking-[0.22em]">Explore</span>
                </div>
              </div>
            </div>
          </CardDeal>
        </section>

        {/* SECTION 5 — HOW AI HELPS (UNIFIED HOVER PIPELINE) */}
        <section id="ai-tech" className="cnl-sec" data-sec="ai-tech">
          <div className="cnl-sec-head">
            <p className="cnl-kicker" data-reveal="">
              How AI Helps
            </p>
            <h2 className="cnl-h2" data-reveal="">
              One intelligent core with built-in safety.
            </h2>
            <p className="cnl-sec-text" data-reveal="">
              Hover any step to see how every request flows safely from user input to action.
            </p>
          </div>

          <div
            className="mt-8 rounded-2xl bg-white border border-[#11231E]/10 p-6 sm:p-8 shadow-[0_18px_45px_-30px_rgba(12,31,27,0.14)]"
            data-reveal=""
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1.06fr_auto_1fr] items-center gap-4">
              {AI_CORE_STEPS.map((step, idx) => {
                const isDark = step.tone === "dark";
                const isAccent = step.tone === "accent";
                const isHovered = hoveredAi === step.id;
                return (
                  <React.Fragment key={step.id}>
                    <div
                      tabIndex={0}
                      onMouseEnter={() => setHoveredAi(step.id)}
                      onMouseLeave={() => setHoveredAi((cur) => (cur === step.id ? null : cur))}
                      onFocus={() => setHoveredAi(step.id)}
                      onBlur={() => setHoveredAi((cur) => (cur === step.id ? null : cur))}
                      onClick={() => setHoveredAi((cur) => (cur === step.id ? null : step.id))}
                      className={`group relative flex flex-col justify-between rounded-2xl p-5 sm:p-6 min-h-[185px] sm:min-h-[205px] transition-all duration-300 cursor-pointer outline-none ${
                        isDark
                          ? "bg-[#0C1F1B] text-white shadow-lg border border-[#0F7C6E]/40"
                          : "bg-[#EDF5F2] text-[#11231E] border border-[#11231E]/10 hover:border-[#0F7C6E]/45 hover:bg-[#E4EFEA]"
                      } ${isHovered ? "-translate-y-1 shadow-xl ring-2 ring-[#0F7C6E]/30" : ""}`}
                    >
                      {/* Top row: Animated Icon + Step tag */}
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${
                            isDark ? "bg-[#0F7C6E]" : isAccent ? "bg-[#D96B43]" : "bg-[#11231E]"
                          }`}
                        >
                          {step.id === "input" && <MessageCircle className="w-5 h-5" />}
                          {step.id === "core" && <ShieldCheck className="w-5 h-5" />}
                          {step.id === "action" && <Activity className="w-5 h-5" />}

                          {!reduced && isDark && (
                            <motion.span
                              className="absolute inset-[-4px] rounded-2xl border border-dashed border-[#4ABFB0]/70"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                            />
                          )}
                          {!reduced && !isDark && (
                            <motion.span
                              className={`absolute inset-0 rounded-xl border-2 ${
                                isAccent ? "border-[#D96B43]" : "border-[#0F7C6E]"
                              }`}
                              animate={{ scale: [1, 1.28], opacity: [0.6, 0] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: idx * 0.4 }}
                            />
                          )}
                        </div>

                        <span
                          className={`text-[11px] font-mono uppercase tracking-[0.12em] font-semibold ${
                            isDark ? "text-[#4ABFB0]" : "text-[#0F7C6E]"
                          }`}
                        >
                          Step {step.step}
                        </span>
                      </div>

                      {/* Middle: Title + Hover-Revealed Message */}
                      <div className="mt-4">
                        <h3 className={`cnl-card-title ${isDark ? "!text-white" : ""}`}>{step.title}</h3>
                        <div className="mt-2 min-h-[54px] flex items-start">
                          <AnimatePresence mode="wait">
                            {isHovered ? (
                              <motion.p
                                key="msg"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.18 }}
                                className={`text-sm leading-relaxed font-medium ${
                                  isDark ? "text-white/95" : "text-[#11231E]"
                                }`}
                              >
                                {step.message}
                              </motion.p>
                            ) : (
                              <motion.p
                                key="hint"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.18 }}
                                className={`text-xs leading-relaxed ${
                                  isDark ? "text-white/70" : "text-[#526961]"
                                }`}
                              >
                                {step.hint}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Bottom micro visual bar */}
                      <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-current/10">
                        <div className="flex items-center gap-1">
                          {[0, 1, 2, 3].map((bar) => (
                            <motion.span
                              key={bar}
                              className={`w-1 rounded-full ${
                                isDark ? "bg-[#4ABFB0]" : isAccent ? "bg-[#D96B43]" : "bg-[#0F7C6E]"
                              }`}
                              animate={
                                reduced
                                  ? { height: 10 }
                                  : isHovered
                                    ? { height: [6, 16, 8, 14] }
                                    : { height: [6, 11, 6] }
                              }
                              transition={{ duration: 1.2, repeat: Infinity, delay: bar * 0.16 }}
                            />
                          ))}
                        </div>
                        <span
                          className={`text-[10.5px] font-mono uppercase tracking-wider ${
                            isDark ? "text-white/60" : "text-[#718A81]"
                          }`}
                        >
                          {isHovered ? "Active" : "Hover to view"}
                        </span>
                      </div>
                    </div>

                    {/* Animated Connector between steps */}
                    {idx < AI_CORE_STEPS.length - 1 && (
                      <div className="hidden md:flex items-center w-12 relative h-1 bg-[#E4EFEA] rounded-full overflow-hidden">
                        {!reduced && (
                          <motion.span
                            className={`absolute top-0 bottom-0 w-5 rounded-full ${
                              idx === 0 ? "bg-[#0F7C6E]" : "bg-[#D96B43]"
                            }`}
                            animate={{ x: [-20, 48] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: idx * 0.7 }}
                          />
                        )}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5b — SAMPLE CONVERSATION PREVIEW (FULL SCREEN) */}
        <section id="ai-preview" data-sec="ai-preview">
          <WalkthroughPlayer tones={PASTEL_PALETTE.ridges} reduced={reduced} />
        </section>

        {/* SECTION 6 — WHO WE SERVE */}
        <section id="who-we-serve" className="cnl-sec" data-sec="who-we-serve">
          <div className="cnl-sec-head">
            <p className="cnl-kicker" data-reveal="">
              Who We Serve
            </p>
            <h2 className="cnl-h2" data-reveal="">
              Built for Healthcare Teams.
            </h2>
            <p className="cnl-sec-text" data-reveal="">
              Simple software and growth support for clinics, hospitals, labs, and field teams.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4" data-reveal="">
            {WHO_WE_SERVE.map((row) => {
              const IconComp = row.icon;
              return (
                <article
                  key={row.customer}
                  className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] rounded-2xl bg-white border border-[#11231E]/10 p-6 shadow-[0_14px_34px_-26px_rgba(12,31,27,0.18)] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF5F2] text-[#0F7C6E]">
                        <IconComp className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-mono font-semibold text-[#0F7C6E] bg-[#0F7C6E]/10 px-2.5 py-1 rounded-full">
                        {row.tech}
                      </span>
                    </div>
                    <h3 className="cnl-card-title">{row.customer}</h3>
                    <p className="mt-2 text-sm text-[#526961] leading-relaxed">{row.focus}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* NIGHT WINDOW CTA */}
        <section className="cnl-cta" data-sec="talk">
          <Vista className="cnl-cta-vista" tones={["#1A3D34", "#133029", "#15362E", "#102923", "#0D221D", "#0A1A16"]}>
            <div className="cnl-cta-in">
              <p className="cnl-kicker" data-reveal="">
                Get Started
              </p>
              <h2 className="cnl-h2" data-reveal="">
                <span>Smarter software for</span>
                <span>your clinic or lab.</span>
              </h2>
              <p className="cnl-sec-text" data-reveal="">
                See Patient Experience, Field Sales Operation Software, LIMS, or our low-cost clinic services in a quick walkthrough.
              </p>
              {ctaState === "sent" ? (
                <div className="cnl-sent" role="status">
                  <Icon name="check" size={16} stroke={2.2} />
                  Thanks! Our team will reach out to {ctaEmail.trim()}.
                </div>
              ) : (
                <>
                  <form className="cnl-form" onSubmit={handleCtaEmail} noValidate data-reveal="">
                    <label className="cnl-sr" htmlFor="medcy-cta-email">
                      Work email
                    </label>
                    <input
                      id="medcy-cta-email"
                      type="email"
                      placeholder="you@clinic-or-hospital.com"
                      value={ctaEmail}
                      onChange={(e) => {
                        setCtaEmail(e.target.value);
                        if (ctaState === "error" || ctaState === "failed") setCtaState("idle");
                      }}
                    />
                    <Pill label={ctaState === "busy" ? "Sending…" : "Book a Demo"} type="submit" tone="light" disabled={ctaState === "busy"} reduced={reduced} />
                  </form>
                  <p className="cnl-form-msg" aria-live="polite">
                    {ctaState === "error" ? (
                      "Please enter a valid email address."
                    ) : ctaState === "failed" ? (
                      "Could not submit right now. Please email marketing@medcytech.com."
                    ) : (
                      <>
                        Prefer a detailed inquiry?{" "}
                        <button type="button" style={{ textDecoration: "underline", textUnderlineOffset: 3 }} onClick={() => setTalkOpen(true)}>
                          Open Demo Form
                        </button>
                      </>
                    )}
                  </p>
                </>
              )}
              <ul className="cnl-assure">
                <li>
                  <Icon name="shield" size={12} />
                  Built-In Safety Rules
                </li>
                <li>
                  <Icon name="whats" size={12} />
                  WhatsApp Ready
                </li>
                <li>
                  <Icon name="globe" size={12} />
                  Live Product Portals
                </li>
              </ul>
            </div>
          </Vista>
        </section>
      </main>

      {/* EDITORIAL FOOTER */}
      <footer className="cnl-foot">
        <div className="cnl-foot-top">
          <div className="cnl-foot-brand">
            <span className="cnl-brand">
              <img src="/lotus_icon_transparent.png" alt="MedcyTech" />
              <span>MedcyTech</span>
            </span>
            <p>
              Healthcare software, practical AI, and affordable digital services—built for clinics, hospitals, and
              diagnostic labs.
            </p>
            <span className="cnl-status">PLOT NO. 9A, HEALTH CITY, VISAKHAPATNAM - 530040</span>
          </div>
          <div className="cnl-foot-col">
            <h4>Digital Solutions</h4>
            <ul>
              <li>
                <Link to="/solutions/patient-experience">Patient Experience</Link>
              </li>
              <li>
                <Link to="/solutions/field-sales-operations">Field Sales Operation Software</Link>
              </li>
              <li>
                <Link to="/solutions/lims">LIMS</Link>
              </li>
              <li>
                <a href="#services" onClick={(e) => scrollToHash("#services", e)}>
                  Digital Services
                </a>
              </li>
            </ul>
          </div>
          <div className="cnl-foot-col">
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/offerings">Packages & Offerings</Link>
              </li>
              <li>
                <Link to="/why-us">Why MedcyTech</Link>
              </li>
              <li>
                <a href="#ai-tech" onClick={(e) => scrollToHash("#ai-tech", e)}>
                  How AI Helps
                </a>
              </li>
            </ul>
          </div>
          <div className="cnl-foot-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:marketing@medcytech.com">marketing@medcytech.com</a>
              </li>
              <li>
                <button type="button" onClick={() => setTalkOpen(true)}>
                  Book a Demo
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="cnl-foot-word" aria-hidden="true">
          <span data-foot-word="">MedcyTech</span>
        </div>

        <div className="cnl-foot-bottom">
          <span>© {new Date().getFullYear()} Medcy Health Tech. All rights reserved.</span>
          <nav aria-label="Navigation">
            <Link to="/about">Company</Link>
            <Link to="/offerings">Pricing</Link>
          </nav>
        </div>
      </footer>

      {talkOpen ? <DemoDialog onClose={() => setTalkOpen(false)} /> : null}
    </div>
  );
}
