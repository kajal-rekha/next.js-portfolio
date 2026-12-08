"use client";

import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const RESUME_URL =
  "https://drive.google.com/file/d/1_n-b4Kgcg-SpadZzCLomEr1Wk-N8kK0y/view?usp=drive_link";

const navLinks = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

const Navbar = () => {
  const router = useRouter();
  const [toggle, setToggle] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleToggle = () => setToggle((prev) => !prev);
  const handleClose = () => setToggle(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(scrollTop > 16);
      setScrollProgress(
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0,
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!toggle) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setToggle(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggle]);

  useEffect(() => {
    if (router.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = navLinks.map((link) => link.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [router.pathname]);

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (router.pathname === "/") {
      return activeSection === link.sectionId;
    }
    if (router.pathname === "/projects" && link.sectionId === "projects") {
      return true;
    }
    return false;
  };

  return (
    <nav className="relative" aria-label="Main navigation">
      {/* ================= DESKTOP / MAIN NAVBAR ================= */}
      <div
        className={`fixed left-0 right-0 top-0 z-[99] h-[72px] border-b backdrop-blur-md transition-all duration-300 ${
          isScrolled
            ? "border-slate-200/90 bg-white/95 shadow-[0_8px_30px_rgba(33,24,68,0.06)]"
            : "border-slate-200/50 bg-white/80"
        }`}
      >
        <div
          aria-hidden="true"
          style={{ width: `${scrollProgress}%` }}
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary via-blue to-secondary transition-[width] duration-150 ease-out"
        />
        <div className="wrapper flex h-full items-center justify-between">
          {/* ================= LOGO ================= */}
          <div data-aos="fade-right" data-aos-duration="700">
            <Link
              href="/"
              onClick={handleClose}
              aria-label="Kajal Rekha - Home"
              className="font-mono text-xl font-bold tracking-tight text-primary transition-colors duration-200 hover:text-blue md:text-2xl"
            >
              &lt;KR/&gt;
            </Link>
          </div>

          {/* ================= DESKTOP NAV ================= */}
          <div
            data-aos="fade-down"
            data-aos-duration="700"
            className="hidden md:block"
          >
            <div className="flex items-center gap-7">
              {navLinks.map((link) => {
                const active = isLinkActive(link);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-1 text-[15px] font-medium transition-colors duration-200 ${
                      active
                        ? "font-semibold text-blue"
                        : "text-slate-600 hover:text-blue"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-blue" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ================= RESUME ================= */}
          <div
            data-aos="fade-left"
            data-aos-duration="700"
            className="hidden md:block"
          >
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-light transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Download Resume
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* ================= MOBILE MENU BUTTON ================= */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={handleToggle}
              aria-label={toggle ? "Close menu" : "Open menu"}
              aria-expanded={toggle}
              className="flex h-10 w-10 items-center justify-center rounded-md text-primary transition-colors duration-200 hover:bg-slate-100"
            >
              {toggle ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {toggle && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[97] bg-slate-900/20 md:hidden"
            onClick={handleClose}
          />

          {/* Menu */}
          <div className="fixed inset-x-0 bottom-0 top-[72px] z-[98] overflow-y-auto bg-white shadow-lg md:hidden">
            <div className="wrapper py-8">
              <div className="flex flex-col items-center gap-6">
                {/* Navigation Links */}
                <div className="flex flex-col items-center gap-5">
                  {navLinks.map((link) => {
                    const active = isLinkActive(link);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={handleClose}
                        aria-current={active ? "page" : undefined}
                        className={`text-base font-medium transition-colors duration-200 ${
                          active
                            ? "font-semibold text-blue"
                            : "text-slate-700 hover:text-blue"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>

                {/* Resume */}
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-light transition-all duration-200 hover:bg-primary/90"
                >
                  Download Resume
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
