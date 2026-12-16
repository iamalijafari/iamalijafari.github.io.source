import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Server,
  Sparkles,
  X,
} from "lucide-react";

const profile = {
  email: "alijafari98.mail@gmail.com",
  github: "https://github.com/iamalijafari",
  linkedin: "https://www.linkedin.com/in/iamalijafari",
  resume: "/assets/Ali_Jafari_Resume_ATS.pdf",
};

const navigation = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Credentials", "credentials"],
];

const impact = [
  { value: "5+", label: "years in software engineering" },
  { value: "~1,500", label: "organisations using the platform" },
  { value: "<1s", label: "account validation, down from 12s" },
];

const experience = [
  {
    period: "Feb 2026 — Present",
    role: "Senior Backend Engineer (.NET)",
    company: "Chargoon",
    description:
      "Leading backend delivery for enterprise financial systems, from technical design through production deployment.",
    achievements: [
      "Led a government tax-service integration and delivered 10+ production API endpoints.",
      "Reduced a timeout-prone process from 90 seconds to 20 seconds through SQL optimization and parallelization.",
      "Mentor engineers through code reviews, onboarding, and maintainability-focused refactoring.",
    ],
  },
  {
    period: "Mar 2023 — Feb 2026",
    role: "Mid-Level Backend Engineer (.NET)",
    company: "Chargoon",
    description:
      "Built and maintained ASP.NET Core APIs and high-volume data access for complex enterprise workflows.",
    achievements: [
      "Optimized SQL Server and Dapper-based data access for performance and reliability.",
      "Partnered with infrastructure engineers to cut logical database reads by 50%.",
      "Resolved production issues across large customer databases and modernized legacy services.",
    ],
  },
  {
    period: "Jan 2021 — Mar 2023",
    role: "Backend Engineer — Intern to Junior",
    company: "Chargoon",
    description:
      "Progressed from internship to backend ownership while delivering features for production enterprise applications.",
    achievements: [
      "Implemented ASP.NET Core features, including authentication and authorization.",
      "Supported debugging, automated testing, production fixes, and feature delivery.",
    ],
  },
  {
    period: "Sep 2019 — Oct 2020",
    role: "Windows Forms Developer (VB.NET)",
    company: "Sarvak Drilling Services",
    description:
      "Developed internal desktop applications and relational-database workflows that automated business processes.",
    achievements: [],
  },
];

const projects = [
  {
    featured: true,
    eyebrow: "Event-driven backend",
    title: "UrlShortener",
    description:
      "I separated redirect handling from analytics so a retry in the background worker won’t count the same visit twice.",
    highlights: [
      "Atomic click updates and a transactional outbox in PostgreSQL",
      "RabbitMQ consumers that deduplicate events by ID",
      "Redis caching and OpenTelemetry tracing",
      "Integration tests with Testcontainers",
    ],
    stack: ["ASP.NET Core", "PostgreSQL", "RabbitMQ", "Redis", "Docker"],
    href: "https://github.com/iamalijafari/UrlShortener",
  },
  {
    eyebrow: "Bilingual web application",
    title: "PlannerApp",
    description:
      "I built a planning tool that calculates progress from the most detailed plans, so completing a task never counts its parent twice.",
    highlights: [
      "Yearly goals broken down into monthly, weekly and daily plans",
      "English and Persian layouts with Gregorian and Jalali calendars",
      "Automated tests for progress calculations",
    ],
    stack: ["ASP.NET Core", "Next.js", "PostgreSQL", "Docker"],
    href: "https://github.com/iamalijafari/PlannerApp",
    demo: "https://plannerapp-web.onrender.com/",
  },
  {
    eyebrow: "Team prototype · BridgeX",
    title: "TwinSight",
    description:
      "Our team built a prototype to explore how a proposed change, such as guest checkout, could affect other services before implementation.",
    highlights: [
      "Maps dependencies across six parts of a simulated store",
      "Compares a full rollout, a phased release and a delay",
      "Shows risks, costs and assumptions using sample data",
    ],
    stack: ["JavaScript", "Playwright", "GitHub Actions"],
    href: "https://github.com/iamalijafari/TwinSight",
  },
];

