import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import {
  BiLogoFacebook,
  BiLogoGithub,
  BiLogoLinkedin,
  BiLogoTwitter,
} from "react-icons/bi";
import { SiLeetcode } from "react-icons/si";
import Reveal from "./Reveal";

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
  {
    href: "https://www.facebook.com/anowar.kajal",
    label: "Facebook",
    icon: BiLogoFacebook,
  },
];

const coreStack = ["MERN Stack", "Next.js", "TypeScript", "Tailwind CSS"];

const quickStats = [
  { value: "7+", label: "Live Projects" },
  { value: "100+", label: "GitHub Repos" },
  { value: "Remote", label: "Work Ready" },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-20 items-center overflow-hidden bg-gradient-to-b from-[#f3f2fb] via-[#f7f7fc] to-white pt-[104px] pb-16 md:pt-[124px] md:pb-20"
    >
      {/* Subtle architectural dot grid & ambient glows */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="wrapper relative z-10">
        <div className="grid items-center gap-12 md:grid-cols-[1.18fr_0.82fr] md:gap-12 lg:gap-16">
          {/* ================= LEFT CONTENT ================= */}
          <div className="flex flex-col items-start">
            {/* Availability Badge */}
            <Reveal animation="fade-up" delay={0}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue/20 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-sm backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for Remote &amp; Full-Stack Roles
              </div>
            </Reveal>

            {/* Small Intro */}
            <Reveal animation="fade-up" delay={70}>
              <p className="mb-2 text-sm font-semibold tracking-wide text-blue md:text-base">
                Hello, I&apos;m Kajal Rekha —
              </p>
            </Reveal>

            {/* Main Heading */}
            <Reveal animation="fade-up" delay={130}>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                Full-Stack{" "}
                <span className="bg-gradient-to-r from-primary via-blue to-secondary bg-clip-text font-mono font-bold text-transparent">
                  Developer
                </span>
              </h1>
            </Reveal>

            {/* Core Stack Pills */}
            <Reveal animation="fade-up" delay={190}>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200/90 bg-white/85 px-3 py-1.5 text-xs font-semibold text-primary shadow-[0_2px_10px_rgba(33,24,68,0.04)] backdrop-blur-sm sm:text-[13px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Description */}
            <Reveal animation="fade-up" delay={250}>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-[17px] md:leading-8">
                I design and build scalable web applications—from interactive
                storefronts and SaaS dashboards to secure REST APIs—focused on
                clean UI and real-world impact.
              </p>
            </Reveal>

            {/* CTA BUTTONS */}
            <Reveal animation="fade-up" delay={310}>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(33,24,68,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue hover:shadow-[0_14px_30px_-10px_rgba(102,75,175,0.55)]"
                >
                  View My Work
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/40 hover:text-blue"
                >
                  Let&apos;s Connect
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </Reveal>

            {/* SOCIAL LINKS + QUICK PROOF STATS */}
            <Reveal animation="fade-up" delay={370} className="w-full">
              <div className="mt-8 flex flex-col gap-6 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
                {/* Social Buttons */}
                <div className="flex items-center gap-2.5">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/40 hover:bg-blue hover:text-white"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </a>
                    );
                  })}
                </div>

                {/* Quick Stats */}
                <div className="flex items-center gap-6">
                  {quickStats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={`flex flex-col ${
                        idx > 0 ? "border-l border-slate-200 pl-6" : ""
                      }`}
                    >
                      <span className="font-heading text-lg font-extrabold leading-none text-primary">
                        {stat.value}
                      </span>
                      <span className="mt-1 text-[11px] font-medium text-slate-500">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <Reveal
            animation="zoom-in"
            delay={180}
            className="relative mx-auto w-full max-w-[340px] md:max-w-[360px] lg:max-w-[400px]"
          >
            {/* Gradient offset backdrop */}
            <div className="absolute -bottom-3.5 -right-3.5 h-full w-full rounded-2xl bg-gradient-to-br from-blue/75 via-secondary/65 to-violet-300/80" />

            {/* Subtle top-left corner frame */}
            <div className="absolute -left-3 -top-3 h-20 w-20 rounded-tl-2xl border-l-2 border-t-2 border-blue/40" />

            {/* Portrait Card */}
            <div className="relative z-10 overflow-hidden rounded-2xl border border-white/90 bg-white shadow-[0_24px_60px_-20px_rgba(102,75,175,0.22)]">
              <Image
                src="https://res.cloudinary.com/dh0ado2ir/image/upload/e_fill_light:35/e_brightness:8/e_vibrance:10/v1683005288/her_o2_msb5gs.jpg"
                alt="Kajal Rekha - Full-Stack Developer"
                width={600}
                height={800}
                priority
                sizes="(max-width: 768px) 90vw, 400px"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />

              {/* Floating Location & Role Pill */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/60 bg-white/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-primary">
                    Kajal Rekha
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                    <MapPin size={11} className="shrink-0 text-blue" />
                    Chattogram, BD · Remote
                  </p>
                </div>

                <span className="shrink-0 rounded-lg bg-primary px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                  &lt;KR/&gt;
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Subtle Scroll Cue */}
        <div className="mt-10 hidden justify-center md:flex">
          <Link
            href="#projects"
            aria-label="Scroll to projects"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-xs font-medium text-slate-500 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/30 hover:text-blue"
          >
            Scroll to explore
            <ArrowDown size={13} className="animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
