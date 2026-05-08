import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Dhanvantari Ayurvedic Hospital Mumbai",
  description:
    "Reach out to Dhanvantari Ayurvedic Hospital. Call, email, or visit us in Bandra West, Mumbai. Open Mon–Sat 8AM–8PM.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8F4ED]">
      <section className="bg-gradient-to-br from-[#1a2e1a] to-[#2d4a2a] pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="section-label text-[#C17A3F] mb-3 block">Get In Touch</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4">
            We&apos;re Here to <em className="italic text-[#a8e6a0]">Help You</em>
          </h1>
          <p className="text-white/70 text-base max-w-lg mx-auto">
            Have a question about our treatments or need guidance on your health concerns?
            Reach out — our team is always happy to help.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {[
              {
                icon: MapPin,
                label: "Visit Us",
                content: SITE_CONFIG.address,
                color: "#4A7043",
              },
              {
                icon: Phone,
                label: "Call Us",
                content: `${SITE_CONFIG.phone}\n${SITE_CONFIG.altPhone}`,
                href: `tel:${SITE_CONFIG.phone}`,
                color: "#C17A3F",
              },
              {
                icon: Mail,
                label: "Email",
                content: SITE_CONFIG.email,
                href: `mailto:${SITE_CONFIG.email}`,
                color: "#8C2F2F",
              },
              {
                icon: Clock,
                label: "Hours",
                content: `${SITE_CONFIG.hours.weekdays}\n${SITE_CONFIG.hours.sunday}`,
                color: "#6B8F6B",
              },
            ].map(({ icon: Icon, label, content, href, color }) => (
              <div
                key={label}
                className="flex gap-4 p-5 rounded-2xl bg-white border border-[#E5D9C2]"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${color}15` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7a7a6e] uppercase tracking-wider mb-1">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="text-sm text-[#2C2C2C] hover:text-[#4A7043] whitespace-pre-line">
                      {content}
                    </a>
                  ) : (
                    <p className="text-sm text-[#2C2C2C] whitespace-pre-line leading-relaxed">{content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-[#E5D9C2] shadow-sm p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#2C2C2C] mb-2">
              Send Us a Message
            </h2>
            <p className="text-sm text-[#7a7a6e] mb-7">
              We typically respond within 24 hours. For urgent queries, please call directly.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
