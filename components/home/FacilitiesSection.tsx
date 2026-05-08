"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Stethoscope, Heart, FlaskConical, Sun, Utensils, Microscope, ArrowRight,
} from "lucide-react";
import { FACILITIES, STATS } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number; style?: React.CSSProperties }>> = {
  Stethoscope, Heart, FlaskConical, Sun, Utensils, Microscope,
};

export function FacilitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-3">
            Infrastructure
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
                World-Class Facilities
              </h2>
              <p className="text-[#5a5a5a] mt-2 text-sm max-w-lg">
                A purpose-built clinic designed on Vastu Shastra principles — every space
                created for healing and recovery.
              </p>
            </div>
            <Link
              href="/facilities"
              className="text-sm font-semibold text-[#4A7043] hover:text-[#3a5835] whitespace-nowrap"
            >
              Tour our campus →
            </Link>
          </div>
        </motion.div>

        {/* Campus stats strip */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 p-5 bg-[#F8F4ED] rounded-2xl border border-[#E5D9C2]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {[
            { value: "3,000 sq ft", label: "Healing Clinic" },
            { value: "4", label: "Consultation Rooms" },
            { value: "3", label: "Therapy Treatment Rooms" },
            { value: "80+", label: "Classical Formulations" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-serif font-bold text-xl text-[#4A7043]">{s.value}</div>
              <div className="text-xs text-[#7a7a6e] mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FACILITIES.map((f, i) => {
            const Icon = iconMap[f.icon] || Heart;
            return (
              <motion.div
                key={f.id}
                className="flex gap-4 p-5 rounded-xl bg-[#F8F4ED] border border-[#E5D9C2] hover:border-[#4A7043]/40 hover:bg-white hover:shadow-sm transition-all duration-300 group"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <div className="w-11 h-11 rounded-lg bg-[#4A7043]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4A7043] transition-colors">
                  <Icon className="w-5 h-5 text-[#4A7043] group-hover:text-white transition-colors" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1a1a1a] text-sm mb-1">{f.name}</h3>
                  <p className="text-xs text-[#5a5a5a] leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
