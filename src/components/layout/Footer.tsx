import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { BRAND } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand-primary-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-primary-dark font-bold text-xl">
                J
              </div>
              <span className="font-bold text-2xl tracking-tight">
                {BRAND.name}
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-sm">
              {BRAND.description}
            </p>
            <div className="flex items-center gap-4">
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={BRAND.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={BRAND.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/shop" className="text-gray-300 hover:text-white transition-colors">Shop Eyewear</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-white transition-colors">Eye Care Services</Link></li>
              <li><Link href="/book" className="text-gray-300 hover:text-white transition-colors">Book an Appointment</Link></li>
              <li><Link href="/doctors" className="text-gray-300 hover:text-white transition-colors">Our Doctors</Link></li>
              <li><Link href="/branches" className="text-gray-300 hover:text-white transition-colors">Find a Branch</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-6">Customer Service</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/faq" className="text-gray-300 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/shipping-returns" className="text-gray-300 hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/insurance" className="text-gray-300 hover:text-white transition-colors">Insurance</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6">Get in Touch</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                <span className="text-gray-300">HQ: Sarit Centre, 2nd Floor,<br />Westlands, Nairobi</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="text-gray-300 hover:text-white transition-colors">{BRAND.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-accent shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="text-gray-300 hover:text-white transition-colors">{BRAND.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
