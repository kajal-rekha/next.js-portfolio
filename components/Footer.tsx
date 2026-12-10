import Link from "next/link";
import { ArrowUp } from "lucide-react";
import {
  BiLogoGithub,
  BiLogoLinkedin,
  BiLogoTwitter,
} from "react-icons/bi";
import { SiLeetcode } from "react-icons/si";
import Reveal from "./Reveal";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

const socialLinks = [
  {
    href: "https://github.com/kajal-rekha",
    label: "GitHub",
    icon: BiLogoGithub,
  },
  {
    href: "https://www.linkedin.com/in/kajal-rekha",
    label: "LinkedIn",
    icon: BiLogoLinkedin,
  },
  {
    href: "https://x.com/kajalreka",
    label: "X / Twitter",
    icon: BiLogoTwitter,
  },
  {
    href: "https://leetcode.com/u/kajalrekha",
    label: "LeetCode",
    icon: SiLeetcode,
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-primary text-light">
      <div className="wrapper py-10">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          <Reveal
            animation="fade-up"
            delay={0}
            offset={0}
            anchorPlacement="top-bottom"
          >
            <Link
              href="/"
              className="font-mono text-xl font-bold tracking-tight text-white transition-colors hover:text-white/80"
            >
              &lt;KR/&gt;
            </Link>
            <p className="mt-2 max-w-sm text-sm text-white/65">
              Full-Stack Developer building clean, scalable web applications
              with MERN, Next.js, and TypeScript.
            </p>
          </Reveal>

          <Reveal
            animation="fade-up"
            delay={100}
            offset={0}
            anchorPlacement="top-bottom"
          >
            <div className="flex flex-wrap items-center gap-6">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </Reveal>

          <Reveal
            animation="fade-up"
            delay={180}
            offset={0}
            anchorPlacement="top-bottom"
          >
            <div className="flex items-center gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal
          animation="fade-up"
          delay={240}
          offset={0}
          anchorPlacement="top-bottom"
        >
          <div className="mt-6 flex flex-col items-center justify-between gap-4 text-sm text-white/65 sm:flex-row">
            <p>© {new Date().getFullYear()} Kajal Rekha. All rights reserved.</p>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              Back to top
              <ArrowUp size={13} />
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};

export default Footer;
