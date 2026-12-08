"use client";

import emailjs from "@emailjs/browser";
import { FormEvent, useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { Check, Clock, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import {
  BiLogoGithub,
  BiLogoLinkedin,
  BiLogoTwitter,
} from "react-icons/bi";
import { SiLeetcode } from "react-icons/si";
import Reveal from "./Reveal";

const CONTACT_EMAIL = "kajalrekha555@gmail.com";

const contactSocials = [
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

const Contact = () => {
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email. Please copy it manually.");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error(
        "The contact form is not configured yet. Please reach out via email directly.",
      );
      return;
    }

    setIsSending(true);

    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      form.reset();
      toast.success("Message sent successfully!");
    } catch (error) {
      console.error("EmailJS contact form submission failed:", error);
      if (
        typeof error === "object" &&
        error !== null &&
        "text" in error &&
        typeof error.text === "string"
      ) {
        const status =
          "status" in error && typeof error.status === "number"
            ? `${error.status}: `
            : "";
        toast.error(`EmailJS error ${status}${error.text}`);
      } else if (error instanceof Error) {
        toast.error(`Could not send your message: ${error.message}`);
      } else {
        toast.error("Could not send your message. Please try again.");
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="section-shell scroll-mt-20 bg-[#f8f9fc]">
      <Toaster position="top-right" />
      <div className="wrapper">
        {/* Section Header */}
        <Reveal animation="fade-up">
          <div className="mb-12 max-w-2xl">
            <p className="section-kicker">Get In Touch</p>

            <h2 className="section-title text-left">Let&apos;s Connect</h2>

            <p className="section-copy max-w-xl">
              Have a project idea, collaboration opportunity, or just want to
              say hello? Feel free to reach out.
            </p>
          </div>
        </Reveal>

        {/* Main Content */}
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Contact Form */}
          <Reveal animation="fade-right" delay={100}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(33,24,68,0.05)] sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-col gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-primary"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-primary outline-none transition placeholder:text-slate-400 focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-primary"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-primary outline-none transition placeholder:text-slate-400 focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-primary"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project, role, or opportunity..."
                    className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-primary outline-none transition placeholder:text-slate-400 focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/10"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSending ? "Sending..." : "Send Message"}
                    {!isSending && <Send size={16} />}
                  </button>

                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock size={13} className="text-blue" />
                    Usually replies within 24 hours
                  </p>
                </div>
              </form>
            </div>
          </Reveal>

          {/* Contact Information */}
          <div className="flex flex-col gap-5">
            {/* Intro Card */}
            <Reveal animation="fade-left" delay={120}>
              <div className="rounded-2xl border border-slate-200 bg-primary p-6 text-white sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                  Available for Opportunities
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  Let&apos;s build something great together.
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/70">
                  Interested in remote opportunities and building impactful web
                  applications.
                </p>

                <div className="mt-5 flex items-center gap-2.5 border-t border-white/10 pt-5">
                  {contactSocials.map(({ href, label, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Contact Details */}
            <div className="space-y-4">
              {/* Email */}
              <Reveal animation="fade-left" delay={200}>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/30 hover:shadow-sm">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group flex min-w-0 flex-1 items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue/10 text-blue">
                      <Mail size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="mt-1 truncate text-sm font-semibold text-primary transition-colors group-hover:text-blue">
                        {CONTACT_EMAIL}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue hover:bg-blue/5 hover:text-blue"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </Reveal>

              {/* WhatsApp */}
              <Reveal animation="fade-left" delay={280}>
                <a
                  href="https://wa.me/8801883556564"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/30 hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue/10 text-blue">
                    <Phone size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Phone / WhatsApp</p>

                    <p className="mt-1 text-sm font-semibold text-primary transition-colors group-hover:text-blue">
                      +880 1883556564
                    </p>
                  </div>
                </a>
              </Reveal>

              {/* Location */}
              <Reveal animation="fade-left" delay={360}>
                <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue/10 text-blue">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Location</p>

                    <p className="mt-1 text-sm font-semibold text-primary">
                      Chattogram, Bangladesh
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
