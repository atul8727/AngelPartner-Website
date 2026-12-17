import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DeleteAccountSection from '@/components/sections/DeleteAccountSection';

export const metadata = {
  title: 'Delete Your Account | Angel Partner',
  description: 'Request permanent deletion of your Angel Partner account and all associated data.',
};

export default function DeleteAccountPage() {
  return (
    <>
      <Navbar />
      <main>
        <DeleteAccountSection />
      </main>
      <Footer />
    </>
  );
}
