"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  type ChangeEvent,
  type KeyboardEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { FEATURED_PROJECTS } from "@/data/projects";
import TechStack from "@/components/tech-stack";
import { useScrollDrivenTabs } from "@/hooks/use-scroll-driven-tabs";

function formatTime(time: number) {
  if (!Number.isFinite(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function FormattedProjectText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) => part.startsWith("**") && part.endsWith("**")
        ? <strong key={index}>{part.slice(2, -2)}</strong>
        : part)}
    </>
  );
}

function ProjectDemoModal({
  project,
  onClose,
}: {
  project: (typeof FEATURED_PROJECTS)[number];
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === " " && event.target === document.body) {
        event.preventDefault();
        void togglePlayback();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, togglePlayback]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
  };

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    if (videoRef.current) videoRef.current.currentTime = nextTime;
    setTime(nextTime);
  };

  const toggleFullscreen = async () => {
    if (!frameRef.current) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await frameRef.current.requestFullscreen();
    }
  };

  const close = () => {
    videoRef.current?.pause();
    onClose();
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <motion.div
      className="film-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <motion.div
        className="film-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-title"
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.99 }}
        transition={{ duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="film-dialog-head">
          <div className="film-heading-brand">
            <Image src={project.logo} alt="" width={30} height={30} />
            <div>
              <p className="film-overline">PRODUCT DEMO</p>
              <h2 id="demo-title">{project.name}</h2>
            </div>
          </div>
          <div className="film-dialog-actions">
            <a className="action-button action-button-secondary film-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit product <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button className="film-close" type="button" onClick={close} aria-label="Close video">
              <X size={19} />
            </button>
          </div>
        </div>

        <div className="film-player" ref={frameRef}>
          <video
            key={project.id}
            ref={videoRef}
            className="film-video"
            src={project.videoUrl}
            poster={project.screenshots[0].src}
            autoPlay
            muted={muted}
            playsInline
            preload="auto"
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
            onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
            onClick={() => void togglePlayback()}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          {!playing && (
            <button
              className="film-center-play"
              type="button"
              aria-label="Play product demo"
              onClick={() => void togglePlayback()}
            >
              <Play size={24} fill="currentColor" />
            </button>
          )}
          <div className="film-controls">
            <input
              aria-label="Video position"
              className="film-scrubber"
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={Math.min(time, duration || 100)}
              onChange={seek}
              style={{ "--film-progress": `${progress}%` } as CSSProperties}
            />
            <div className="film-control-row">
              <div className="film-controls-left">
                <button type="button" className="film-control-button" onClick={() => void togglePlayback()} aria-label={playing ? "Pause video" : "Play video"}>
                  {playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
                </button>
                <button type="button" className="film-control-button" onClick={toggleMute} aria-label={muted ? "Unmute video" : "Mute video"}>
                  {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
                </button>
                <span className="film-time">{formatTime(time)} <span>/</span> {formatTime(duration)}</span>
              </div>
              <button type="button" className="film-control-button" onClick={() => void toggleFullscreen()} aria-label="Toggle fullscreen">
                <Maximize2 size={18} />
              </button>
            </div>
          </div>
        </div>
        <p className="film-dialog-caption">A closer look at the product in use.</p>
      </motion.div>
    </motion.div>
  );
}

function ProjectVideoPreview({ project, shouldPlay = true }: { project: (typeof FEATURED_PROJECTS)[number]; shouldPlay?: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearViewport(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.05 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!isNearViewport || reduceMotion || !shouldPlay) {
      video.pause();
      return;
    }
    void video.play().catch(() => undefined);
    return () => video.pause();
  }, [isNearViewport, reduceMotion, project.id, shouldPlay]);

  return (
    <div className="project-video-stage" ref={frameRef}>
      <video
        ref={videoRef}
        className={`project-preview-video${videoReady ? " is-ready" : ""}`}
        src={isNearViewport ? project.previewUrl : undefined}
        autoPlay={shouldPlay && isNearViewport && !reduceMotion}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${project.name} product preview`}
        onLoadedData={() => setVideoReady(true)}
      />
    </div>
  );
}

function ProjectCardContent({
  project,
  active,
  onPrevious,
  onNext,
  onDemo,
}: {
  project: (typeof FEATURED_PROJECTS)[number];
  active: boolean;
  onPrevious?: () => void;
  onNext?: () => void;
  onDemo: () => void;
}) {
  const [showAllHighlights, setShowAllHighlights] = useState(false);

  return (
    <>
      <div className="project-preview-column">
        <div className="project-preview">
          <div className="project-preview-toolbar">
            <div className="preview-window-dots" aria-hidden="true"><i /><i /><i /></div>
            <span className="preview-window-title">
              <Image src={project.logo} alt="" width={19} height={19} />
              <span>{project.name}</span>
            </span>
          </div>
          {active && (
            <div className="project-mobile-carousel-controls" aria-label="Project carousel controls">
              <button type="button" onClick={onPrevious} aria-label="Previous project">
                <ChevronLeft size={21} aria-hidden="true" />
              </button>
              <button type="button" onClick={onNext} aria-label="Next project">
                <ChevronRight size={21} aria-hidden="true" />
              </button>
            </div>
          )}
          <ProjectVideoPreview project={project} shouldPlay={active} />
        </div>

        <div className="project-action-row">
          <a className="action-button action-button-primary hero-primary-action project-action project-action-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Visit product <ArrowUpRight size={17} />
          </a>
          <button className="action-button action-button-secondary project-action project-action-secondary" type="button" onClick={onDemo}>
            <Play size={15} fill="currentColor" /> Watch demo
          </button>
        </div>
        <TechStack items={project.technologies} className="project-tech-stack" />
      </div>

      <div className="project-details">
        <div className="project-detail-heading">
          <div className="project-name-lockup">
            <Image src={project.logo} alt={`${project.name} logo`} width={38} height={38} className="project-detail-logo" />
            <div><h3>{project.name}</h3></div>
          </div>
        </div>

        <div className="project-detail-body">
          <p className="project-description">{project.description}</p>
          <ul
            className={`project-highlights${showAllHighlights ? " is-expanded" : ""}`}
            id={active ? `project-highlights-${project.id}` : undefined}
          >
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <span><Check size={13} strokeWidth={2.6} /></span>
                <span className="project-highlight-copy"><FormattedProjectText text={highlight} /></span>
              </li>
            ))}
          </ul>
          {active && project.highlights.length > 3 && (
            <button
              className="mobile-show-more"
              type="button"
              aria-expanded={showAllHighlights}
              aria-controls={`project-highlights-${project.id}`}
              onClick={() => setShowAllHighlights((expanded) => !expanded)}
            >
              {showAllHighlights ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [demoOpen, setDemoOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const project = FEATURED_PROJECTS[activeIndex];
  const { sectionRef, goToIndex } = useScrollDrivenTabs(FEATURED_PROJECTS.length, setActiveIndex);

  const selectProject = (index: number) => {
    const nextIndex = (index + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    if (nextIndex !== activeIndex) {
      const wrappedForward = activeIndex === FEATURED_PROJECTS.length - 1 && nextIndex === 0;
      const wrappedBackward = activeIndex === 0 && nextIndex === FEATURED_PROJECTS.length - 1;
      setSlideDirection(wrappedForward ? 1 : wrappedBackward ? -1 : nextIndex > activeIndex ? 1 : -1);
    }
    goToIndex(nextIndex);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;
    selectProject(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % FEATURED_PROJECTS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    } else {
      return;
    }
    event.preventDefault();
    selectProject(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="project-section scroll-driven-showcase scroll-mt-28 px-6 py-24 sm:px-14 md:px-20"
      style={{ "--showcase-scroll-length": `${FEATURED_PROJECTS.length * 55}svh` } as CSSProperties}
    >
      <div className="showcase-sticky-stage mx-auto max-w-7xl">
        <div className="project-section-heading">
          <div>
            <p className="project-kicker">SELECTED WORK</p>
            <h2>Built to solve <em>real problems.</em></h2>
          </div>
        </div>

        <div
          className="project-workbench scroll-driven-workbench"
          style={{ "--showcase-progress": `${activeIndex / Math.max(1, FEATURED_PROJECTS.length - 1)}` } as CSSProperties}
        >
          <aside className="project-rail" aria-label="Selected work">
            <div className="project-rail-top">
              <span>WORK INDEX</span>
              <span>04</span>
            </div>
            <div className="project-tabs" role="tablist" aria-label="Select a featured build">
              {FEATURED_PROJECTS.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => { tabRefs.current[index] = node; }}
                  id={`project-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  aria-controls="project-panel"
                  tabIndex={activeIndex === index ? 0 : -1}
                  className={`project-tab${activeIndex === index ? " is-active" : ""}`}
                  onClick={() => selectProject(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span className="project-tab-index">0{index + 1}</span>
                  <Image src={item.logo} alt="" width={32} height={32} className="project-tab-logo" />
                  <span className="project-tab-labels">
                    <strong>{item.name}</strong>
                    <small>{item.category}</small>
                  </span>
                  <ArrowUpRight className="project-tab-arrow" size={17} aria-hidden="true" />
                </button>
              ))}
            </div>
          </aside>

          <div className="project-mobile-deck" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <div className="project-panel project-panel-neighbor is-previous" aria-hidden="true">
              <ProjectCardContent project={FEATURED_PROJECTS[(activeIndex + FEATURED_PROJECTS.length - 1) % FEATURED_PROJECTS.length]} active={false} onDemo={() => undefined} />
            </div>
            <div className="project-panel project-panel-neighbor is-next" aria-hidden="true">
              <ProjectCardContent project={FEATURED_PROJECTS[(activeIndex + 1) % FEATURED_PROJECTS.length]} active={false} onDemo={() => undefined} />
            </div>
            <div
              key={project.id}
              className="project-panel"
              id="project-panel"
              role="tabpanel"
              aria-labelledby={`project-tab-${project.id}`}
              tabIndex={0}
              style={{ "--carousel-offset": `${slideDirection * 22}px` } as CSSProperties}
            >
              <ProjectCardContent
                project={project}
                active
                onPrevious={() => selectProject(activeIndex - 1)}
                onNext={() => selectProject(activeIndex + 1)}
                onDemo={() => setDemoOpen(true)}
              />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {demoOpen && <ProjectDemoModal key={project.id} project={project} onClose={() => setDemoOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
