import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LegalPageContent from '@/components/sections/LegalPageContent';
import { fetchStaticPage } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Terms and Conditions | Angel Partner',
  description: 'Terms and Conditions for the Angel Partner real estate partner program and website.',
};

export default async function TermsAndConditionsPage() {
  const pageData = await fetchStaticPage('terms-and-conditions');

  return (
    <>
      <Navbar />
      <main>
        <LegalPageContent
          eyebrow="Legal"
          fallbackTitle="Terms and Conditions"
          fallbackHtml="<p>Our Terms and Conditions could not be loaded right now. Please try again shortly.</p>"
          pageData={pageData}
          icon="terms"
        />
      </main>
      <Footer />
    </>
  );
}
