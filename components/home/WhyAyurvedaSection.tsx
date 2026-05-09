"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ChevronDown } from "lucide-react";
import { STATS, DOSHA_DATA } from "@/lib/constants";

const benefits = [
  "Treats root causes, not just symptoms",
  "Zero side effects from classical formulations",
  "Deeply personalised to your constitution",
  "Improves immunity, energy & longevity",
  "Addresses physical, mental & spiritual health",
  "Sustainable results with lifestyle guidance",
];

export function WhyAyurvedaSection() {
  const [activeDosha, setActiveDosha] = useState<string | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left col */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-4">
              Why Ayurveda
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a] mb-5 leading-snug">
              A Complete Science of Life,<br />
              <span className="text-[#4A7043]">Not Just a Treatment</span>
            </h2>
            <p className="text-[#5a5a5a] text-base leading-relaxed mb-6">
              Ayurveda, the 5,000-year-old science of life, is a complete philosophy of living
              in harmony with nature. Our physicians combine authentic classical knowledge with
              modern diagnostic precision.
            </p>

            <ul className="space-y-3 mb-8">
              {benefits.map((b, i) => (
                <motion.li
                  key={b}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#4A7043] mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-[#4a4a42]">{b}</span>
                </motion.li>
              ))}
            </ul>

            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A7043] hover:text-[#3a5835]">
              Learn Our Clinical Approach <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="bg-[#F8F4ED] rounded-xl p-4 border border-[#E5D9C2]"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="font-serif text-2xl font-bold text-[#4A7043]">{s.value}</div>
                  <div className="text-xs text-[#7a7a6e] mt-0.5">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right col: Doshas */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="bg-[#F8F4ED] rounded-2xl border border-[#E5D9C2] p-6">
              <h3 className="font-semibold text-[#1a1a1a] mb-1">The Three Doshas</h3>
              <p className="text-xs text-[#7a7a6e] mb-5">
                Every person is born with a unique combination of Vata, Pitta, and Kapha.
                Understanding your <strong className="text-[#2C2C2C]">Prakriti</strong> is the
                foundation of all Ayurvedic treatment.
              </p>
              <div className="space-y-2">
                {DOSHA_DATA.map((d) => {
                  const isOpen = activeDosha === d.name;
                  return (
                    <motion.div
                      key={d.name}
                      className="rounded-xl border overflow-hidden cursor-pointer"
                      style={{ borderColor: `${d.color}25` }}
                      onClick={() => setActiveDosha(isOpen ? null : d.name)}
                      layout
                    >
                      <div
                        className="flex items-center justify-between p-3.5"
                        style={{ backgroundColor: `${d.color}10` }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{d.symbol}</span>
                          <div className="text-left">
                            <h4 className="font-bold text-sm" style={{ color: d.color }}>{d.name}</h4>
                            <p className="text-[10px] text-[#7a7a6e]">{d.element}</p>
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4 text-[#7a7a6e]" />
                        </motion.div>
                      </div>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-3.5 pb-3.5 pt-2 space-y-2 text-xs text-[#4a4a42] leading-relaxed border-t"
                              style={{ borderColor: `${d.color}15` }}
                            >
                              <div>
                                <span className="font-semibold text-[#2C2C2C]">Qualities: </span>
                                {d.qualities.join(", ")}
                              </div>
                              <div>
                                <span className="font-semibold text-[#2C2C2C]">Imbalance signs: </span>
                                {d.imbalance}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Free assessment CTA */}
            <div className="bg-[#4A7043] rounded-2xl p-6 text-white">
              <h3 className="font-semibold text-base mb-2">Free Dosha Assessment</h3>
              <p className="text-white/75 text-sm mb-4 leading-relaxed">
                Our physicians perform Nadi Pariksha (pulse diagnosis) to identify your
                exact body constitution and design your personalised treatment protocol.
              </p>
              <Link
                href="/appointment"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#4A7043] font-semibold text-sm hover:bg-[#f0f8f0] transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
                Book Free Assessment
              </Link>
            </div>

            {/* Certification box */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7a7a6e] mb-3">Certifications & Accreditations</p>
              <div className="flex flex-wrap gap-2">
                {["AYUSH Ministry Registered", "ISO 9001:2015", "GMP Certified Pharmacy", "NABH Standards"].map((c) => (
                  <span key={c} className="text-xs font-medium px-3 py-1.5 rounded-full border border-[#E5D9C2] text-[#4a4a42] bg-[#F8F4ED]">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
