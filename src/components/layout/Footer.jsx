import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import Container from '@/components/ui/Container';
import Logo from '@/components/ui/Logo';
import FloatingActionMenu from '@/components/ui/FloatingActionMenu';
import AppDownloadButtons from '@/components/ui/AppDownloadButtons';
import { navLinks, site } from '@/data/websiteData';

export default function Footer() {
  const { email, phone, address } = site.contact;
  return (
    <footer className="relative bg-forest-dark py-16 text-white/70">
      <Container className="grid gap-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm sm:col-span-2 md:col-span-1">
          <Logo variant="white" className="h-20 w-auto" />
          <p className="mt-5 leading-relaxed">Quality construction, modern architecture and comfortable living.</p>
          <AppDownloadButtons variant="footer" className="mt-6" />
        </div>
        <div>
          <p className="mb-4 font-medium text-white">Explore</p>
          <ul className="space-y-2.5 text-sm">
            {navLinks.filter((l) => l.id !== 'contact').map((l) => (
              <li key={l.id}>
                <Link href={`/#${l.id}`} className="transition-colors hover:text-gold">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 font-medium text-white">Legal</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/privacy-policy" className="transition-colors hover:text-gold">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="transition-colors hover:text-gold">Terms &amp; Conditions</Link></li>
            <li><Link href="/delete-account" className="transition-colors hover:text-gold">Delete Your Account</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 font-medium text-white">Get in touch</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/#contact" className="transition-colors hover:text-gold">Become a partner</Link></li>
            {email && <li className="flex items-center gap-2"><Mail size={16} />{email}</li>}
            {phone && <li className="flex items-center gap-2"><Phone size={16} />{phone}</li>}
            {address && <li className="flex items-center gap-2"><MapPin size={16} />{address}</li>}
          </ul>
        </div>
      </Container>
      <Container className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 pr-16 text-sm sm:flex-row sm:items-center sm:pr-20 xl:pr-10">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/privacy-policy" className="transition-colors hover:text-gold">Privacy Policy</Link>
          <Link href="/terms-and-conditions" className="transition-colors hover:text-gold">Terms &amp; Conditions</Link>
          <Link href="/delete-account" className="transition-colors hover:text-gold">Delete Your Account</Link>
          <a href="#top" className="transition-colors hover:text-gold">Back to top</a>
        </div>
      </Container>
      <FloatingActionMenu />
    </footer>
  );
}
