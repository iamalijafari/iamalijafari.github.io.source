import { useEffect, useRef } from "react";

import {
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
  Server,
} from "lucide-react";

const profile = {
  email: "alijafari98.mail@gmail.com",
  github: "https://github.com/iamalijafari",
  linkedin: "https://www.linkedin.com/in/iamalijafari",
  resume: "./assets/Ali_Jafari_Resume_ATS.pdf?v=ff975854",
};

const navigation = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Credentials", "credentials"],
  ["Contact", "contact"],
];

const impact = [
  { value: "5+", label: "years in software engineering" },
  { value: "~1,500", label: "organisations using the platform" },
  { value: "≈345 ms", label: "account-code validation stored procedure on one slow test case, down from 27.9 s" },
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
      "Worked with infrastructure engineers to halve logical database reads for a paginated query.",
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
    eyebrow: "Distributed inventory demo",
    title: "Fold & Field",
    description:
      "I built a small stationery storefront to show how concurrent orders can reserve the last items without overselling.",
    highlights: [
      "Separate Orders and Inventory services with PostgreSQL",
      "Atomic stock updates and reservations in one transaction",
      "Transactional outbox and duplicate-safe RabbitMQ processing",
      "Docker Compose demo and broker replacement check in CI",
    ],
    stack: ["ASP.NET Core", "PostgreSQL", "RabbitMQ", "Docker Compose"],
    href: "https://github.com/iamalijafari/inventory-reservation-store",
  },
  {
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
    demo: "https://twinsight.pages.dev/",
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

function Reveal({ children, className = "" }) {
  return <div className={className}>{children}</div>;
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
  return <header className="mast"><a className="signature" href="#home" aria-label="Ali Jafari, home">aj.</a>
    <nav aria-label="Career links"><a href={profile.resume}>Résumé</a><a href={profile.github}>GitHub</a><a href="#contact">Contact</a></nav>
  </header>;
}

function Hero() {
  return <section id="home" className="opening" aria-labelledby="name">
    <div className="cover"><div className="image-window"><img src="./assets/profile.jpg?v=9cb5b56e" alt="Ali Jafari" /></div>
      <div className="cover-copy"><p className="role">Senior Backend Engineer (.NET)</p><h1 id="name">Ali<br/> Jafari.</h1>
        <p className="bio">I build C# APIs and optimise SQL Server queries at Chargoon. Our financial software helps accountants at around 1,500 organisations close their books.</p>
        <a className="work-link" href="#projects">Selected work ↓</a>
      </div>
      <p className="location">Tehran, Iran <span>Open to relocation to Ireland</span></p>
    </div>
  </section>;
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
              On one slow test case, reusing the hierarchy traversal reduced account-code
              validation stored-procedure execution from 27.9 s to about 345 ms.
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
          description="I joined Chargoon in 2021 and now lead backend feature delivery and mentor junior engineers."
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

const papers = [[236,219,231], [234,197,154], [213,224,191], [200,201,230]];

function Projects() {
  return <section id="projects" className="work" aria-labelledby="work-heading">
    <h2 id="work-heading">Selected work</h2>
    {projects.map((item,i)=><article className="spread" key={item.title}>
      <div className="spread-head"><span>{String(i+1).padStart(2,"0")} / 04</span><span>{item.eyebrow}</span></div>
      <h3>{item.title}</h3><div className="project-body"><p>{item.description}</p>
      <div><p>{i === 0 ? "In a local Inventory API test, ten requests each asked for all three units. One succeeded, nine returned HTTP 409, and stock reached zero." : item.highlights[0]}</p>
      <div className="links"><a href={item.href}>Repository</a>{item.demo && <a href={item.demo}>Live demo</a>}</div></div></div>
    </article>)}
  </section>;
}

// Native scrolling drives one photographic crop and a continuous colour field.
function useComposition(container) {
  useEffect(()=>{
    const root=container.current, opening=root.querySelector(".opening");
    const work=root.querySelector(".work"), spreads=[...work.querySelectorAll(".spread")];
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const clamp=n=>Math.max(0,Math.min(1,n));
    let frame=0;
    function paint(){
      frame=0;
      if(motion.matches){root.style.removeProperty("--open");return;}
      const rect=opening.getBoundingClientRect();
      root.style.setProperty("--open",clamp(-rect.top/(innerHeight*.48)).toFixed(4));
      const line=innerHeight*.48;
      let color=papers[0];
      spreads.forEach((el,i)=>{
        const box=el.getBoundingClientRect();
        const t=clamp((line-box.top)/box.height);
        el.style.setProperty("--sweep", clamp((innerHeight-box.top)/(innerHeight+box.height)).toFixed(4));
        if(i<papers.length-1 && box.top<=line)
          color=papers[i].map((c,j)=>Math.round(c+(papers[i+1][j]-c)*t));
      });
      work.style.setProperty("--sheet",color.join(" "));
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
    paint();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    motion.addEventListener("change",schedule);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);motion.removeEventListener("change",schedule);};
  },[container]);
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
            <h2>Let’s talk about your team.</h2>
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
  const main = useRef(null);
  useComposition(main);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" ref={main} tabIndex="-1">
        <Hero />
        <Projects />
        <nav className="contents" aria-label="Portfolio sections">{navigation.map(([label,id])=><a key={id} href={"#"+id}>{label}</a>)}</nav>
        <About />
        <div className="impact-band">{impact.map(item=><p key={item.label}><b>{item.value}</b> {item.label}</p>)}</div>
        <Experience />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