const capabilities = [
  {
    icon: Server,
    title: "Backend & APIs",
    items: [
      "C# and ASP.NET Core",
      "REST API design",
      "Dapper and EF Core",
      "Authentication & authorization",
      "Swagger / OpenAPI",
    ],
  },
  {
    icon: Database,
    title: "Data & Performance",
    items: [
      "SQL Server and PostgreSQL",
      "Query optimization",
      "Database design",
      "High-volume workloads",
      "Production diagnostics",
    ],
  },
  {
    icon: Layers3,
    title: "Architecture & Quality",
    items: [
      "Clean Architecture",
      "SOLID and design patterns",
      "xUnit and NSubstitute",
      "Refactoring and code review",
      "System design",
    ],
  },
  {
    icon: Code2,
    title: "Delivery & Collaboration",
    items: [
      "Docker and Docker Compose",
      "GitHub Actions and Azure DevOps",
      "CI/CD workflows",
      "Agile / Scrum",
      "Technical mentoring",
    ],
  },
];

const certificates = [
  {
    title: "CS50AI",
    subtitle: "Introduction to Artificial Intelligence with Python",
    issuer: "Harvard University",
    date: "Dec 2023",
    href: "https://cs50.harvard.edu/certificates/cad015f6-1464-4aeb-9a64-0be7fbba699a",
  },
  {
    title: "CS50P",
    subtitle: "Introduction to Programming with Python",
    issuer: "Harvard University",
    date: "Oct 2023",
    href: "https://cs50.harvard.edu/certificates/cb3abd94-1eca-4fac-b29b-9dd65c92dbf3",
  },
  {
    title: "CS50x",
    subtitle: "Introduction to Computer Science",
    issuer: "Harvard University",
    date: "Sep 2023",
    href: "https://cs50.harvard.edu/certificates/13d354da-b167-4c51-82f6-c7db441e2dc3",
  },
];

