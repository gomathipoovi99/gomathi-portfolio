import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PageNavigation } from '../components/PageNavigation';
import {
  PROFILE,
  type NavItem,
  type PageId,
} from '../data/portfolioData';

interface ContactPageProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

export function ContactPage({
  prevPage,
  nextPage,
  onNavigate,
}: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setFormNotice('Please enter your name and message before sending.');
      return;
    }

    const emailSubject = encodeURIComponent(
      trimmedSubject || `Portfolio Inquiry from ${trimmedName}`
    );
    const emailBody = encodeURIComponent(
      `Hello ${PROFILE.name},\n\n${trimmedMessage}\n\nBest regards,\n${trimmedName}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${emailSubject}&body=${emailBody}`;
    setFormNotice('Opening your email application with your message prepared.');
  };

  return (
    <section className="animate-page-enter mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Page Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
          Direct Communication
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Contact
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Reach out directly by phone or email for academic collaborations, internships, or entry-level opportunities.
        </p>
      </div>

      {/* Contact Cards + Direct Email Composer */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Cards */}
        <div className="space-y-5 lg:col-span-5">
          {/* Phone Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 backdrop-blur-md transition-all duration-150 hover:border-cyan-500/45 dark:border-cyan-500/20 dark:bg-[#0D1729]/85 dark:hover:border-cyan-400/45">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Phone Number
                </p>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="font-mono text-lg font-semibold text-slate-900 tabular-nums transition-colors hover:text-cyan-700 dark:text-white dark:hover:text-cyan-300"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:from-cyan-500 hover:to-blue-500 whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#131F33] dark:text-slate-200 dark:hover:border-cyan-400/45 dark:hover:text-cyan-300"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Number</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Email Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 backdrop-blur-md transition-all duration-150 hover:border-cyan-500/45 dark:border-cyan-500/20 dark:bg-[#0D1729]/85 dark:hover:border-cyan-400/45">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Email Address
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="block truncate text-base font-semibold text-slate-900 transition-colors hover:text-cyan-700 sm:text-lg dark:text-white dark:hover:text-cyan-300"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:from-cyan-500 hover:to-blue-500 whitespace-nowrap shrink-0"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#131F33] dark:text-slate-200 dark:hover:border-cyan-400/45 dark:hover:text-cyan-300"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Compose Email Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-md sm:p-8 dark:border-cyan-500/20 dark:bg-[#0D1729]/85"
          >
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Send a Direct Message
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Compose your message below to open an email addressed directly to {PROFILE.email}.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-[#08101E] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Opportunity or inquiry"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-[#08101E] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="mt-1.5 block w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-[#08101E] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                />
              </div>

              {formNotice && (
                <p
                  role="status"
                  className="text-xs font-medium text-cyan-700 dark:text-cyan-300"
                >
                  {formNotice}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-cyan-500 hover:to-blue-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <PageNavigation
        prevPage={prevPage}
        nextPage={nextPage}
        onNavigate={onNavigate}
      />
    </section>
  );
}
