import type { Metadata } from "next";
import Link from "next/link";
import {
  Stethoscope, Heart, FlaskConical, Sun, Utensils, Microscope,
} from "lucide-react";
import { FACILITIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Facilities | Dhanvantari Ayurvedic Hospital Mumbai",
  description:
    "Purpose-built Ayurvedic clinic in Mumbai. Private consultation rooms, Panchakarma therapy rooms, classical pharmacy & more.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Stethoscope, Heart, FlaskConical, Sun, Utensils, Microscope,
};

const highlights = [
  { value: "3,000", label: "sq ft Clinic" },
  { value: "4", label: "Consultation Rooms" },
  { value: "3", label: "Therapy Rooms" },
  { value: "80+", label: "Herbal Formulations" },
];

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-[#F8F4ED]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1a2e1a] to-[#2d4a2a] pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="section-label text-[#C17A3F] mb-3 block">World-Class Infrastructure</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4">
            Our <em className="italic text-[#a8e6a0]">Healing Campus</em>
          </h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            A 50,000 sq ft sanctuary designed according to Vastu Shastra principles,
            where every space is crafted to calm the senses and support deep healing.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-[#4A7043] py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h) => (
            <div key={h.label} className="text-center">
              <div className="font-serif text-3xl font-bold text-white">{h.value}</div>
              <div className="text-white/70 text-xs mt-1 uppercase tracking-wide">{h.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FACILITIES.map((facility, i) => {
            const Icon = iconMap[facility.icon] || Heart;
            return (
              <div key={facility.id} className={`card-ayur p-8 ${i === 0 ? "md:col-span-2" : ""}`}>
                <div className="flex gap-5 flex-col sm:flex-row">
                  <div className="w-14 h-14 rounded-2xl bg-[#4A7043]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-[#4A7043]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-[#2C2C2C] mb-2">
                      {facility.name}
                    </h2>
                    <p className="text-[#4a4a42] text-sm leading-relaxed">{facility.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link href="/appointment" className="btn-primary">
            Book a Facility Tour
          </Link>
        </div>
      </section>
    </div>
  );
}
