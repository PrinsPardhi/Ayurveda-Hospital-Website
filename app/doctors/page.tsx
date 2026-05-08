import type { Metadata } from "next";
import Link from "next/link";
import { Star, Award, Calendar, GraduationCap, CheckCircle2, Phone } from "lucide-react";
import { DOCTORS, SITE_CONFIG } from "@/lib/constants";
import { DoctorPhoto } from "@/components/shared/DoctorPhoto";

export const metadata: Metadata = {
  title: "Our Doctor | Dhanvantari Ayurvedic Hospital Mumbai",
  description:
    "Meet Dr. Rajesh Sharma — founder and chief Ayurvedic physician at Dhanvantari Hospital. 30+ years of classical Ayurvedic practice in Mumbai.",
};

const doc = DOCTORS[0];

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Page header */}
      <section className="bg-[#0d1f0d] pt-32 pb-14 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#a8e6a0] text-xs font-semibold uppercase tracking-widest mb-3">
            Lead Physician
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold leading-tight">
            Meet Your Doctor
          </h1>
          <p className="text-white/50 text-sm mt-3">
            Founder &amp; Chief Ayurvedic Physician · Est. 1999
          </p>
        </div>
      </section>

      {/* Doctor profile */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr]">

            {/* Photo */}
            <div className="relative bg-[#F8F4ED] overflow-hidden" style={{ minHeight: 360 }}>
              <DoctorPhoto
                src={doc.photo}
                alt={doc.name}
                initials={doc.initials}
                gradient={doc.gradient}
              />
              <div className="absolute top-0 right-0 w-1 h-full bg-[#4A7043]" />
            </div>

            {/* Details */}
            <div className="p-8 lg:p-10">

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C17A3F] text-[#C17A3F]" />
                ))}
                <span className="text-xs text-[#7a7a6e] ml-2 self-center">5.0 · 120+ reviews</span>
              </div>

              {/* Name & title */}
              <h2 className="font-serif text-2xl font-semibold text-[#1a1a1a]">{doc.name}</h2>
              <p className="text-[#4A7043] font-medium text-sm mt-1">{doc.designation}</p>

              {/* Credentials row */}
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="flex items-center gap-1.5 text-xs text-[#5a5a5a]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#4A7043]" />
                  {doc.qualification}
                </span>
                <span className="w-px h-4 bg-gray-200 self-center" />
                <span className="flex items-center gap-1.5 text-xs text-[#5a5a5a]">
                  <Award className="w-3.5 h-3.5 text-[#4A7043]" />
                  {doc.experience} experience
                </span>
              </div>

              {/* Bio */}
              <p className="text-[#5a5a5a] text-sm leading-relaxed mt-6 mb-6 border-l-2 border-[#4A7043]/20 pl-4">
                {doc.bio}
              </p>

              {/* Specializations */}
              <p className="text-[11px] uppercase tracking-widest text-[#9a9a8e] font-semibold mb-3">
                Areas of Specialisation
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {doc.specializations.map((s) => (
                  <span
                    key={s}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F4ED] border border-[#E5D9C2] text-[#4a4a42] text-xs font-medium"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#4A7043]" />
                    {s}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#4A7043] text-white text-sm font-semibold hover:bg-[#3a5835] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Book a Consultation
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#4A7043] text-[#4A7043] text-sm font-semibold hover:bg-[#4A7043]/5 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call OPD
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Consultation info strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "OPD Hours", value: SITE_CONFIG.hours.weekdays },
            { label: "Sunday OPD", value: SITE_CONFIG.hours.sunday },
            { label: "Emergency", value: SITE_CONFIG.hours.emergency },
          ].map((item) => (
            <div key={item.label} className="bg-[#F8F4ED] rounded-xl p-5 border border-[#E5D9C2]">
              <p className="text-[11px] uppercase tracking-widest text-[#9a9a8e] font-semibold mb-1">
                {item.label}
              </p>
              <p className="text-sm font-medium text-[#2C2C2C]">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
