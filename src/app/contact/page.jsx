import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactSection from '@/components/sections/ContactSection';

export const metadata = {
  title: 'Contact Us | Angel Partner',
  description: 'Get in touch with the Angel Partner team to join our real estate partner program.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-24">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
