import React, { useEffect, useState } from "react";
import { ArrowUpRight, BatteryCharging, ChevronDown, Cloud, Code2, Cpu, Github, Linkedin, Mail, MapPin, Menu, Workflow, X } from "lucide-react";
import { ButtonLink } from "./components/ui/button";
import { Badge } from "./components/ui/badge";

// ---- Quick data knobs (edit here without touching the UI) ----
const PROFILE = {
  name: "Pavith Vishnu S",
  role: "Senior Software Engineer at Fluence Energy",
  location: "Coimbatore, India",
  about:
    "I work on battery energy storage systems (BESS) and industrial connectivity. I work across Rust, Python, and C, with a background in embedded Linux, edge computing, and IoT, from field devices to the cloud.",
  links: {
    github: "https://github.com/pavithvishnu",
    linkedin: "https://www.linkedin.com/in/pavithvishnu",
    email: "mailto:pavith21297@gmail.com",
    resume: "/resume.pdf" 
  }
};

const MAIN_SKILLS = {
  title: "Battery energy storage (BESS) and industrial protocols",
  items: ["Modbus", "OPC UA", "MQTT", "LoRaWAN", "HTTP", "Protocol conversion"],
};

const SKILLS = [
  { icon: Code2, title: "Languages", items: ["Rust", "Python", "Embedded C"] },
  { icon: Cpu, title: "Embedded and edge", items: ["Zephyr / RTOS", "Yocto / Buildroot", "Containers", "TensorFlow / Edge AI"] },
  { icon: Cloud, title: "Cloud", items: ["Azure IoT", "AWS IoT Core", "Eclipse IoT"] },
  { icon: Workflow, title: "Architecture", items: ["Solution architecture", "Microservice orchestration", "Data flow management"] },
];

const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    org: "Fluence Energy",
    period: "Dec 2025 – Present",
    points: [
      "Working on software for battery energy storage systems (BESS).",
      "Hands-on with industrial protocols: Modbus, OPC UA, and MQTT.",
      "Working on protocol conversion between industrial and messaging protocols."
    ],
  },
  {
    role: "Principal Engineer",
    org: "TinkerBlox Technology Private Limited",
    period: "Oct 2023 – Dec 2025",
    points: [
      "A technology company focusing on embedded and edge solutions",
      "Increased efficiency by 30% by leading and designing development of a runtime alternative Docker/podman for embedded and edge devices.",
      "Increased security by implementing service isolation using Linux namespaces, cgroups, and netlink.",
      "Designed tooling for service lifecycle management and automation.",
      "Built custom Linux distributions with Yocto for ARM-based architectures.",
      "Contributed to solution engineering and system architecture design for edge deployments.",
      "Integrated Azure DevOps with Event Grid and CI/CD pipelines for streamlined delivery."
    ],
  },
  {
    role: "Member Technical Staff",
    org: "HCLTech",
    period: "Sep 2021 – Sep 2023",
    points: [
      "Served as an IoT Edge Network Specialist focusing on IIoT sensor-based product development.",
      "Integrated protocol stacks: MQTT, LoRaWAN, Kafka, BLE on ESP32 devices (ESP-IDF).",
      "Developed bootloaders for custom hardware leveraging Zephyr RTOS.",
      "Led board bring-up and hardware validation for NXP i.MX-based automotive platforms using the Yocto Project.",
      "Built end-to-end IoT pipelines from edge devices to cloud using the Eclipse IoT stack (Mosquitto, Hono, Ditto, Kanto).",
      "Delivered 90% performance optimization and 90% cost reduction in smart energy meter cloud integration workflows.",
      "Hands-on with embedded systems, RTOS (Zephyr, FreeRTOS), Yocto builds, cloud integration, and edge computing."

    ],
  },
  {
    role: "Freelancer - Embedded and IoT Developer",
    org: "Duplex Healthcare (Australia)",
    period: "Dec 2020 – Mar 2021",
    points: [
      "Integrated sensors with Heltec LoRa boards and implemented data calibration and AWS IoT Core integration.",
      "Expanded LoRaWAN coverage and enabled TTN integration for healthcare IoT solutions.",
      "Trained interns on embedded build systems and IoT workflows."

    ],
  },
  {
    role: "Incubatee Entrepreneur",
    org: "TBI @ KEC",
    period: "Mar 2019 – Feb 2021",
    points: [
      "Enhanced wildlife preservation efforts, reducing animal distress incidents by 90% by developing real-time monitoring systems.",
      "Conducted customer validation and prototype deployments across multiple field sites.",
      "Applied LoRaWAN and TensorFlow transfer learning for classification-based monitoring."
    ],
  },
  {
    role: "Fellowship (LaunchPad)",
    org: "Forge",
    period: "Aug 2018 – Feb 2019",
    points: [
      "Explored emerging technologies to build rapid PoC prototypes",
      "Conducted field surveys and user research for product validation",
      "Deployed prototypes for data collection and IoT experimentation"
    ],
  },
];

