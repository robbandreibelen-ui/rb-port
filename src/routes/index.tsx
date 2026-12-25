import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
// Keep media paths local so they work on GitHub Pages as well as locally.
import robbPortrait from "@/assets/robb-portrait.png";

import n8n2 from "@/assets/n8n-2.png";
import n8n3 from "@/assets/n8n-3.png";
import n8n4 from "@/assets/n8n-4.png";
import n8n5 from "@/assets/n8n-5.png";

import make6 from "@/assets/make-6.png";
import make7 from "@/assets/make-7.png";
import makeVideo from "@/assets/lead-fit-scoring-crm-routing.mp4";

import zapier8 from "@/assets/zapier-8.png";
import zapier9 from "@/assets/zapier-9.png";

import certPython1 from "@/assets/cert-python-programming-1.jpg";

import {
  ArrowDown,
  Bot,
  Building2,
  Code2,
  ContactRound,
  FileSpreadsheet,
  GitBranch,
  Link2,
  Mail,
  Maximize2,
  Menu,
  MessageCircle,
  Play,
  PictureInPicture,
  ShieldAlert,
  Sparkles,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Robb Andrei Belen — AI Automation Specialist" },
      { name: "description", content: "Portfolio of Robb Andrei Belen, an AI Automation Specialist experienced with Make.com, Zapier, n8n, and LLM tools like Claude, OpenAI, and Gemini." },
      { property: "og:title", content: "Robb Andrei Belen — AI Automation Specialist" },
      { property: "og:description", content: "Portfolio of Robb Andrei Belen, an AI Automation Specialist experienced with Make.com, Zapier, n8n, and LLM tools like Claude, OpenAI, and Gemini." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Certification = {
  name: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
  image?: string;
  skills: string[];
};

// Add only certificates you have finished. While this list is empty,
// the section and its navigation link stay hidden.
// Copy this block inside the brackets and remove the // marks:
//   {
//     name: "Certificate name",
//     issuer: "Who issued it",
//     date: "Month Year",
//     verifyUrl: "https://...", // delete this line if there is no link
//     skills: ["Skill one", "Skill two"],
//   },
const certifications: Certification[] = [
  {
    name: "Python Programming 1",
    issuer: "CodeChum",
    date: "December 2026",
    verifyUrl: "https://lpu.codechum.com/certificates/37934",
    image: certPython1,
    skills: ["Python"],
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  ...(certifications.length > 0 ? [{ label: "Certifications", href: "#certifications" }] : []),
  { label: "Contact", href: "#contact" },
];

type PortfolioMedia =
  | { type: "image"; src: string | null; title: string; caption: string }
  | { type: "video"; src: string | null; title: string; caption: string };

const portfolioGroups: { label: string; items: PortfolioMedia[] }[] = [
  {
    label: "n8n",
    items: [
      { type: "image", src: n8n2, title: "Inbound Lead Scoring & Zoho CRM Sync", caption: "AI intent routing to CRM + Slack" },
      { type: "image", src: n8n3, title: "Weekly Competitor Price Check", caption: "Scrape, analyze, alert to Discord" },
      { type: "image", src: n8n4, title: "Lead Fit Analyzer", caption: "AI classification + nurture email" },
      { type: "image", src: n8n5, title: "Lead Enrichment Workflow", caption: "Apollo + Gemini tiered outreach" },
    ],
  },
  {
    label: "Make",
    items: [
      { type: "image", src: make6, title: "Lead Fit Scoring & CRM Routing", caption: "AI evaluation → High/Low fit routing" },
      { type: "image", src: make7, title: "Inbound Form → Gemini → Zoho CRM", caption: "Grading, filtering, and Slack alerts" },
      { type: "video", src: makeVideo, title: "Lead Fit Scoring & CRM Routing", caption: "Live workflow run-through" },
    ],
  },
  {
    label: "Zapier",
    items: [
      { type: "image", src: zapier9, title: "AI Lead Fit Routing (High/Medium/Low)", caption: "Google Forms → AI scoring → Zoho CRM & Slack" },
      { type: "image", src: zapier8, title: "Lead Qualification with Error Handling", caption: "HOT/WARM/COLD paths + Tech Support tickets" },
    ],
  },
];

const featuredWorkflows = [
  {
    title: "Speed-to-Lead Follow-Up (Prototype)",
    description: "For businesses with incoming leads that can go unanswered. This workflow flags repeat submissions. When no reply is detected, it sends a follow-up email, alerts a human, and marks the lead as escalated. Demo with sample data; not ready for live leads.",
    tools: "n8n (Docker) · JavaScript · Webhooks · Google Sheets · Gmail · Discord",
    loomUrl: "https://www.loom.com/share/2979aa4467974571ab213bea739330bf",
  },
  {
    title: "GHL Lead Intake Automation",
    description: "Duplicate inquiries waste time through manual organization and checks. This workflow validates incoming leads, creates or updates GoHighLevel contacts, checks open opportunities to prevent duplicates, creates new opportunities when needed, logs outcomes in Google Sheets, and sends Discord notifications for important exceptions.",
    tools: "n8n (Docker) · GoHighLevel · Google Sheets · Discord",
    loomUrl: "https://www.loom.com/share/24e5d1a56e0c414b961795b828e3fa51",
  },
  {
    title: "GHL Stale-Lead Watchdog",
    description: "Open opportunities can go unnoticed when leads sit too long without follow-up. This workflow checks GoHighLevel opportunities daily, flags inactive leads, tracks alerts already sent, and sends an organized Discord report so the team knows what needs attention.",
    tools: "n8n · GoHighLevel · Google Sheets · Discord",
    loomUrl: "https://www.loom.com/share/6257dbde0cae4d799b34deb3ff551d31",
  },
  {
    title: "HubSpot Lead Deduplication Router",
    description: "Duplicate leads clutter the CRM and slow down follow-up. This workflow receives new leads from any form or ad, cleans and validates the data, and checks HubSpot by email. New leads are created as contacts, and returning leads are updated without overwriting existing details. Rejected leads and every outcome are reported to Discord so the team always knows what happened.",
    tools: "n8n · HubSpot · Discord",
    loomUrl: "https://www.loom.com/embed/7b459bcf3851434a8718cdbe982ba579",
  },
];

function toLoomEmbedUrl(loomUrl: string | null) {
  if (!loomUrl) return null;

  try {
    const parsedUrl = new URL(loomUrl);
    if (parsedUrl.protocol !== "https:" || parsedUrl.hostname !== "www.loom.com") {
      return null;
    }

    const videoId = parsedUrl.pathname.match(/^\/(?:share|embed)\/([\w-]+)/)?.[1];
    return videoId ? `https://www.loom.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
}

function PortfolioCard({
  item,
  aspect = "16/9",
  onClick,
}: {
  item: PortfolioMedia;
  aspect?: string;
  onClick?: () => void;
}) {
  const hasMedia = Boolean(item.src);

  return (
    <figure
      onClick={onClick}
      className={`glow-hover group relative w-full overflow-hidden rounded-2xl border border-border/60 bg-background ${
        hasMedia ? "cursor-pointer" : ""
      }`}
    >
      <div className="w-full overflow-hidden bg-gradient-to-br from-accent/10 via-card to-background" style={{ aspectRatio: aspect }}>
        {item.type === "image" ? (
          item.src ? (
            <img
              src={item.src}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-sm uppercase tracking-widest text-muted-foreground">
              <span className="h-10 w-10 rounded-full border-2 border-dashed border-muted-foreground/30" />
              Image pending
            </div>
          )
        ) : item.src ? (
          <video
            src={item.src}
            controls
            className="h-full w-full object-cover"
            poster=""
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-sm uppercase tracking-widest text-muted-foreground">
            <span className="h-10 w-10 rounded-full border-2 border-dashed border-muted-foreground/30" />
            Video pending
          </div>
        )}
      </div>

      {hasMedia && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/30">
            <Maximize2 size={22} />
          </div>
        </div>
      )}

      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-background/95 via-background/70 to-transparent px-5 py-4">
        <div>
          <p className="text-sm font-medium text-foreground">{item.title}</p>
          <p className="text-xs text-muted-foreground">{item.caption}</p>
        </div>
        <span className="h-2 w-2 rounded-full bg-accent" />
      </figcaption>
    </figure>
  );
}

const techGroups: {
  label: string;
  featured?: boolean;
  items: { name: string; icon?: LucideIcon; badge?: string; tag?: string }[];
}[] = [
  {
    label: "Automation Platforms",
    featured: true,
    items: [
      { name: "n8n", badge: "n8", tag: "Primary platform" },
      { name: "Make.com", badge: "Mk" },
      { name: "Zapier", badge: "Zr" },
    ],
  },
  {
    label: "CRM & Lead Management",
    items: [
      { name: "HubSpot", icon: UsersRound },
      { name: "GoHighLevel", icon: ContactRound },
      { name: "Zoho", icon: Building2 },
    ],
  },
  {
    label: "Data & Communication",
    items: [
      { name: "Google Sheets", icon: FileSpreadsheet },
      { name: "Gmail", icon: Mail },
      { name: "Discord Alerts", icon: MessageCircle },
    ],
  },
  {
    label: "Logic & Integration",
    items: [
      { name: "APIs & Webhooks", icon: Link2 },
      { name: "JavaScript (Code Nodes)", icon: Code2 },
      { name: "Error Handling & Retries", icon: ShieldAlert },
    ],
  },
  {
    label: "AI & Process",
    items: [
      { name: "LLM Tools (Claude, OpenAI, Gemini)", icon: Bot },
      { name: "Prompt Design", icon: Sparkles },
      { name: "Lead Handling & Routing", icon: GitBranch },
    ],
  },
];

const experiences = [
  {
    period: "December 2025 – March 2026",
    role: "Batch 3 Work Immersion Group Leader",
    org: "The ARC (Academic Resource Center)",
    highlights: [
      "Served as the group leader handling a team of 6 members during work experience.",
      "Directed and filmed a promotional video for the ARC library to boost engagement.",
      "Managed team dynamics, aligning members with different ideals and attitudes to deliver a polished final video product.",
    ],
  },
  {
    period: "August 2025 – March 2026",
    role: "Research Assistant Leader",
    org: "Senior High School Research Project",
    highlights: [
      "Co-led a research team to ensure smooth data gathering and academic paper development.",
      "Followed up on tasks for individual members to maintain project momentum and meet deadlines.",
      "Collaborated heavily on the research process while maintaining organization within the group.",
    ],
  },
];

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<PortfolioMedia | null>(null);
  const [activeDemo, setActiveDemo] = useState<(typeof featuredWorkflows)[number] | null>(null);


  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveMedia(null);
        setActiveDemo(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header / Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container-tight flex h-16 items-center justify-between">
          <a href="#" className="text-lg font-semibold tracking-tight text-foreground">
            RAB
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full press bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Get in touch
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border/50 bg-background md:hidden">
            <nav className="container-tight flex flex-col gap-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-full press bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Get in touch
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero / Header Section */}
        <section className="container-tight flex flex-col justify-center py-16 pt-28 lg:py-20 lg:pt-32">
          <div className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
                AI Automation Specialist
              </p>
              <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                <span className="whitespace-nowrap">
                  Robb Andrei <span className="text-accent">Belen</span>
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-warm-muted lg:mx-0">
                I build custom AI workflows that eliminate manual tasks to <span className="font-medium text-white">save</span> your team <span className="font-medium text-white">hours every week.</span>
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a
                  href="#contact"
                  className="press inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  <Mail size={18} />
                  Contact me
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Learn more
                  <ArrowDown size={18} />
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-center lg:pl-6">
              <div
                className="group relative cursor-pointer"
                onClick={() =>
                  setActiveMedia({
                    type: "image",
                    src: robbPortrait,
                    title: "Robb Andrei Belen",
                    caption: "AI Automation Specialist",
                  })
                }
              >
                <div className="h-56 w-56 overflow-hidden rounded-full border-2 border-accent/30 p-1.5 shadow-[0_0_50px_-12px_oklch(0.62_0.13_150/0.45)] transition-transform duration-300 group-hover:scale-[1.02] sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                  <img
                    src={robbPortrait}
                    alt="Robb Andrei Belen"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <span className="absolute bottom-3 right-3 h-5 w-5 rounded-full border-2 border-background bg-accent" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-background/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/30">
                    <Maximize2 size={22} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About / Objective */}
        <section id="about" className="section-padding border-t border-border/50 bg-card">
          <div className="container-tight">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  About Me
                </h2>
                <div className="mt-4 h-1 w-16 rounded-full bg-accent" />
              </div>
              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I am an IT student and automation builder who loves seeing results. I use tools like{" "}
                  <span className="text-foreground">Make.com</span>,{" "}
                  <span className="text-foreground">Zapier</span>, and{" "}
                  <span className="text-foreground">n8n</span>{" "}
                  to kill boring, repetitive tasks and build highly efficient AI workflows.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  When I am not busy, you can usually find me listening to classic hip-hop and j-pop while practicing certain skills that would help my craft. I want to help you help yourself by removing unnecessary steps, so let us team up and automate your workload!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section id="tech" className="section-padding">
          <div className="container-tight">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-widest text-accent">Tools & Technologies</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Tech Stack
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The platforms and tools I use to design, build, and maintain lead automation workflows.
              </p>
            </div>

            <div className="space-y-10">
              {techGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {group.label}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <article
                          key={item.name}
                          className={`reveal glow-hover group flex min-h-24 items-center gap-5 rounded-2xl border transition-colors ${
                            group.featured
                              ? "min-h-32 border-accent/60 bg-accent/[0.04] p-7 shadow-md shadow-accent/10 hover:border-accent"
                              : "border-border/60 bg-card p-5 hover:border-accent/50"
                          }`}
                        >
                          <div
                            className={`grid shrink-0 place-items-center rounded-xl ${
                              group.featured
                                ? "h-16 w-16 bg-accent text-accent-foreground"
                                : "h-12 w-12 bg-accent-teal-subtle text-accent"
                            }`}
                          >
                            {item.badge ? (
                              <span className="text-xl font-semibold">{item.badge}</span>
                            ) : Icon ? (
                              <Icon size={24} strokeWidth={1.6} />
                            ) : null}
                          </div>
                          <div className="min-w-0">
                            <p className={`${group.featured ? "text-lg" : "text-base"} font-medium text-foreground`}>
                              {item.name}
                            </p>
                            {item.tag && (
                              <p className="mt-1 text-xs font-medium text-accent">{item.tag}</p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="section-padding border-t border-border/50">
          <div className="container-tight">
            <div className="mb-16 max-w-2xl reveal">
              <p className="text-sm font-medium uppercase tracking-widest text-accent">Selected Work</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Portfolio
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A growing collection of automations, builds, and projects I've created.
              </p>
            </div>

            <section aria-labelledby="featured-automations-heading" className="mb-16">
              <h3
                id="featured-automations-heading"
                className="mb-6 text-2xl font-semibold tracking-tight text-foreground"
              >
                Featured Automations
              </h3>
              <div className="grid gap-5 sm:grid-cols-2">
                {featuredWorkflows.map((workflow, index) => {
                  const embedUrl = toLoomEmbedUrl(workflow.loomUrl);

                  return (
                    <article
                      key={index}
                      className="flex min-h-64 flex-col border-t border-border/60 py-6"
                    >
                      <p className="text-xs font-medium uppercase tracking-widest text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h4 className="mt-3 text-xl font-semibold text-foreground">
                        {workflow.title}
                      </h4>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        {workflow.description}
                      </p>
                      <p className="mt-3 text-sm text-warm-muted">{workflow.tools}</p>
                      <div className="mt-auto pt-6">
                        {embedUrl ? (
                          <div className="aspect-video w-full overflow-hidden border border-border/60 bg-card">
                            <iframe
                              src={embedUrl}
                              title={`Loom demo for ${workflow.title}`}
                              className="h-full w-full"
                              loading="lazy"
                              allow="encrypted-media; fullscreen; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        ) : (
                          <Button
                            type="button"
                            variant="outline"
                            disabled={!embedUrl}
                            onClick={() => setActiveDemo(workflow)}
                            aria-label={`Watch Demo: ${workflow.title}`}
                          >
                            <Play />
                            Watch Demo
                          </Button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <div className="space-y-16">
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                More Automation Projects
              </h3>
              {portfolioGroups.map((group, gIdx) => (
                <div key={gIdx} className="reveal">
                  <h3 className="mb-6 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight text-foreground">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    {group.label}
                  </h3>

                  <div className="grid gap-6 sm:grid-cols-2">
                    {group.items.map((item, iIdx) => (
                      <PortfolioCard
                        key={iIdx}
                        item={item}
                        onClick={() => item.src && setActiveMedia(item)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>



        {/* Experience */}
        <section id="experience" className="section-padding border-t border-border/50 bg-card">
          <div className="container-tight">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-widest text-accent">Work & Leadership</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Experience
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Leadership roles that sharpened my project management, communication, and workflow skills.
              </p>
            </div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="relative rounded-2xl border border-border/60 bg-background p-8 lg:p-10"
                >
                  <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-accent" />
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-medium uppercase tracking-widest text-accent">{exp.period}</p>
                      <h3 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">{exp.role}</h3>
                      <p className="mt-1 text-muted-foreground">{exp.org}</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-3 text-muted-foreground">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-border/60 bg-background p-8 lg:p-10">
              <h3 className="text-xl font-semibold text-foreground">Education</h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-medium text-foreground">Lyceum of the Philippines University – Cavite</p>
                  <p className="mt-1 text-muted-foreground">TVL-ICT · Graduated 2026</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Advanced Coursework</p>
                  <p className="mt-1 text-muted-foreground">Information and Communication Technology, Java Programming Language</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        {certifications.length > 0 && (
          <section id="certifications" className="section-padding border-t border-border/50">
            <div className="container-tight">
              <div className="mb-12 max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-accent">Credentials</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Certifications
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert) => (
                  <article
                    key={`${cert.issuer}-${cert.name}`}
                    className="glow-hover flex flex-col rounded-2xl border border-border/60 bg-card p-6 transition-colors hover:border-accent/50"
                  >
                    {cert.image && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMedia({ type: "image", src: cert.image ?? null, title: cert.name, caption: cert.issuer })
                        }
                        className="mb-5 overflow-hidden rounded-xl border border-border/60"
                        aria-label={`Enlarge certificate: ${cert.name}`}
                      >
                        <img src={cert.image} alt={`${cert.name} certificate from ${cert.issuer}`} className="w-full" />
                      </button>
                    )}
                    <p className="text-xs font-medium uppercase tracking-widest text-accent">{cert.date}</p>
                    <h3 className="mt-2 text-lg font-semibold text-foreground">{cert.name}</h3>
                    <p className="mt-1 text-muted-foreground">{cert.issuer}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cert.skills.map((skill) => (
                        <li key={skill} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                          {skill}
                        </li>
                      ))}
                    </ul>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-accent hover:underline"
                      >
                        <Link2 size={16} />
                        Verify
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Contact */}
        <section id="contact" className="section-padding">
          <div className="container-tight text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">Get in Touch</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Contact
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Have a workflow to automate or a project in mind? Reach out directly — I’ll respond as soon as possible.
            </p>

            <div className="mx-auto mt-10 flex max-w-md flex-col items-stretch justify-center gap-5">
              <div className="group flex items-center gap-5 rounded-2xl border border-border/60 bg-card p-6 text-left">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground shadow-lg shadow-accent/20">
                  <Mail size={24} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p className="truncate text-lg font-semibold text-foreground">robbandrei.belen@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container-tight flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Robb Andrei Belen. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted-foreground">
              robbandrei.belen@gmail.com
            </span>
          </div>
        </div>
      </footer>

      <Lightbox media={activeMedia} onClose={() => setActiveMedia(null)} />
      <LoomDemoModal demo={activeDemo} onClose={() => setActiveDemo(null)} />
    </div>
  );
}

function LoomDemoModal({
  demo,
  onClose,
}: {
  demo: (typeof featuredWorkflows)[number] | null;
  onClose: () => void;
}) {
  const embedUrl = toLoomEmbedUrl(demo?.loomUrl ?? null);
  if (!demo || !embedUrl) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-background/95 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Demo: ${demo.title}`}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="absolute right-4 top-4 h-11 w-11 rounded-full bg-card text-foreground hover:bg-accent hover:text-accent-foreground"
        aria-label="Close demo"
      >
        <X />
      </Button>
      <div
        className="w-full max-w-5xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
          <div className="aspect-video">
            <iframe
              src={embedUrl}
              title={`Loom demo: ${demo.title}`}
              className="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
        <p className="mt-4 text-center text-lg font-semibold text-foreground">
          {demo.title}
        </p>
      </div>
    </div>
  );
}

function Lightbox({
  media,
  onClose,
}: {
  media: PortfolioMedia | null;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!media || !media.src) return null;

  async function togglePip() {
    const video = videoRef.current;
    if (!video) return;

    try {
      if ((document as any).pictureInPictureElement) {
        await (document as any).exitPictureInPicture?.();
      } else {
        await (video as any).requestPictureInPicture?.();
      }
    } catch {
      // PiP not supported or blocked
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={media.title}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-card text-foreground shadow-lg transition-colors hover:bg-accent hover:text-accent-foreground"
        aria-label="Close"
      >
        <X size={22} />
      </button>

      <div
        className="relative w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl">
          {media.type === "image" ? (
            <img
              src={media.src}
              alt={media.title}
              className="max-h-[80vh] w-full object-contain"
            />
          ) : (
            <div className="relative">
              <video
                ref={videoRef}
                src={media.src}
                controls
                autoPlay
                className="max-h-[80vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={togglePip}
                className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="Toggle picture in picture"
                title="Toggle picture in picture"
              >
                <PictureInPicture size={18} />
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 text-center">
          <p className="text-lg font-semibold text-foreground">{media.title}</p>
          <p className="text-sm text-muted-foreground">{media.caption}</p>
        </div>
      </div>
    </div>
  );
}

function JavaIcon({ size = 24, strokeWidth = 1.5 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 18c2.5-.5 4-1.5 4-3 0-2.5-3.5-3.5-3.5-5.5 0-1.5 1.5-2.5 1.5-4.5 0-3-3.5-4-7-4s-7 1-7 4c0 2 1.5 3 1.5 4.5 0 2-3.5 3-3.5 5.5 0 1.5 1.5 2.5 4 3" />
      <path d="M9 19c0 1.5 1.5 3 3 3s3-1.5 3-3" />
      <path d="M9 22h6" />
    </svg>
  );
}
