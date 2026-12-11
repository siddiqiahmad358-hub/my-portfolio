import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import { supabase } from '@/lib/supabase';
import SectionHeading from './SectionHeading';

type Status = { state: 'idle' | 'sending' | 'success' | 'error'; message?: string };

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const update = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ state: 'sending' });

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setStatus({
        state: 'error',
        message: 'Something went wrong sending your message. Please try again in a moment.',
      });
      return;
    }

    setForm(EMPTY);
    setStatus({
      state: 'success',
      message: "Your message has been sent. I'll get back to you soon!",
    });
  }

  return (
    <section id="contact" ref={ref} className="relative py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[140px]"
      />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          subtitle="Have a project in mind, a question, or just want to say hello? My inbox is always open."
        />

        <div className="mt-14 grid gap-10 md:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Contact details */}
          <div className="reveal space-y-5">
            <a
              href={`mailto:${profile.email}`}
              className="glass-card glass-card-hover flex items-center gap-4 p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600/50 to-accent-500/35 text-white">
                <Mail size={19} />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">Email</span>
                <span className="block text-sm text-slate-400">{profile.email}</span>
              </span>
            </a>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center gap-4 p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600/50 to-accent-500/35 text-white">
                <Github size={19} />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">GitHub</span>
                <span className="block text-sm text-slate-400">github.com/your-username</span>
              </span>
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center gap-4 p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600/50 to-accent-500/35 text-white">
                <Linkedin size={19} />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">LinkedIn</span>
                <span className="block text-sm text-slate-400">linkedin.com/in/your-username</span>
              </span>
            </a>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="reveal glass-card p-6 sm:p-8" noValidate={false}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={120}
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Your name"
                  className="field-input"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@example.com"
                  className="field-input"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                maxLength={200}
                value={form.subject}
                onChange={update('subject')}
                placeholder="What's this about?"
                className="field-input"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                maxLength={5000}
                rows={5}
                value={form.message}
                onChange={update('message')}
                placeholder="Tell me a little about your project or question..."
                className="field-input resize-y"
              />
            </div>

            <div aria-live="polite" className="mt-5 min-h-6">
              {status.state === 'success' && (
                <p className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                  <CheckCircle2 size={16} />
                  {status.message}
                </p>
              )}
              {status.state === 'error' && (
                <p className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  <AlertCircle size={16} />
                  {status.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="btn-primary mt-3 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status.state === 'sending' ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
