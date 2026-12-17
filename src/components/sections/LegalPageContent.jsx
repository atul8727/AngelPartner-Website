import Link from 'next/link';
import { ArrowLeft, Calendar, ShieldCheck, FileText } from 'lucide-react';
import Container from '@/components/ui/Container';
import { formatLegalHtml } from '@/lib/formatLegalHtml';

function formatDate(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function LegalPageContent({
  eyebrow = 'Legal',
  fallbackTitle,
  fallbackHtml,
  pageData,
  icon = 'privacy',
}) {
  const title = pageData?.title || fallbackTitle;
  const formattedHtml = formatLegalHtml(pageData?.content || fallbackHtml);
  const updated = formatDate(pageData?.updated_at);
  const Icon = icon === 'terms' ? FileText : ShieldCheck;

  return (
    <div className="min-h-screen bg-ivory">
      <section className="bg-forest pb-14 pt-28 text-white md:pb-16 md:pt-36">
        <Container>
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-gold"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-10 bg-current" />
            {eyebrow}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/30 bg-forest-light text-gold">
              <Icon size={24} />
            </span>
            <h1 className="text-4xl font-light leading-tight md:text-5xl">{title}</h1>
          </div>
          {updated && (
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-white/70">
              <Calendar size={15} className="text-gold" />
              Last updated: {updated}
            </p>
          )}
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="w-full rounded-3xl border border-line bg-white p-6 shadow-card sm:p-10 md:p-12 lg:px-16 lg:py-14">
            <div
              className="legal-prose"
              dangerouslySetInnerHTML={{ __html: formattedHtml }}
            />
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/privacy-policy"
                  className={`font-medium transition-colors hover:text-gold-dark ${icon === 'privacy' ? 'text-gold-dark underline underline-offset-4' : 'text-forest'}`}
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-and-conditions"
                  className={`font-medium transition-colors hover:text-gold-dark ${icon === 'terms' ? 'text-gold-dark underline underline-offset-4' : 'text-forest'}`}
                >
                  Terms &amp; Conditions
                </Link>
              </div>
              <Link href="/#contact" className="font-medium text-forest transition-colors hover:text-gold-dark">
                Have questions? Contact us →
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
