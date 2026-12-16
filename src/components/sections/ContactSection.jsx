'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Mail, Phone, MapPin, Send, Check, X } from 'lucide-react';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import ImageReveal from '@/components/ui/ImageReveal';
import FadeIn from '@/components/ui/FadeIn';
import Button from '@/components/ui/Button';
import { contact as d, site } from '@/data/websiteData';

const field = 'w-full rounded-xl border border-line bg-ivory px-4 py-3 sm:py-3.5 text-base text-forest placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-gold';

// After a successful send: thank-you card stays this long, then the form comes back (empty, ready again).
const SUCCESS_MS = 4500;
// The small popup message at the top stays a little longer so it can be read after the form is back.
const TOAST_MS = 5000;

// Same-origin path. next.config.js forwards it to the backend (POST {API_BASE}/website-enquiries),
// so the browser never talks to another domain directly (no CORS problem).
const ENQUIRY_API = '/api/website-enquiries';

// "07393931450", "+91 73939 31450", "917393931450" -> "7393931450"
function normalizeMobile(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function statusMessage(status) {
  if (status === 404) return 'Enquiry service was not found. Please try again later.';
  if (status === 429) return 'Too many attempts. Please wait a moment and try again.';
  if (status >= 500) return 'Server problem. Please try again in a few minutes.';
  return 'Could not send your details. Please check them and try again.';
}

// Popup message (top of the screen). Rendered in <body> so no parent can clip or move it.
function SuccessToast({ onClose }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(r);
  }, []);
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-1/2 top-5 z-[100] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 transition-all duration-500 ease-out ${on ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'}`}
    >
      <div className="flex items-start gap-3 rounded-2xl border border-gold/40 bg-forest px-4 py-3.5 text-white shadow-lift">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-forest">
          <Check size={18} strokeWidth={3} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Sent successfully!</p>
          <p className="text-sm text-white/80">Our team will contact you soon.</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close message" className="text-white/60 transition-colors hover:text-white">
          <X size={18} />
        </button>
      </div>
    </div>,
    document.body
  );
}

// Thank-you card shown on top of the form (same size, so the page does not jump).
function ThankYou({ message, ms, onReset }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(r);
  }, []);
  return (
    <div role="status" className="absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-white px-6 text-center">
      <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/30" />
        <span className={`relative flex h-24 w-24 items-center justify-center rounded-full bg-forest text-gold shadow-lift transition-all duration-500 ease-out ${on ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
          <Check size={44} strokeWidth={2.5} />
        </span>
      </div>
      <h3 className={`text-3xl font-light text-forest transition-all delay-100 duration-500 sm:text-4xl ${on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
        Thank <span className="font-medium text-gold-dark">you!</span>
      </h3>
      <p className={`mt-3 max-w-xs text-base leading-relaxed text-muted transition-all delay-200 duration-500 ${on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
        {message}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 text-sm font-medium text-forest underline decoration-gold underline-offset-4 transition-colors hover:text-gold-dark"
      >
        Send another enquiry
      </button>
      {/* thin gold bar = time left before the form returns */}
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-forest/10">
        <div className="h-full bg-gold transition-[width] ease-linear" style={{ width: on ? '100%' : '0%', transitionDuration: `${ms}ms` }} />
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(0); // 0 = hidden, otherwise a time stamp of the last success
  const [error, setError] = useState('');
  const { email, phone, address } = site.contact;

  // Thank-you card -> back to the normal form after SUCCESS_MS.
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), SUCCESS_MS);
    return () => clearTimeout(t);
  }, [sent]);

  // Popup message hides itself after TOAST_MS.
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(0), TOAST_MS);
    return () => clearTimeout(t);
  }, [toast]);

  function clearError() {
    if (error) setError('');
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const mobile = normalizeMobile(fd.get('mobile'));
    const mail = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();

    if (!name) return setError('Please enter your full name.');
    if (!/^\d{10}$/.test(mobile)) return setError('Please enter a valid 10-digit mobile number.');
    if (mail && !isValidEmail(mail)) return setError('Please enter a valid email address.');

    // Body keys exactly as the API expects: full_name, mobile_number, email_address, message
    const payload = { full_name: name, mobile_number: mobile };
    if (mail) payload.email_address = mail;
    if (message) payload.message = message;

    setError('');
    setSending(true);
    try {
      const res = await fetch(ENQUIRY_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      // Read as text first: if the server ever returns an HTML page, we show a clean message
      // instead of "Unexpected token '<' ... is not valid JSON".
      const raw = await res.text();
      let json = null;
      try {
        json = raw ? JSON.parse(raw) : null;
      } catch {
        json = null;
      }

      if (res.ok && json?.success !== false) {
        form.reset(); // clear every field
        setSent(true);
        setToast(Date.now());
      } else {
        setError(json?.message || json?.error || statusMessage(res.status));
      }
    } catch {
      setError('Could not reach the server. Please check your internet connection and try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <Section id="contact" tone="dark">
      <div className="grid gap-10 sm:gap-16 lg:grid-cols-2">
        <div className="min-w-0">
          <SectionHeading eyebrow={d.eyebrow} title={d.title} text={d.text} onDark className="!mb-6 sm:!mb-8" />
          <ul className="mb-6 sm:mb-8 space-y-3 text-white/85">
            {email && <li className="flex items-center gap-3"><Mail size={20} className="text-gold" />{email}</li>}
            {phone && <li className="flex items-center gap-3"><Phone size={20} className="text-gold" />{phone}</li>}
            {address && <li className="flex items-center gap-3"><MapPin size={20} className="text-gold" />{address}</li>}
          </ul>
          <ImageReveal src={d.image.src} alt={d.image.alt} ratio="aspect-[16/10]" tone="gold" />
        </div>
        <FadeIn delay={150} className="min-w-0">
          <div className="relative rounded-3xl bg-white p-6 sm:p-8 md:p-10 text-forest shadow-lift">
            <form onSubmit={onSubmit} noValidate aria-hidden={sent} className={`grid gap-4 ${sent ? 'invisible' : ''}`}>
              <input className={field} name="name" required aria-label="Full name" placeholder="Full name" onChange={clearError} />
              <input className={field} name="mobile" type="tel" inputMode="tel" autoComplete="tel" required aria-label="Mobile number" placeholder="Mobile number" onChange={clearError} />
              <input className={field} name="email" type="email" aria-label="Email address" placeholder="Email address" onChange={clearError} />
              <textarea className={field} name="message" rows={4} aria-label="Message" placeholder="Tell us about your network" onChange={clearError} />
              {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                  {error}
                </p>
              )}
              <Button type="submit" variant="dark" className="w-fit disabled:cursor-not-allowed disabled:opacity-60" disabled={sending}>
                <Send size={18} />{sending ? 'Sending…' : 'Send my details'}
              </Button>
            </form>
            {sent && <ThankYou message={d.success} ms={SUCCESS_MS} onReset={() => setSent(false)} />}
          </div>
        </FadeIn>
      </div>
      {toast > 0 && <SuccessToast onClose={() => setToast(0)} />}
    </Section>
  );
}
