"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { type CSSProperties, type KeyboardEvent, useRef, useState } from "react";

import { EXPERIENCE } from "@/data/experience";
import TechStack from "@/components/tech-stack";
import { useScrollDrivenTabs } from "@/hooks/use-scroll-driven-tabs";

function FormattedExperienceText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return <code key={index}>{part.slice(1, -1)}</code>;
        }
        return part;
      })}
    </>
  );
}

export default function ExperienceShowcase() {
  const [activeId, setActiveId] = useState(EXPERIENCE[0].id);
  const [expandedExperienceIds, setExpandedExperienceIds] = useState<Set<string>>(() => new Set());
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = EXPERIENCE.findIndex(({ id }) => id === activeId);
  const active = EXPERIENCE[activeIndex] ?? EXPERIENCE[0];
  const { sectionRef, goToIndex } = useScrollDrivenTabs(EXPERIENCE.length, (index) => setActiveId(EXPERIENCE[index].id));
  const toggleExperienceHighlights = (id: string) => {
    setExpandedExperienceIds((expanded) => {
      const next = new Set(expanded);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % EXPERIENCE.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (index - 1 + EXPERIENCE.length) % EXPERIENCE.length;
    else return;
    event.preventDefault();
    goToIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="experience-section scroll-driven-showcase scroll-mt-28 px-6 py-24 sm:px-14 md:px-20"
      style={{ "--showcase-scroll-length": `${EXPERIENCE.length * 55}svh` } as CSSProperties}
    >
      <div className="showcase-sticky-stage mx-auto max-w-7xl">
        <div className="experience-heading">
          <div>
            <p className="project-kicker">CAREER NOTES</p>
            <h2>Where I’ve made <em>an impact.</em></h2>
          </div>
        </div>

        <div
          className="experience-workbench scroll-driven-workbench"
          style={{ "--showcase-progress": `${activeIndex / Math.max(1, EXPERIENCE.length - 1)}` } as CSSProperties}
        >
          <aside className="experience-rail" aria-label="Experience history">
            <div className="experience-tabs" role="tablist" aria-label="Choose an experience">
              {EXPERIENCE.map((role, index) => (
                <button
                  key={role.id}
                  ref={(node) => { tabRefs.current[index] = node; }}
                  type="button"
                  role="tab"
                  id={`experience-tab-${role.id}`}
                  aria-selected={activeId === role.id}
                  aria-controls="experience-panel"
                  tabIndex={activeId === role.id ? 0 : -1}
                  className={`experience-tab${activeId === role.id ? " is-active" : ""}`}
                  onClick={() => goToIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span className="experience-logo-frame">
                    <Image src={role.logo} alt="" width={38} height={38} className="experience-company-logo" />
                  </span>
                  <span className="experience-tab-copy">
                    <strong>{role.company}</strong>
                    <small>{role.title}</small>
                  </span>
                  <span className="experience-date-block" aria-label={`${role.dates.start} to ${role.dates.end}`}>
                    <span>{role.dates.start}</span>
                    <i aria-hidden="true">→</i>
                    <span>{role.dates.end}</span>
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div
            className="experience-panel"
            id="experience-panel"
            role="tabpanel"
            aria-labelledby={`experience-tab-${active.id}`}
            tabIndex={0}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active.id}
                className="experience-entry"
                initial={{ opacity: 0, y: 9 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <div className="experience-entry-heading">
                  <div className="experience-company-lockup">
                    <span className="experience-detail-logo-frame">
                      <Image src={active.logo} alt={`${active.company} logo`} width={52} height={52} className="experience-detail-logo" priority />
                    </span>
                    <div>
                      <h3>{active.title}</h3>
                      <div className="experience-links">
                        {active.href ? (
                          <a href={active.href} target="_blank" rel="noopener noreferrer" className="experience-company-link">
                            {active.company}<ArrowUpRight size={14} />
                          </a>
                        ) : <span className="experience-company-link">{active.company}</span>}
                        {active.productHref && (
                          <a className="experience-product-inline" href={active.productHref} target="_blank" rel="noopener noreferrer">
                            {active.productLogo && <Image src={active.productLogo} alt="" width={16} height={16} className="experience-product-logo" />}
                            {active.product}<ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="experience-date-range" aria-label={`${active.dates.start} to ${active.dates.end}`}>
                    <span>{active.dates.start}</span><i aria-hidden="true">→</i><span>{active.dates.end}</span>
                  </p>
                </div>

                <div className="experience-contributions-head">
                  <span>WHAT I WORKED ON</span>
                </div>
                <div className="experience-entry-content">
                  <ul className="experience-contributions">
                    {active.highlights.map((highlight) => (
                      <li key={highlight}>
                        <span className="experience-contribution-check"><Check size={14} strokeWidth={2.5} /></span>
                        <p><FormattedExperienceText text={highlight} /></p>
                      </li>
                    ))}
                  </ul>
                  <TechStack items={active.technologies} className="experience-tech-stack" />
                </div>

              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <ol className="experience-mobile-timeline" aria-label="Work experience timeline">
          {EXPERIENCE.map((role) => {
            const expanded = expandedExperienceIds.has(role.id);
            return (
              <li className="experience-timeline-item" key={role.id}>
                <span className="experience-timeline-marker" aria-hidden="true" />
                <article className="experience-timeline-card">
                  <div className="experience-timeline-heading">
                    <span className="experience-timeline-logo-frame">
                      <Image src={role.logo} alt="" width={38} height={38} className="experience-timeline-logo" />
                    </span>
                    <div>
                      <h3>{role.title}</h3>
                      {role.href ? (
                        <a href={role.href} target="_blank" rel="noopener noreferrer">{role.company}<ArrowUpRight size={13} aria-hidden="true" /></a>
                      ) : <span>{role.company}</span>}
                    </div>
                  </div>
                  <p className="experience-timeline-dates">{role.dates.start}<span aria-hidden="true">·</span>{role.dates.end}</p>
                  <ul
                    className={`experience-timeline-highlights${expanded ? " is-expanded" : ""}`}
                    id={`experience-highlights-${role.id}`}
                  >
                    {role.highlights.map((highlight) => <li key={highlight}><Check size={14} aria-hidden="true" /><span><FormattedExperienceText text={highlight} /></span></li>)}
                  </ul>
                  {role.highlights.length > 3 && (
                    <button
                      className="mobile-show-more"
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`experience-highlights-${role.id}`}
                      onClick={() => toggleExperienceHighlights(role.id)}
                    >
                      {expanded ? "Show less" : "Show more"}
                    </button>
                  )}
                  <TechStack items={role.technologies} className="experience-tech-stack" />
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