const PROJECTS = [
  {
    title: "OpenFriday",
    desc:
      "A private, on-device personal assistant for Android phones and Wear OS watches, built for India. It tracks expenses, investments, and health, controls a smart home, and answers by voice.",
    tags: ["Kotlin", "Android", "Wear OS", "On-device AI"],
    link: "https://github.com/pavithvishnu/openfriday",
  },
  {
    title: "IndiMQ",
    desc:
      "An MQTT 3.1.1 and 5 broker written in Rust for edge and cloud. It ships as a single binary with on-disk persistence, clustering, a SQL rule engine, and Sparkplug B support.",
    tags: ["Rust", "MQTT 5", "Sparkplug B", "Edge"],
    link: "https://github.com/kovaiedge/indiMQ",
  },
];

const CERTS = [
  "Graduate Diploma in Hardware/AIoT Product Design and Engineering at Forge Accelerator.",
  "Programming for Everybody (Getting Started with Python) - Coursera"
];

const PATENT = [
  "A real-time monitoring system and method for movements of pachyderms in areas surrounding forests using LoRa WAN (Low Power Wide Area Networks) and providing instantaneous alerts to people. Published in the E-Journal of the Indian Patent Office, 8th Jan 2021."
]


const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#patent", label: "Patent" },
  { href: "#contact", label: "Contact" },
];

// Roles after this many are collapsed until opened.
const OPEN_ROLES = 3;

// ---- UI helpers ----
const container = "max-w-6xl mx-auto px-5 sm:px-8";

