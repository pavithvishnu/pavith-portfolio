import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Menu, X, ArrowLeftRight, BatteryCharging, TerminalSquare, Cpu, Radio, BrainCircuit, Boxes, Wrench, Cloud } from "lucide-react";
import { ButtonLink } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";

// ---- Quick data knobs (edit here without touching the UI) ----
const PROFILE = {
  name: "Pavith Vishnu S",
  tagline: "BESS • Industrial IoT • Embedded",
  location: "Coimbatore, India",
  about:
    "Senior Software Engineer working on battery energy storage systems (BESS) and industrial connectivity. I work across Rust, Python, and C, with a background in embedded Linux, edge computing, and IoT, from field devices to the cloud.",
  links: {
    github: "https://github.com/pavithvishnu",
    linkedin: "https://www.linkedin.com/in/pavithvishnu",
    email: "mailto:pavith21297@gmail.com",
    resume: "/resume.pdf" 
  }
};

const SKILLS = [
  { icon: <BatteryCharging className="w-4 h-4" />, text: "Battery Energy Storage (BESS)" },
  { icon: <Radio className="w-4 h-4" />, text: "Modbus / OPC UA / MQTT" },
  { icon: <ArrowLeftRight className="w-4 h-4" />, text: "Protocol Conversion" },
  { icon: <Cpu className="w-4 h-4" />, text: "Embedded C / C" },
  { icon: <TerminalSquare className="w-4 h-4" />, text: "Rust" },
  { icon: <TerminalSquare className="w-4 h-4" />, text: "Python" },
  { icon: <Boxes className="w-4 h-4" />, text: "RTOS /Zephyr" },
  { icon: <Boxes className="w-4 h-4" />, text: "Containers" },
  { icon: <Wrench className="w-4 h-4" />, text: "Yocto / Buildroot" },
  { icon: <Radio className="w-4 h-4" />, text: "HTTP / LoRaWAN" },
  { icon: <Cloud className="w-4 h-4" />, text: "Azure IOT / AWS IOT Core / Eclipse IOT " },
  { icon: <BrainCircuit className="w-4 h-4" />, text: "TensorFlow • Edge AI" },
  { icon: <BrainCircuit className="w-4 h-4" />, text: "Solution Architecture / Microservice Orchestration /Data Flow Management" },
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
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certification" },
  { href: "#patent", label: "Patent" },
  { href: "#contact", label: "Contact" },
];

