import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Heart, Leaf, Award } from "lucide-react";
import { STATS, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | Dhanvantari Ayurvedic Hospital Mumbai",
  description:
    "25+ years of authentic Ayurvedic healing in Mumbai. Learn about our philosophy, our team, our certifications, and our commitment to classical Ayurveda.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8F4ED]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0f1f0f] via-[#1a2e1a] to-[#2d4a2a] pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="section-label text-[#C17A3F] mb-3 block">Our Story</span>
            <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-5 leading-tight">
              25 Years of <em className="italic text-[#a8e6a0]">Ancient Healing</em>
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              Founded in 1999 by Dr. Rajesh Sharma, Dhanvantari Ayurvedic Hospital was born
              from a simple yet profound conviction: that the ancient science of Ayurveda holds
              the key to lasting health and vitality that modern medicine alone cannot provide.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#4A7043] py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-white/70 text-xs mt-1 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label mb-3 block">Our Mission</span>
            <h2 className="heading-lg text-[#2C2C2C] mb-5">
              Healing the <em className="italic text-[#4A7043]">Whole Person</em>
            </h2>
            <p className="text-[#4a4a42] leading-relaxed mb-5">
              Our mission is to make authentic Ayurvedic medicine accessible, effective, and
              scientifically credible. We treat the whole person — physical body, vital energy,
              mind, and consciousness — in alignment with the principles of classical Ayurveda.
            </p>
            <p className="text-[#4a4a42] leading-relaxed mb-6">
              We believe healing is not simply the absence of disease but the presence of
              vibrant health, clarity of mind, and harmony with one&apos;s own nature.
            </p>
            <ul className="space-y-3">
              {[
                "100% classical, authentic Ayurvedic protocols",
                "Organic, sustainably sourced herbal preparations",
                "Personalised treatments based on Prakriti assessment",
                "Integration of modern diagnostics where beneficial",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4A7043] mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-[#4a4a42]">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Heart, title: "Patient-First Care", desc: "Every decision we make centres on what is best for the patient's long-term wellness.", color: "#C17A3F" },
              { icon: Leaf, title: "Classical Authenticity", desc: "We follow the Charaka Samhita and Ashtanga Hridayam without compromise.", color: "#4A7043" },
              { icon: Award, title: "AYUSH Certified", desc: "Fully certified by the Ministry of AYUSH, Government of India.", color: "#8C2F2F" },
              { icon: CheckCircle2, title: "Evidence-Based", desc: "Our protocols are continuously reviewed against modern clinical research.", color: "#6B8F6B" },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card-ayur p-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${color}18` }}>
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <h3 className="font-semibold text-sm text-[#2C2C2C] mb-1">{title}</h3>
                <p className="text-xs text-[#4a4a42] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a2e1a] py-16 px-4 text-center">
        <h3 className="font-serif text-3xl text-white font-semibold mb-4">
          Experience the {SITE_CONFIG.shortName} Difference
        </h3>
        <p className="text-white/60 text-sm mb-7 max-w-lg mx-auto">
          Come for a consultation and discover what 25 years of dedicated Ayurvedic practice
          can do for your health and wellbeing.
        </p>
        <Link href="/appointment" className="btn-accent">
          Book Your Consultation
        </Link>
      </section>
    </div>
  );
}
