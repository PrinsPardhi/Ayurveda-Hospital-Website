import type { Metadata } from "next";
import { Calendar, Phone, Clock, CheckCircle2 } from "lucide-react";
import { AppointmentForm } from "@/components/shared/AppointmentForm";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book Appointment | Dhanvantari Ayurvedic Hospital Mumbai",
  description:
    "Book a consultation with our expert Ayurvedic physicians. Free first-time consultation. Choose your treatment and preferred date.",
};

const perks = [
  "Free 30-minute initial consultation",
  "No referral required",
  "Confirmation within 2 hours",
  "Flexible scheduling, Mon–Sat",
];

export default function AppointmentPage() {
  return (
    <div className="min-h-screen bg-[#F8F4ED]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1a2e1a] to-[#2d4a2a] pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="section-label text-[#C17A3F] mb-3 block">Schedule a Visit</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4">
            Book Your <em className="italic text-[#a8e6a0]">Consultation</em>
          </h1>
          <p className="text-white/70 text-base max-w-lg mx-auto">
            Take the first step toward holistic healing. Our experts will design a personalised
            Ayurvedic care plan just for you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-[#E5D9C2] shadow-sm p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#2C2C2C] mb-2">
                Appointment Details
              </h2>
              <p className="text-sm text-[#7a7a6e] mb-7">
                Fill in the form below and we&apos;ll confirm your appointment within 2 hours.
              </p>
              <AppointmentForm />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Perks */}
            <div className="bg-white rounded-2xl border border-[#E5D9C2] p-6">
              <h3 className="font-serif font-semibold text-[#2C2C2C] text-lg mb-4">
                Why Book With Us
              </h3>
              <ul className="space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#4A7043] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[#4a4a42]">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="bg-[#4A7043] rounded-2xl p-6 text-white">
              <h3 className="font-serif font-semibold text-lg mb-4">Prefer to Call?</h3>
              <div className="space-y-3">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-3 text-white/90 hover:text-white"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm font-medium">{SITE_CONFIG.phone}</span>
                </a>
                <div className="flex items-start gap-3 text-white/70">
                  <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <p>{SITE_CONFIG.hours.weekdays}</p>
                    <p>{SITE_CONFIG.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What to expect */}
            <div className="bg-white rounded-2xl border border-[#E5D9C2] p-6">
              <h3 className="font-serif font-semibold text-[#2C2C2C] text-lg mb-4">
                What to Expect
              </h3>
              <ol className="space-y-4">
                {[
                  { step: "1", title: "Pulse Diagnosis", desc: "Our physician reads your Nadi (pulse) to assess your dosha balance." },
                  { step: "2", title: "Health Assessment", desc: "Comprehensive review of your health history, diet, and lifestyle." },
                  { step: "3", title: "Treatment Plan", desc: "A personalised Ayurvedic protocol designed specifically for you." },
                ].map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#4A7043]/15 text-[#4A7043] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {item.step}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#2C2C2C]">{item.title}</p>
                      <p className="text-xs text-[#7a7a6e] mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
