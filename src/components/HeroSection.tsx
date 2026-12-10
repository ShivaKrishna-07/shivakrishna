import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";

const disciplines = [
  "Software Engineer",
  "Full-Stack Engineer",
  "AI Engineer",
];

const techLogos = [
  { name: "OpenAI", logo: "/logos/openai.svg" },
  { name: "LangGraph", logo: "/logos/langgraph.svg" },
  { name: "AWS", logo: "/logos/aws.svg" },
  { name: "Codex", logo: "/logos/codex.svg" },
  { name: "Node.js", logo: "/icons/nodejs.svg" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
  { name: "Claude", logo: "/logos/claude.svg" },
  { name: "React", logo: "/icons/reactjs.svg" },
  { name: "Python", logo: "/icons/python.svg" },
  { name: "Next.js", logo: "/logos/nextdotjs.svg" },
  { name: "Docker", logo: "/icons/docker.svg" },
  { name: "TypeScript", logo: "/icons/typescript.svg" },
  { name: "Redis", logo: "/logos/redis.svg" },
];

const mobileTechRows = [
  techLogos.slice(0, Math.ceil(techLogos.length / 2)),
  techLogos.slice(Math.ceil(techLogos.length / 2)),
];

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>
            Software Engineer
            <br />
            building <span>AI products.</span>
          </h1>

          <p className="hero-intro">
            I build AI agents, automation, full stack applications, and backends designed to scale.
            I take products from the first interface through APIs, integrations, and deployment.
          </p>

          <div className="hero-disciplines" aria-label="Focus areas">
            {disciplines.map((label) => (
              <div className="hero-discipline" key={label}>
                <i aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="hero-actions">
            <a className="action-button action-button-primary hero-primary-action" href="#work">
              Explore selected work <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <a
              className="action-button action-button-secondary hero-resume-action"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>

        </div>

        <div className="hero-tech-ribbon" aria-label="Technologies I work with">
          <span className="hero-tech-label">TOOLS I REACH FOR</span>
          <div className="hero-tech-viewport hero-tech-desktop-viewport">
            <div className="hero-tech-window">
              {[0, 1].map((copy) => (
                <div className="hero-tech-track" key={copy} aria-hidden={copy === 1}>
                  {techLogos.map((tech) => (
                    <span className="hero-tech-item" key={`${copy}-${tech.name}`}>
                      <Image src={tech.logo} width={20} height={20} alt="" />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="hero-tech-mobile-rows">
            {mobileTechRows.map((row, rowIndex) => (
              <div
                className={`hero-tech-viewport hero-tech-mobile-viewport${rowIndex === 1 ? " is-reverse" : ""}`}
                key={rowIndex}
              >
                <div className="hero-tech-window">
                  {[0, 1].map((copy) => (
                    <div className="hero-tech-track" key={copy} aria-hidden={copy === 1}>
                      {row.map((tech) => (
                        <span className="hero-tech-item" key={`${copy}-${tech.name}`}>
                          <Image src={tech.logo} width={20} height={20} alt="" />
                          <span>{tech.name}</span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
