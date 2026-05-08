"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import {
  Sparkles, Droplets, Wind, Activity, Shield, Crown, Leaf, Zap, Clock, ArrowRight,
} from "lucide-react";
import { TREATMENTS } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Sparkles, Droplets, Wind, Activity, Shield, Crown, Leaf, Zap,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ServicesSection() {
  return (
    <section className="py-20 bg-[#F8F4ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-3">
              Classical Therapies
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
              Our Treatment Programmes
            </h2>
            <p className="text-[#5a5a5a] mt-2 text-sm max-w-lg">
              Every therapy follows authentic classical protocols from the Charaka Samhita,
              administered by BAMS-qualified specialists.
            </p>
          </div>
          <Link
            href="/treatments"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#4A7043] hover:text-[#3a5835] transition-colors whitespace-nowrap"
          >
            View all treatments
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {TREATMENTS.map((treatment) => {
            const Icon = iconMap[treatment.icon] || Leaf;
            return (
              <motion.div key={treatment.id} variants={cardVariants} transition={{ duration: 0.4 }}>
                <Link href={`/treatments#${treatment.id}`} className="block h-full group">
                  <div className="bg-white rounded-xl border border-gray-100 p-5 h-full flex flex-col shadow-sm hover:shadow-md hover:border-[#4A7043]/30 transition-all duration-300 hover:-translate-y-1">
                    {/* Tag */}
                    {treatment.tag && (
                      <span className="self-start mb-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C17A3F]/12 text-[#C17A3F]">
                        {treatment.tag}
                      </span>
                    )}

                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${treatment.color}18` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: treatment.color }} />
                    </div>

                    {/* Content */}
                    <h3 className="font-semibold text-[#1a1a1a] text-sm mb-2 font-sans">{treatment.name}</h3>
                    <p className="text-xs text-[#5a5a5a] leading-relaxed flex-1">{treatment.description}</p>

                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[10px] text-[#7a7a6e]">
                        <Clock className="w-3 h-3" />
                        {treatment.duration}
                      </span>
                      <span className="text-xs font-semibold text-[#4A7043] flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
                        Details <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
