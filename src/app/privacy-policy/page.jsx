import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LegalPageContent from '@/components/sections/LegalPageContent';
import { fetchStaticPage } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Privacy Policy | Angel Partner',
  description: 'Privacy Policy for the Angel Partner real estate partner program and website.',
};

export default async function PrivacyPolicyPage() {
  const pageData = await fetchStaticPage('privacy-policy');

  return (
    <>
      <Navbar />
      <main>
        <LegalPageContent
          eyebrow="Legal"
          fallbackTitle="Privacy Policy"
          fallbackHtml="<p>Our Privacy Policy could not be loaded right now. Please try again shortly.</p>"
          pageData={pageData}
          icon="privacy"
        />
      </main>
      <Footer />
    </>
  );
}
