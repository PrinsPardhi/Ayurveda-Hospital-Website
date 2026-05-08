import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles, Droplets, Wind, Activity, Shield, Crown, Leaf, Zap, Clock, ArrowRight,
} from "lucide-react";
import { TREATMENTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Ayurvedic Treatments | Dhanvantari Hospital Mumbai",
  description:
    "Explore 80+ authentic Ayurvedic treatments including Panchakarma, Shirodhara, Abhyanga, Pizhichil & more. Administered by expert physicians using classical protocols.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Sparkles, Droplets, Wind, Activity, Shield, Crown, Leaf, Zap,
};

export default function TreatmentsPage() {
  return (
    <div className="min-h-screen bg-[#F8F4ED]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1a2e1a] to-[#4A7043] pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="section-label text-[#C17A3F] mb-3 block">Classical Therapies</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4">
            Our <em className="italic text-[#a8e6a0]">Treatments</em>
          </h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            Every treatment at Dhanvantari is rooted in the classical Ayurvedic texts —
            the Charaka Samhita and Ashtanga Hridayam — and administered by physicians with
            years of specialised training.
          </p>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TREATMENTS.map((treatment) => {
            const Icon = iconMap[treatment.icon] || Leaf;
            return (
              <div
                key={treatment.id}
                id={treatment.id}
                className="card-ayur p-7 group"
              >
                {treatment.tag && (
                  <span className="inline-block mb-3 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#C17A3F]/15 text-[#C17A3F]">
                    {treatment.tag}
                  </span>
                )}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${treatment.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: treatment.color }} />
                </div>
                <h2 className="font-serif text-xl font-semibold text-[#2C2C2C] mb-3">
                  {treatment.name}
                </h2>
                <p className="text-sm text-[#4a4a42] leading-relaxed mb-4">
                  {treatment.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-[#7a7a6e] mb-5">
                  <Clock className="w-3.5 h-3.5" />
                  Duration: {treatment.duration}
                </div>

                {/* Benefits list */}
                <ul className="space-y-1.5 mb-6">
                  {[
                    "Deep cellular detoxification",
                    "Balances Vata, Pitta & Kapha",
                    "Restores natural vitality",
                  ].map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs text-[#4a4a42]">
                      <div className="w-1 h-1 rounded-full bg-[#4A7043]" />
                      {b}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/appointment"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#4A7043] hover:gap-2.5 transition-all"
                >
                  Book This Treatment
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 p-10 rounded-3xl bg-gradient-to-r from-[#2d4a2a] to-[#4A7043] text-center">
          <h3 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-3">
            Not Sure Which Treatment Is Right for You?
          </h3>
          <p className="text-white/70 text-sm mb-6 max-w-lg mx-auto">
            Our physicians will assess your constitution, current health status, and goals
            to recommend the most beneficial combination of treatments.
          </p>
          <Link href="/appointment" className="btn-accent">
            Book Free Dosha Assessment
          </Link>
        </div>
      </section>
    </div>
  );
}
