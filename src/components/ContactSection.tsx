"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE_METADATA } from "@/data/portfolio";
import { GitHubIcon } from "./GitHubIcon";
import { LinkedInIcon } from "./LinkedInIcon";
import { MagneticButton } from "./MagneticButton";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please include a message of at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    const clientErrors = validateClient();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data?.fieldErrors) {
          setErrors({
            name: data.fieldErrors.name?.[0],
            email: data.fieldErrors.email?.[0],
            message: data.fieldErrors.message?.[0],
          });
        }
        setServerError(
          data?.error ?? "Unable to submit your message right now. Please try again."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
    } catch {
      setServerError(
        `Network error while sending your message. You can also write directly to ${SITE_METADATA.email}.`
      );
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_METADATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section
      id="contact"
      data-section-id="contact"
      data-nav-target="contact"
      className="bg-[#141413] text-[#f5f3ee] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="border-b border-[#f5f3ee]/14 pb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9b9890]">
            07 — ENGINEERING ROLES &amp; COLLABORATION
          </span>
          <h2 className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,7.2vw,6.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
            LET&apos;S BUILD SOMETHING{" "}
            <span className="font-serif font-normal italic lowercase tracking-tight text-[#1f5eff]">
              resilient
            </span>
            .
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f5f3ee]/78 sm:text-xl">
            Open to software engineering internships, full-stack web roles, and backend/DevOps
            engineering opportunities.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Channels & Identity */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-6">
            <div className="space-y-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b9890]">
                  DIRECT ELECTRONIC MAIL
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${SITE_METADATA.email}`}
                    data-cursor="EMAIL"
                    className="group inline-flex items-center gap-3 font-display text-xl font-bold tracking-tight text-[#f5f3ee] transition-colors hover:text-[#1f5eff] sm:text-3xl break-all"
                  >
                    <Mail className="h-6 w-6 shrink-0 text-[#1f5eff]" />
                    <span>{SITE_METADATA.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f3ee]/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9b9890] transition-colors hover:border-[#1f5eff] hover:text-[#f5f3ee]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#1f5eff]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#f5f3ee]/12 pt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b9890]">
                  MOBILE
                </span>
                <div className="mt-2">
                  <a
                    href={SITE_METADATA.phoneHref}
                    data-cursor="CALL"
                    className="inline-flex items-center gap-3 font-display text-2xl font-bold tabular-nums tracking-tight text-[#f5f3ee] transition-colors hover:text-[#1f5eff] sm:text-3xl"
                  >
                    <Phone className="h-5 w-5 text-[#1f5eff]" />
                    <span>{SITE_METADATA.phone}</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-[#f5f3ee]/12 pt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b9890]">
                  GITHUB &amp; LINKEDIN
                </span>
                <div className="mt-3 flex flex-wrap gap-3">
                  <MagneticButton
                    href={SITE_METADATA.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    cursorLabel="GITHUB"
                    className="inline-flex items-center gap-3 rounded-full border border-[#f5f3ee]/22 bg-[#0e0e0d] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#f5f3ee] transition-colors hover:border-[#1f5eff] hover:bg-[#1f5eff]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton
                    href={SITE_METADATA.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    cursorLabel="LINKEDIN"
                    className="inline-flex items-center gap-3 rounded-full border border-[#f5f3ee]/22 bg-[#0e0e0d] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#f5f3ee] transition-colors hover:border-[#1f5eff] hover:bg-[#1f5eff]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f3ee]/12 pt-6 font-mono text-xs uppercase tracking-[0.16em] text-[#9b9890]">
              <span className="inline-flex items-center gap-2 text-[#f5f3ee]">
                <MapPin className="h-3.5 w-3.5 text-[#1f5eff]" />
                {SITE_METADATA.name} · {SITE_METADATA.location}
              </span>
              <span>B.TECH CSE · LPU</span>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="border border-[#f5f3ee]/14 bg-[#0e0e0d] p-7 sm:p-10 lg:col-span-6">
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[380px] flex-col justify-between py-4"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1f5eff] text-[#f5f3ee]">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-[#f5f3ee]">
                    MESSAGE RECEIVED.
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#f5f3ee]/78">
                    Thank you for reaching out. Your message has been recorded for Gagan. You can
                    also connect directly via{" "}
                    <a
                      href={`mailto:${SITE_METADATA.email}`}
                      className="text-[#1f5eff] underline underline-offset-4"
                    >
                      {SITE_METADATA.email}
                    </a>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 w-fit rounded-full border border-[#f5f3ee]/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#f5f3ee] transition-colors hover:border-[#1f5eff] hover:bg-[#1f5eff]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#9b9890]"
                  >
                    01 · YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className="mt-2.5 w-full border-b border-[#f5f3ee]/20 bg-transparent py-3 text-base text-[#f5f3ee] placeholder:text-[#9b9890]/50 focus:border-[#1f5eff] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-2 font-mono text-xs text-[#ff6b6b]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#9b9890]"
                  >
                    02 · EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="mt-2.5 w-full border-b border-[#f5f3ee]/20 bg-transparent py-3 text-base text-[#f5f3ee] placeholder:text-[#9b9890]/50 focus:border-[#1f5eff] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-2 font-mono text-xs text-[#ff6b6b]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#9b9890]"
                  >
                    03 · MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share a software engineering opportunity, project idea, or interview invite..."
                    className="mt-2.5 w-full resize-y border-b border-[#f5f3ee]/20 bg-transparent py-3 text-base text-[#f5f3ee] placeholder:text-[#9b9890]/50 focus:border-[#1f5eff] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-2 font-mono text-xs text-[#ff6b6b]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === "error" && serverError && (
                  <div
                    role="alert"
                    className="border border-[#ff6b6b]/40 bg-[#ff6b6b]/10 px-4 py-3 font-mono text-xs text-[#ffb3b3]"
                  >
                    {serverError}
                  </div>
                )}

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={status === "submitting"}
                    cursorLabel="SEND"
                    className="inline-flex items-center gap-3 rounded-full bg-[#f5f3ee] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors duration-300 hover:bg-[#1f5eff] hover:text-[#f5f3ee] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
