import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Search,
  Send,
  ShieldCheck,
  WandSparkles,
  Workflow,
} from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/ShivaKrishna-07", logo: "/logos/github.svg" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shivaaa07/", logo: "/logos/linkedin.svg" },
  { label: "LeetCode", href: "https://leetcode.com/u/shiva__7/", logo: "/logos/leetcode-official.svg" },
  { label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/user/shiva__07/", logo: "/logos/geeksforgeeks.svg" },
  { label: "X", href: "https://x.com/shiva_123_", logo: "/logos/x.svg" },
];

const disciplines = [
  "Software Engineer",
  "Full-Stack Engineer",
  "AI Engineer",
];

const agentStages = [
  { label: "Understand", Icon: Search },
  { label: "Plan", Icon: Workflow },
  { label: "Act", Icon: WandSparkles },
  { label: "Verify", Icon: ShieldCheck },
  { label: "Deliver", Icon: Send },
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

          <div className="hero-social-row">
            <span className="hero-social-label">AROUND THE WEB</span>
            <div className="hero-social-links" aria-label="Social profiles">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  className="hero-social-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <span className="hero-social-logo">
                    <Image
                      src={link.logo}
                      width={18}
                      height={18}
                      alt=""
                      className={link.label === "X" ? "hero-social-image-x" : undefined}
                    />
                  </span>
                  <span>{link.label}</span>
                  <ArrowUpRight aria-hidden="true" size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <aside className="hero-principle" aria-label="How I build agentic systems">
          <div className="hero-principle-topline">
            <span>AGENTIC AI / HUMAN-LED</span>
            <span className="hero-principle-mark" aria-hidden="true"><Bot size={20} /></span>
          </div>
          <h2>Agents handle the steps.<br /><em>People stay in control.</em></h2>
          <p>Systems plan tasks, use tools, check their work, and bring people in when a decision needs judgment.</p>

          <div className="hero-agent-map" aria-label="AI agent workflow: understand, plan, act, verify, deliver">
            <div className="hero-agent-coordinator">
              <span className="hero-coordinator-icon"><Bot size={17} aria-hidden="true" /></span>
              <span className="hero-coordinator-copy"><small>WORKFLOW ORCHESTRATOR</small><strong>Human goal → verified result</strong></span>
              <span className="hero-agent-live"><i /> HUMAN-LED</span>
            </div>
            <div className="hero-agent-flowline" aria-hidden="true"><span /></div>
            <div className="hero-agent-stages">
              {agentStages.map(({ label, Icon }, index) => (
                <div className="hero-agent-stage" key={label}>
                  <span className="hero-agent-stage-icon"><Icon size={17} aria-hidden="true" /></span>
                  <small>0{index + 1}</small>
                  <strong>{label}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-principle-footer">
            <span>TOOL USE</span><i /><span>OUTPUT CHECKS</span><i /><span>HUMAN REVIEW</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