// ---- UI helpers ----
const container = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
const sectionTitle = (t: string) => (
  <motion.h2
    className="text-2xl sm:text-3xl font-semibold tracking-tight"
    initial={{ opacity: 0, y: 8 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    {t}
  </motion.h2>
);

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100">
      {/* Header / Hero */}
      <header className="border-b border-zinc-800/60 sticky top-0 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/70 z-50">
        <div className={`${container} py-4 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className="size-9 shrink-0 rounded-2xl bg-zinc-800 grid place-items-center">
              <img src="/web-app-manifest-512x512.png" alt="icon" className="w-9 h-9 rounded-lg" />

            </div>
            <div>
              <div className="text-base font-semibold">{PROFILE.name}</div>
              <div className="text-xs text-zinc-400">{PROFILE.tagline}</div>
            </div>
          </div>
          <nav aria-label="Main" className="hidden md:flex items-center gap-3">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-zinc-300 hover:text-white">{n.label}</a>
            ))}
          </nav>
          <button
            type="button"
            className="md:hidden size-11 -mr-2 grid place-items-center rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        <nav id="mobile-menu" aria-label="Main" hidden={!menuOpen} className="md:hidden absolute inset-x-0 top-full bg-zinc-950 border-y border-zinc-800 px-4 sm:px-6 py-2">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="block py-3 text-zinc-200 hover:text-white">{n.label}</a>
          ))}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="py-14 sm:py-20">
        <div className={container}>
          <motion.div
            className="grid md:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
                Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-300">{PROFILE.name}</span>
              </h1>
              <p className="mt-4 text-zinc-300 text-base sm:text-lg max-w-prose">
                {PROFILE.about}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={PROFILE.links.resume} target="_blank" rel="noreferrer">Download Resume</ButtonLink>
                <ButtonLink variant="secondary" href="#experience">View Experience</ButtonLink>
              </div>
              <div className="mt-6 flex items-center gap-4 text-zinc-300">
                <span className="inline-flex items-center gap-1 text-sm"><MapPin className="w-4 h-4" /> {PROFILE.location}</span>
                <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="hover:text-white" aria-label="GitHub"><Github className="w-5 h-5" /></a>
                <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-white" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
                <a href={PROFILE.links.email} className="hover:text-white" aria-label="Email"><Mail className="w-5 h-5" /></a>
              </div>
            </div>
            <div className="relative">
              <motion.div
                className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 border border-zinc-800 p-1"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className="h-full w-full rounded-2xl bg-zinc-900 grid place-items-center overflow-hidden">
                  <img
                    src="/me.jpg" 
                    alt="My Photo" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-10 border-t border-zinc-800/60">
        <div className={container}>
          {sectionTitle("About")}
          <p className="mt-4 text-zinc-300 max-w-3xl">
            I enjoy designing systems that bridge hardware and cloud: efficient firmware, secure messaging, and clean data flows. I currently work on battery energy storage systems at Fluence Energy. Outside work, I build open-source software: IndiMQ, an MQTT broker written in Rust, and OpenFriday, a private assistant for Android.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-10 border-t border-zinc-800/60">
        <div className={container}>
          {sectionTitle("Core Skills")}
          <div className="mt-6 flex flex-wrap gap-2">
            {SKILLS.map((s, i) => (
              <Badge key={i} className="rounded-xl px-3 py-1.5 flex items-center gap-1">
                {s.icon}
                <span className="text-sm">{s.text}</span>
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-10 border-t border-zinc-800/60">
        <div className={container}>
          {sectionTitle("Experience")}
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {EXPERIENCE.map((e, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}>
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between gap-4">
                      <span>{e.role}</span>
                      <span className="text-xs text-zinc-400 shrink-0">{e.period}</span>
                    </CardTitle>
                    <div className="text-sm text-zinc-400">{e.org}</div>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 space-y-2 text-zinc-300 text-sm">
                      {e.points.map((p, j) => <li key={j}>{p}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-10 border-t border-zinc-800/60">
        <div className={container}>
          {sectionTitle("Open-Source Projects")}
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p, i) => (
              <motion.a
                key={i}
                href={p.link}
                target={p.link.startsWith("http") ? "_blank" : undefined}
                rel={p.link.startsWith("http") ? "noreferrer" : undefined}
                className="block"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{p.title}</CardTitle>
                    <p className="text-sm text-zinc-400">{p.desc}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t, k) => (
                        <Badge key={k}>{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-10 border-t border-zinc-800/60">
        <div className={container}>
          {sectionTitle("Certifications")}
          <div className="mt-4 flex flex-wrap gap-2">
            {CERTS.map((c, i) => (
              <Badge key={i}>{c}</Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Patent */}
      <section id="patent" className="py-10 border-t border-zinc-800/60">
        <div className={container}>
          {sectionTitle("Patent")}
          <div className="mt-4 flex flex-wrap gap-2">
            {PATENT.map((c, i) => (
              <Badge key={i}>{c}</Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 border-t border-zinc-800/60">
        <div className={container}>
          {sectionTitle("Contact")}
          <p className="mt-4 text-zinc-300 max-w-2xl">
            Get in touch about industrial IoT, MQTT, or my open-source projects.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={PROFILE.links.email}><Mail className="w-4 h-4" /> Email Me</ButtonLink>
            <ButtonLink variant="secondary" href={PROFILE.links.linkedin} target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4" /> LinkedIn</ButtonLink>
            <ButtonLink variant="secondary" href={PROFILE.links.github} target="_blank" rel="noreferrer"><Github className="w-4 h-4" /> GitHub</ButtonLink>
          </div>
          <div className="mt-8 text-xs text-zinc-500">© {new Date().getFullYear()} {PROFILE.name}. Built with React + Tailwind.</div>
        </div>
      </section>
    </div>
  );
}
