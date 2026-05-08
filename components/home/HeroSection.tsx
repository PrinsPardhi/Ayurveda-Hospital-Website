"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { Calendar, Phone, ChevronDown } from "lucide-react";
import { STATS, SITE_CONFIG } from "@/lib/constants";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

export function HeroSection() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-[#0d1f0d]" style={{ minHeight: "100dvh" }}>
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[55%_45%]">

        {/* LEFT: Hospital Identity & Content */}
        <div className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-14 xl:px-20 py-28 lg:py-20">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#4A7043]/10 blur-[100px] pointer-events-none" />

          <motion.div className="relative z-10 max-w-xl" variants={stagger} initial="hidden" animate="show">

            {/* Institutional identity */}
            <motion.div variants={fadeUp} className="flex items-start gap-3 mb-7">
              <div className="w-0.5 h-10 bg-[#4A7043] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[#a8e6a0] text-xs font-semibold uppercase tracking-widest">
                  Est. 1999 · Bandra West, Mumbai
                </p>
                <p className="text-white/40 text-xs mt-1">
                  AYUSH Reg. AYU/MH/2345 &nbsp;·&nbsp; ISO 9001:2015 &nbsp;·&nbsp; NABH Standards
                </p>
              </div>
            </motion.div>

            {/* Hospital name */}
            <motion.h1
              variants={fadeUp}
              className="font-serif text-white leading-[1.1] mb-3"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", fontWeight: 700 }}
            >
              Dhanvantari Ayurvedic
              <br />
              <span className="text-[#a8e6a0]">Hospital &amp; Research Centre</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-white/40 text-xs font-medium tracking-widest uppercase mb-6">
              Classical Ayurvedic Medicine &amp; Panchakarma Care
            </motion.p>

            {/* Description */}
            <motion.p variants={fadeUp} className="text-white/65 text-base leading-relaxed mb-8">
              Led by <strong className="text-white/90 font-medium">Dr. Rajesh Sharma</strong> (BAMS, MD, Ph.D),
              offering Panchakarma, Shirodhara &amp; 20+ classical therapies — each treatment
              plan personalised through Nadi Pariksha diagnosis.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Link
                href="/appointment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C17A3F] text-white font-semibold text-sm hover:bg-[#a36534] transition-all shadow-lg shadow-[#C17A3F]/20 hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                Book OPD Appointment
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/8 border border-white/20 text-white font-semibold text-sm hover:bg-white/12 transition-all"
              >
                <Phone className="w-4 h-4" />
                Call OPD Helpline
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT: Ayurvedic Treatment Image */}
        <div className="hidden lg:block relative pt-20 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&h=1100&fit=crop&q=85"
            alt="Traditional Ayurvedic treatment at Dhanvantari Hospital"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f0d]/55 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f0d]/50 via-transparent to-[#0d1f0d]/20" />

          {/* Floating card */}
          <motion.div
            className="absolute bottom-8 left-6 right-8 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/15"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Signature Therapy</p>
            <p className="text-white font-semibold text-sm">Abhyanga — Classical Oil Therapy</p>
            <p className="text-white/50 text-xs mt-1 leading-relaxed">
              Warm medicated oil massage per Ashtanga Hridayam protocol. Detoxifies tissues &amp; restores doshic balance.
            </p>
            <div className="flex gap-5 mt-3 pt-3 border-t border-white/10">
              <div>
                <p className="text-white font-semibold text-sm">60–90 min</p>
                <p className="text-white/35 text-[10px]">Duration</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="text-white font-semibold text-sm">400+ patients</p>
                <p className="text-white/35 text-[10px]">Treated</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="text-white font-semibold text-sm">4.9 ★</p>
                <p className="text-white/35 text-[10px]">Rating</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <motion.div
        className="relative z-10 bg-[#4A7043] border-t border-[#3a5835]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 divide-x divide-white/20">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 + i * 0.08 }}
              >
                <div className="font-serif text-2xl lg:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-white/60 text-xs mt-0.5 uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-[72px] left-[27%] -translate-x-1/2 z-10 text-white/30 hidden lg:flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
