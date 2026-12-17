'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  Phone,
  Trash2,
  User,
} from 'lucide-react';
import Container from '@/components/ui/Container';

const inputWrap =
  'flex items-center gap-3 rounded-xl border border-line bg-ivory px-4 py-3 text-forest transition-shadow focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/50';
const inputCls =
  'w-full bg-transparent text-sm sm:text-base text-forest placeholder:text-muted/65 focus:outline-none';
const labelCls =
  'mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-forest';

function normalizePhone(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export default function DeleteAccountSection() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    reason: '',
    confirmed: false,
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function updateField(key, value) {
    if (error) setError('');
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const fullName = form.fullName.trim();
    const email = form.email.trim();
    const phone = normalizePhone(form.phone);

    if (!fullName) {
      return setError('Please enter your full name.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setError('Please enter a valid account email address.');
    }
    if (!/^\d{10}$/.test(phone)) {
      return setError('Please enter a valid 10-digit phone number.');
    }
    if (!form.confirmed) {
      return setError('Please confirm that you understand this action is permanent and irreversible.');
    }

    // TODO: Connect account deletion API endpoint here when ready.
    setError('');
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Top Dark Header Banner (matches Angel Partner theme) */}
      <section className="bg-forest pb-12 pt-28 text-white md:pb-14 md:pt-36">
        <Container>
          <span className="inline-flex items-center rounded-full border border-gold/30 bg-forest-light px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            Account Control
          </span>
          <h1 className="mt-4 text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
            Delete Account
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Request permanent deletion of your Angel Partner account and all associated data.
          </p>
        </Container>
      </section>

      {/* Main Centered Form Card */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-5xl rounded-3xl border border-line bg-white p-6 shadow-card sm:p-10 md:p-12 lg:px-14">
            {submitted ? (
              <div role="status" className="py-6 text-center">
                <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-forest text-gold shadow-card">
                  <CheckCircle2 size={32} />
                </span>
                <h2 className="text-2xl font-medium text-forest sm:text-3xl">
                  Deletion Request Received
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                  Thank you, <span className="font-medium text-forest">{form.fullName.trim()}</span>. Your request to permanently delete your Angel Partner account has been recorded for review. Our support team will verify your details and follow up via your registered email or mobile number.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-forest px-7 text-sm font-medium text-white transition-colors hover:bg-forest-light"
                  >
                    Back to Home
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        reason: '',
                        confirmed: false,
                      });
                      setSubmitted(false);
                    }}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-line bg-ivory px-7 text-sm font-medium text-forest transition-colors hover:border-gold"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-gold-dark">
                    <Trash2 size={20} />
                  </span>
                  <h2 className="text-2xl font-medium text-forest sm:text-[26px]">
                    Delete Your Account
                  </h2>
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    Request permanent deletion of your Angel Partner account and all associated data
                  </p>
                </div>

                {/* Important Warning Box */}
                <div className="mt-6 rounded-2xl border border-gold/50 bg-ivory p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                    <AlertTriangle size={18} className="shrink-0 text-gold-dark" />
                    <span>Important Warning</span>
                  </div>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-6 text-xs leading-relaxed text-muted sm:text-[13px]">
                    <li>This action cannot be undone</li>
                    <li>All your partner profile details, customer references, and referral history will be permanently deleted</li>
                    <li>Any unused site visit points and unapproved referral bonus records will be forfeited</li>
                    <li>You will lose access to the Angel Partner app and all partner services</li>
                  </ul>
                </div>

                {/* Account Deletion Form */}
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="delete-full-name" className={labelCls}>
                      Full Name <span className="text-gold-dark">*</span>
                    </label>
                    <div className={inputWrap}>
                      <User size={18} className="shrink-0 text-muted/70" />
                      <input
                        id="delete-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Enter your full name"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="delete-email" className={labelCls}>
                      Account Email Address <span className="text-gold-dark">*</span>
                    </label>
                    <div className={inputWrap}>
                      <Mail size={18} className="shrink-0 text-muted/70" />
                      <input
                        id="delete-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="Enter the email associated with your account"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="delete-phone" className={labelCls}>
                      Phone Number <span className="text-gold-dark">*</span>
                    </label>
                    <div className={inputWrap}>
                      <Phone size={18} className="shrink-0 text-muted/70" />
                      <input
                        id="delete-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="Enter your phone number"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="delete-reason" className={labelCls}>
                      Reason for Account Deletion (Optional)
                    </label>
                    <textarea
                      id="delete-reason"
                      name="reason"
                      rows={4}
                      value={form.reason}
                      onChange={(e) => updateField('reason', e.target.value)}
                      placeholder="Help us improve by telling us why you're leaving (optional)"
                      className="w-full rounded-xl border border-line bg-ivory px-4 py-3 text-sm sm:text-base text-forest placeholder:text-muted/65 transition-shadow focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-ivory/70 p-4 text-xs leading-relaxed text-muted transition-colors hover:border-gold/60 sm:text-[13px]">
                    <input
                      type="checkbox"
                      checked={form.confirmed}
                      onChange={(e) => updateField('confirmed', e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-forest focus:ring-gold"
                    />
                    <span>
                      I understand that this action is permanent and irreversible. I confirm that I want to delete my Angel Partner account and all associated data. This includes all partner profile details, customer references, points history, and referral bonus records.
                    </span>
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid gap-3 pt-1 sm:grid-cols-2">
                    <Link
                      href="/"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-line bg-white px-5 text-sm font-medium text-forest transition-colors hover:border-gold hover:bg-ivory"
                    >
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      disabled={!form.confirmed}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-medium text-white transition-colors hover:bg-forest-light disabled:cursor-not-allowed disabled:bg-forest/40"
                    >
                      <Trash2 size={16} />
                      Delete My Account
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
