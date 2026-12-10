"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const profileLinks = [
  { title: "GitHub", href: "https://github.com/ShivaKrishna-07", logo: "/logos/github.svg" },
  { title: "LinkedIn", href: "https://www.linkedin.com/in/shivaaa07/", logo: "/logos/linkedin.svg" },
  { title: "LeetCode", href: "https://leetcode.com/u/shiva__7/", logo: "/logos/leetcode-official.svg" },
  { title: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/user/shiva__07/", logo: "/logos/geeksforgeeks.svg" },
  { title: "X", href: "https://x.com/shiva_123_", logo: "/logos/x.svg" },
];

export type NavbarRoute = {
  title: string;
  href: string;
};

export type NavbarRoutes = NavbarRoute[];

export interface NavbarProps {
  routes: NavbarRoutes;
}

export default function Navbar({ routes }: NavbarProps) {
  const [activeHref, setActiveHref] = useState("#home");
  const [profilesOpen, setProfilesOpen] = useState(false);
  const profilesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionIds = routes.map(({ href }) => href.replace(/^#/, ""));
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null);
      const current = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= marker && bounds.bottom > marker;
      });
      const fallback = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= marker);
      const nextId = (current ?? fallback)?.id ?? sectionIds[0];
      setActiveHref(`#${nextId}`);
    };

    const syncFromHash = () => {
      const validHash = routes.some(({ href }) => href === window.location.hash);
      if (validHash) setActiveHref(window.location.hash);
      requestAnimationFrame(updateActiveSection);
    };

    syncFromHash();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [routes]);

  useEffect(() => {
    if (!profilesOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!profilesRef.current?.contains(event.target as Node)) setProfilesOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfilesOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [profilesOpen]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          className="site-wordmark"
          href="#home"
          aria-label="Shiva Krishna, home"
          onClick={(event) => {
            event.preventDefault();
            setActiveHref("#home");
            setProfilesOpen(false);
            if (window.location.hash !== "#home") {
              window.history.pushState(null, "", "#home");
            }
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            });
          }}
        >
          <span className="site-wordmark-mark" aria-hidden="true">
            <Image src="/brand-mark.svg" width={30} height={30} alt="" />
          </span>
          <span className="site-wordmark-name"><b>Shiva</b><em>Krishna</em></span>
        </Link>
        <nav className="site-navigation" aria-label="Main navigation">
          <ul>
            {routes.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className={`site-navigation-link${activeHref === route.href ? " is-active" : ""}`}
                  aria-current={activeHref === route.href ? "location" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    setActiveHref(route.href);
                    if (window.location.hash !== route.href) {
                      window.history.pushState(null, "", route.href);
                    }
                    const targetId = route.href.replace(/^#/, "");
                    if (targetId === "home") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                >
                  {route.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header-actions" aria-label="Quick links">
          <a
            className="site-header-resume"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume <span aria-hidden="true">↗</span>
          </a>
          <a className="site-header-social" href="https://github.com/ShivaKrishna-07" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <Image src="/logos/github.svg" width={20} height={20} alt="" />
          </a>
          <a className="site-header-social" href="https://www.linkedin.com/in/shivaaa07/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <Image src="/logos/linkedin.svg" width={20} height={20} alt="" />
          </a>
          <div className="site-profiles" ref={profilesRef}>
            <button
              className="site-header-profiles-trigger"
              type="button"
              aria-haspopup="menu"
              aria-expanded={profilesOpen}
              onClick={() => setProfilesOpen((open) => !open)}
            >
              Profiles <ChevronDown size={14} aria-hidden="true" />
            </button>
            {profilesOpen && (
              <div className="site-profiles-menu" role="menu" aria-label="Find me online">
                <p>Find me online</p>
                {profileLinks.map((profile) => (
                  <a
                    key={profile.title}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setProfilesOpen(false)}
                  >
                    <Image src={profile.logo} width={19} height={19} alt="" />
                    <span>{profile.title}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
