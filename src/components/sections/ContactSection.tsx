"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/BrandIcons";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SocialLink } from "@/types/portfolio";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return <GithubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedinIcon className="h-4 w-4" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4" />;
    case "email":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setStatusMessage(`Email: ${siteConfig.email}`);
    }
  };

  const buildMailtoHref = () => {
    const cleanSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const bodyLines = [
      `Hi Arpan,`,
      "",
      message.trim(),
      "",
      `---`,
      `From: ${name.trim()} (${senderEmail.trim()})`,
    ].join("\n");

    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const validateFields = () => {
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateFields()) {
      return;
    }

    const mailtoHref = buildMailtoHref();
    window.location.href = mailtoHref;
    setStatusMessage(
      "Opening your email client with the drafted message. You can also copy the email address directly."
    );
  };

  const handleCopyDraft = async () => {
    if (!validateFields()) {
      return;
    }
    const draft = `To: ${siteConfig.email}\nSubject: ${
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    }\n\n${message.trim()}\n\nFrom: ${name.trim()} (${senderEmail.trim()})`;
    try {
      await navigator.clipboard.writeText(draft);
      setStatusMessage("Draft message copied to your clipboard.");
    } catch {
      setStatusMessage("Unable to access clipboard. Please use Open Email App.");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                eyebrow="Contact"
                titlePrefix="Let's Talk"
                titleAccent="About Projects"
                titleSuffix="& Ideas"
                description="Feel free to reach out for software or AI collaborations, project discussions, or internship opportunities."
                headingId="contact-heading"
              />

              <div className="mt-8 rounded-2xl border border-border bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Direct Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-base font-semibold text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent-strong"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-accent-border hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent-strong" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {siteConfig.socials
                  .filter((social) => social.id !== "email")
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[52px] items-center justify-between rounded-2xl border border-border bg-white px-4 py-3 text-sm transition-all hover:border-accent-border hover:bg-accent-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span className="inline-flex items-center gap-3 font-medium text-foreground">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-accent-strong">
                          <SocialIcon id={social.id} />
                        </span>
                        <span>
                          <span className="block font-semibold">
                            {social.label}
                          </span>
                          <span className="block text-xs text-muted">
                            {social.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Honest mailto composer */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-border bg-surface p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <h3 className="text-lg font-bold text-foreground">
                    Compose an Email
                  </h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-muted border border-border">
                    Opens your mail app · No backend storage
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-secondary"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-secondary"
                    >
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-secondary"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project collaboration, internship, or quick question"
                    className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-secondary"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what you'd like to discuss..."
                    className="mt-2 w-full resize-y rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                <div aria-live="polite" className="mt-4 min-h-[24px]">
                  {error ? (
                    <p className="text-sm font-medium text-red-600">{error}</p>
                  ) : statusMessage ? (
                    <p className="text-sm font-medium text-accent-strong">
                      {statusMessage}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email App</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Message</span>
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
