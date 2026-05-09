import Link from "next/link";
import { Leaf, Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { SITE_CONFIG, NAV_LINKS, TREATMENTS } from "@/lib/constants";
import { NewsletterForm } from "@/components/shared/NewsletterForm";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

export function Footer() {
  const treatmentLinks = TREATMENTS.slice(0, 5);

  return (
    <footer className="bg-[#1a2e1a] text-[#c8d8c4]">
      {/* Top CTA Banner */}
      <div className="bg-[#4A7043] px-4 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl text-white font-semibold">
              Begin Your Healing Journey Today
            </h3>
            <p className="text-white/75 text-sm mt-1">
              First consultation is complimentary. Speak to our experts now.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link href="/appointment" className="btn-accent whitespace-nowrap">
              Book Free Consultation
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="btn-outline whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              Call Us Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-full bg-[#4A7043] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-serif font-semibold text-white text-lg block leading-tight">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-[#6B8F6B] block">
                  Ayurvedic Hospital
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#a8bca4] mb-6">
              Restoring health through the timeless science of Ayurveda. We blend classical wisdom
              with modern care to treat the whole person — body, mind, and spirit.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { href: SITE_CONFIG.instagram, icon: InstagramIcon, label: "Instagram" },
                { href: SITE_CONFIG.facebook, icon: FacebookIcon, label: "Facebook" },
                { href: "https://www.youtube.com/@theyogainstitute", icon: YoutubeIcon, label: "YouTube" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-[#2a4a2a] flex items-center justify-center hover:bg-[#4A7043] transition-colors duration-200"
                >
                  <Icon className="w-4 h-4 text-[#c8d8c4]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-[#a8bca4] hover:text-[#C17A3F] transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Our Treatments
            </h4>
            <ul className="space-y-2.5">
              {treatmentLinks.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/treatments#${t.id}`}
                    className="flex items-center gap-2 text-sm text-[#a8bca4] hover:text-[#C17A3F] transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/treatments"
                  className="flex items-center gap-2 text-sm text-[#C17A3F] hover:text-[#e8a45f] transition-colors font-medium mt-1"
                >
                  View All Treatments →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C17A3F] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[#a8bca4] leading-relaxed">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C17A3F] flex-shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="text-sm text-[#a8bca4] hover:text-white transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C17A3F] flex-shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm text-[#a8bca4] hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C17A3F] mt-0.5 flex-shrink-0" />
                <div className="text-sm text-[#a8bca4] space-y-0.5">
                  <p>{SITE_CONFIG.hours.weekdays}</p>
                  <p>{SITE_CONFIG.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-[#2a4a2a]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-white font-semibold text-sm">
                Subscribe to Our Wellness Newsletter
              </h4>
              <p className="text-xs text-[#a8bca4] mt-1">
                Get Ayurvedic tips, seasonal recipes & exclusive offers.
              </p>
            </div>
            <NewsletterForm dark />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2a4a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B8F6B]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-[#a8bca4] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#a8bca4] transition-colors">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-[#a8bca4] transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