function Section({ id, title, className = "", children }: { id: string; title: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-14 sm:py-20 ${className}`}>
      <div className={container}>
        <h2 id={`${id}-title`} className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 list-disc pl-5 space-y-2 text-muted marker:text-accent max-w-prose">
      {points.map((p) => <li key={p}>{p}</li>)}
    </ul>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-brand text-white dark:border-b dark:border-line">
      <div className={`${container} h-16 flex items-center justify-between gap-4`}>
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-3 font-semibold">
          <img src="/web-app-manifest-192x192.png" alt="" width={36} height={36} className="rounded-lg" />
          {PROFILE.name}
        </a>
        <nav aria-label="Main" className="hidden md:flex gap-1">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="px-3 py-2.5 rounded-lg text-sm text-white/85 hover:text-white hover:bg-white/10">{n.label}</a>
          ))}
        </nav>
        <button
          type="button"
          className="md:hidden size-11 -mr-2 grid place-items-center rounded-lg hover:bg-white/10"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="md:hidden absolute inset-x-0 top-full bg-brand border-y border-white/15 px-5 pb-4 shadow-lg">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-lg">{n.label}</a>
        ))}
      </nav>
    </header>
  );
}

export default function Portfolio() {
  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:m-2 focus:px-4 focus:py-3 focus:rounded-lg focus:bg-white focus:text-zinc-900">Skip to content</a>
      <Header />

      <main id="main">
        {/* Hero */}
        <section className="bg-brand text-white">
          <div className={`${container} py-12 md:py-20 grid md:grid-cols-2 items-center gap-10 lg:gap-14`}>
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-[2.5rem] lg:text-6xl font-extrabold tracking-tight leading-[1.05]">{PROFILE.name}</h1>
              <p className="mt-4 text-lg font-semibold text-highlight">{PROFILE.role}</p>
              <p className="mt-4 text-white/90 text-lg leading-relaxed max-w-prose">{PROFILE.about}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-white/80"><MapPin className="w-4 h-4" aria-hidden /> {PROFILE.location}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#projects" variant="light">See my projects</ButtonLink>
                <ButtonLink href={PROFILE.links.resume} target="_blank" rel="noreferrer" variant="outline-light">Download resume</ButtonLink>
              </div>
            </div>
            <img
              src="/me-1200.webp"
              alt={`Portrait of ${PROFILE.name}`}
              width={1200}
              height={1200}
              className="w-full h-auto rounded-3xl border border-white/15"
            />
          </div>
        </section>

        <Section id="about" title="About" className="dark:pt-0">
          <p className="mt-5 text-xl leading-relaxed max-w-3xl">
            I enjoy designing systems that bridge hardware and cloud: efficient firmware, secure messaging, and clean data flows. I currently work on battery energy storage systems at Fluence Energy. Outside work, I build open-source software: IndiMQ, an MQTT broker written in Rust, and OpenFriday, a private assistant for Android.
          </p>
        </Section>

        <Section id="skills" title="Skills" className="bg-surface">
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            <div className="col-span-2 lg:col-span-4 rounded-2xl bg-page border border-line p-5 sm:p-8 grid lg:grid-cols-2 gap-x-12 gap-y-6 lg:items-center">
              <div className="flex items-center gap-4">
                <span className="size-12 shrink-0 grid place-items-center rounded-xl bg-accent text-page"><BatteryCharging className="w-6 h-6" aria-hidden /></span>
                <h3 className="text-xl sm:text-2xl font-bold leading-tight">{MAIN_SKILLS.title}</h3>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-[auto_auto_auto] gap-x-4 gap-y-3 sm:text-lg font-medium">
                {MAIN_SKILLS.items.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            {SKILLS.map(({ icon: Icon, title, items }) => (
              <div key={title} className="rounded-2xl bg-page border border-line p-4 sm:p-6">
                <Icon className="w-7 h-7 text-accent" aria-hidden />
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <ul className="mt-3 space-y-2 text-[15px] sm:text-base leading-snug text-muted">
                  {items.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Open-source projects">
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
              <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="group flex flex-col rounded-2xl bg-surface border border-line p-6 sm:p-8 hover:border-accent transition-colors">
                <h3 className="text-2xl font-bold flex items-center justify-between gap-3">
                  {p.title}
                  <ArrowUpRight className="w-6 h-6 shrink-0" aria-hidden />
                </h3>
                <p className="mt-3 text-muted leading-relaxed">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => <Badge key={t}>{t}</Badge>)}
                </div>
                <span className="mt-auto pt-6 inline-flex items-center gap-2 font-semibold text-accent group-hover:underline underline-offset-4"><Github className="w-4 h-4" aria-hidden /> View on GitHub</span>
              </a>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience" className="bg-surface">
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {EXPERIENCE.map((e, i) => (
              <li key={e.org} className="py-7 grid md:grid-cols-[12rem_minmax(0,1fr)] gap-x-10 gap-y-1">
                <div className="text-muted md:pt-1">{e.period}</div>
                {i < OPEN_ROLES ? (
                  <div>
                    <h3 className="text-xl font-bold">{e.role}</h3>
                    <div className="font-medium text-accent">{e.org}</div>
                    <Points points={e.points} />
                  </div>
                ) : (
                  <details className="group">
                    <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-start justify-between gap-4">
                      <span>
                        <span role="heading" aria-level={3} className="block text-xl font-bold">{e.role}</span>
                        <span className="block font-medium text-accent">{e.org}</span>
                      </span>
                      <ChevronDown className="w-6 h-6 mt-1 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <Points points={e.points} />
                  </details>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <div className={`${container} grid md:grid-cols-2 gap-x-16 gap-y-12 py-14 sm:py-20`}>
          <section id="patent" aria-labelledby="patent-title">
            <h2 id="patent-title" className="text-3xl font-bold tracking-tight">Patent</h2>
            {PATENT.map((p) => <p key={p} className="mt-5 text-muted leading-relaxed">{p}</p>)}
          </section>
          <section id="certifications" aria-labelledby="certifications-title">
            <h2 id="certifications-title" className="text-3xl font-bold tracking-tight">Certifications</h2>
            <ul className="mt-5 space-y-4 text-muted leading-relaxed">
              {CERTS.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </section>
        </div>
      </main>

      <footer id="contact" className="bg-brand text-white dark:border-t dark:border-line py-14 sm:py-20">
        <div className={container}>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact</h2>
          <p className="mt-4 text-lg text-white/90 max-w-prose">Get in touch about industrial IoT, MQTT, or my open-source projects.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={PROFILE.links.email} variant="light"><Mail className="w-4 h-4" aria-hidden /> Email me</ButtonLink>
            <ButtonLink href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" variant="outline-light"><Linkedin className="w-4 h-4" aria-hidden /> LinkedIn</ButtonLink>
            <ButtonLink href={PROFILE.links.github} target="_blank" rel="noreferrer" variant="outline-light"><Github className="w-4 h-4" aria-hidden /> GitHub</ButtonLink>
          </div>
          <p className="mt-12 text-sm text-white/75">© {new Date().getFullYear()} {PROFILE.name}</p>
        </div>
      </footer>
    </div>
  );
}