const education = [
  {
    degree: "M.Sc. Biotechnology",
    school: "Amirkabir University of Technology",
    period: "2021 — 2024",
  },
  {
    degree: "B.Eng. Chemical Engineering",
    school: "University of Tehran",
    period: "2016 — 2020",
  },
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Ali Jafari, home">
          <span>AJ</span>
          <strong>Ali Jafari</strong>
        </a>

        <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">
            <Download size={16} aria-hidden="true" />
            Résumé
          </a>
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="availability">
            <span />
            Open to backend engineering opportunities in Ireland
          </div>

          <p className="hero-kicker">Senior Backend Engineer · .NET</p>
          <h1>
            I build .NET APIs for
            <span> financial software.</span>
          </h1>
          <p className="hero-summary">
            I’m Ali Jafari, a backend engineer with 5+ years at Chargoon. I use
            C#, ASP.NET Core and SQL Server to help accountants validate accounts,
            process large datasets and close the books at year-end.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} aria-hidden="true" />
              Connect on LinkedIn
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <Sparkles size={16} aria-hidden="true" />
              Open to relocation · Work permit support needed
            </span>
          </div>
        </motion.div>

        <motion.aside
          className="hero-panel"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={reduceMotion ? {} : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Professional highlights"
        >
          <div className="panel-topline">
            <span>Engineering snapshot</span>
            <span className="panel-status">Available</span>
          </div>
          <div className="profile-frame">
            <img
              className="profile-photo"
              src="/assets/profile.jpg"
              alt="Ali Jafari, Senior Backend Engineer"
              width="1024"
              height="1024"
              fetchPriority="high"
            />
            <div className="profile-caption">
              <strong>Ali Jafari</strong>
              <span>Senior Backend Engineer · .NET</span>
            </div>
          </div>
          <div className="code-window">
            <div className="code-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <pre>
              <code>
                <span className="code-muted">{"// measurable engineering impact"}</span>
                {"\n"}
                <span className="code-blue">public</span> <span className="code-blue">record</span> Impact(
                {"\n  "}
                <span className="code-green">int</span> Customers = <span className="code-orange">1500</span>,
                {"\n  "}
                <span className="code-green">string</span> Validation = <span className="code-yellow">"12s → &lt;1s"</span>,
                {"\n  "}
                <span className="code-green">string</span> Focus = <span className="code-yellow">"Reliable APIs"</span>
                {"\n"});
              </code>
            </pre>
          </div>
          <div className="panel-stack">
            {["ASP.NET Core", "SQL Server", "Clean Architecture", "Docker"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </motion.aside>
      </div>

      <div className="container impact-strip">
        {impact.map((item, index) => (
          <Reveal className="impact-item" delay={index * 0.08} key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container about-layout">
        <SectionHeading
          eyebrow="About"
          title="Making year-end closing work at scale"
          description="Some customers had so many accounting entries that closing the books timed out. Support engineers had to create the entries directly in the database."
        />
        <Reveal className="about-card">
          <div className="about-card-icon">
            <BriefcaseBusiness aria-hidden="true" />
          </div>
          <div>
            <p>
              I split database inserts into batches and ran CPU-intensive mapping
              steps in parallel. Customers could then generate closing and profit-and-loss
              entries directly in the application.
            </p>
            <p>
              In a separate account validation workflow, I changed how we cached
              account data and reduced response time from about 12 seconds to under one second.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section section-muted">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="From intern to senior backend engineer"
          description="From implementation and production support to technical leadership, performance work, and mentoring."
        />
        <div className="timeline">
          {experience.map((role, index) => (
            <Reveal className="timeline-item" delay={index * 0.06} key={`${role.role}-${role.period}`}>
              <div className="timeline-marker" aria-hidden="true">
                <span />
              </div>
              <div className="timeline-period">{role.period}</div>
              <article className="timeline-card">
                <div className="timeline-title">
                  <div>
                    <h3>{role.role}</h3>
                    <p>{role.company} · Tehran, Iran</p>
                  </div>
                </div>
                <p className="timeline-description">{role.description}</p>
                {role.achievements.length > 0 && (
                  <ul>
                    {role.achievements.map((achievement) => (
                      <li key={achievement}>
                        <Check size={16} aria-hidden="true" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Selected projects"
          title="What I’ve built"
          description="Two personal projects and a team prototype from Chargoon’s Pol innovation event."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal
              className={`project-card ${project.featured ? "project-featured" : ""}`}
              delay={index * 0.08}
              key={project.title}
            >
              <div className="project-card-top">
                <div>
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                </div>
                <a
                  className="icon-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <p className="project-description">{project.description}</p>
              <ul className="project-highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={15} aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="tag-list">
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className="project-actions">
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} repository`}>
                  <Github size={17} aria-hidden="true" />
                  Repository
                </a>
                {project.demo && (
                  <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section section-muted">
      <div className="container">
        <SectionHeading
          eyebrow="Technical toolkit"
          title="Tools and practices"
          description="At Chargoon I work primarily with C#, ASP.NET Core, SQL Server and Dapper. My own projects also use PostgreSQL, Redis and RabbitMQ."
        />
        <div className="capability-grid">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Reveal className="capability-card" delay={index * 0.05} key={capability.title}>
                <div className="capability-icon">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{capability.title}</h3>
                <ul>
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section id="credentials" className="section">
      <div className="container credentials-layout">
        <div>
          <SectionHeading
            eyebrow="Credentials"
            title="Education and certificates"
            description="Formal engineering education and computer-science coursework shape a multidisciplinary approach to problem solving."
          />
          <div className="education-list">
            {education.map((item, index) => (
              <Reveal className="education-item" delay={index * 0.06} key={item.degree}>
                <div className="credential-icon">
                  <GraduationCap aria-hidden="true" />
                </div>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                  <span>{item.period}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="certificate-panel">
          <div className="certificate-panel-heading">
            <div className="credential-icon">
              <Award aria-hidden="true" />
            </div>
            <div>
              <p className="eyebrow">Harvard University</p>
              <h3>CS50 certificates</h3>
            </div>
          </div>
          <div className="certificate-list">
            {certificates.map((certificate) => (
              <a key={certificate.title} href={certificate.href} target="_blank" rel="noreferrer">
                <div>
                  <strong>{certificate.title}</strong>
                  <span>{certificate.subtitle}</span>
                  <small>
                    {certificate.issuer} · {certificate.date}
                  </small>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Reveal className="contact-card">
          <div className="contact-copy">
            <p className="eyebrow">Let’s work together</p>
            <h2>Looking for a backend engineer who cares about the details?</h2>
            <p>
              I’m looking for a senior .NET backend role in Ireland. I’m ready to
              relocate and will need employer support for an Irish employment permit.
            </p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                Start a conversation
              </a>
              <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">
                <Download size={18} aria-hidden="true" />
                View résumé
              </a>
            </div>
          </div>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              <span>
                <small>Email</small>
                {profile.email}
              </span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin aria-hidden="true" />
              <span>
                <small>LinkedIn</small>
                {profile.linkedin.replace("https://", "")}
              </span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" />
              <span>
                <small>GitHub</small>
                github.com/iamalijafari
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <a className="brand" href="#home" aria-label="Back to top">
          <span>AJ</span>
          <strong>Ali Jafari</strong>
        </a>
        <p>Senior Backend Engineer · Building dependable software with .NET.</p>
        <div className="footer-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
