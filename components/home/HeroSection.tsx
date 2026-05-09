"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type Variants, type PanInfo } from "framer-motion";
import Link from "next/link";
import { Calendar, Phone, ChevronDown, Pause, Play } from "lucide-react";
import { STATS, SITE_CONFIG } from "@/lib/constants";

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&h=1100&fit=crop&q=85",
    alt: "Abhyanga oil massage therapy",
    tag: "Signature Therapy",
    title: "Abhyanga — Classical Oil Therapy",
    description:
      "Warm medicated oil massage per Ashtanga Hridayam protocol. Detoxifies tissues and restores doshic balance.",
    duration: "60–90 min",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&h=1100&fit=crop&q=85",
    alt: "Shirodhara warm oil stream therapy on forehead",
    tag: "Panchakarma Therapy",
    title: "Shirodhara — Oil Stream Therapy",
    description:
      "Continuous warm medicated oil poured on the forehead to calm the nervous system and induce deep mental relaxation.",
    duration: "45–60 min",
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&h=1100&fit=crop&q=85",
    alt: "Ayurvedic herbal medicines and preparations from organic sources",
    tag: "Herbal Pharmacy",
    title: "Ayurvedic Herbal Remedies",
    description:
      "Pure herbal formulations prepared from traditional recipes using organic turmeric, roots and medicinal spices.",
    duration: "100+ formulations",
  },
  {
    src: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=900&h=1100&fit=crop&q=85",
    alt: "Ayurvedic herbal massage treatment with oils and herbs",
    tag: "Therapeutic Massage",
    title: "Herbal Body Massage",
    description:
      "Traditional Ayurvedic massage using medicated herbal oils to relax muscles, improve circulation and eliminate toxins.",
    duration: "60–90 min",
  },
  {
    src: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=900&h=1100&fit=crop&q=85",
    alt: "Therapeutic Ayurvedic rejuvenation and meditation practice",
    tag: "Rejuvenation",
    title: "Panchakarma Body Therapy",
    description:
      "Classical Panchakarma purification treatments administered by experienced therapists in a serene healing environment.",
    duration: "7–21 days",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [paused, next]);

  const handleDragEnd = useCallback(
    (_: any, info: PanInfo) => {
      const threshold = 50;
      if (info.offset.x < -threshold) next();
      else if (info.offset.x > threshold) prev();
    },
    [next, prev]
  );

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative flex flex-col overflow-hidden bg-[#0d1f0d]" style={{ minHeight: "100dvh" }}>
      {/* Mobile: full-bleed background carousel with swipe */}
      <div className="absolute inset-0 lg:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover object-center"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1f0d]/80 via-[#0d1f0d]/60 to-[#0d1f0d]/90" />
        {/* Mobile swipe gesture area */}
        <div
          className="absolute inset-0 z-10"
          onTouchStart={(e) => {
            const touch = e.touches[0];
            (e.currentTarget as HTMLDivElement).dataset.touchStartX = String(touch.clientX);
          }}
          onTouchEnd={(e) => {
            const touch = e.changedTouches[0];
            const startX = Number((e.currentTarget as HTMLDivElement).dataset.touchStartX || 0);
            const diff = touch.clientX - startX;
            if (Math.abs(diff) > 50) {
              if (diff < 0) next();
              else prev();
            }
          }}
        />
      </div>

      {/* Mobile carousel controls (at top on mobile) */}
      <div className="absolute top-24 right-4 z-20 lg:hidden">
        <button
          onClick={() => setPaused((p) => !p)}
          className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        >
          {paused ? <Play className="w-3.5 h-3.5 text-white" /> : <Pause className="w-3.5 h-3.5 text-white" />}
        </button>
      </div>

      {/* Mobile dot indicators (at bottom of text area) */}
      <div className="absolute bottom-44 left-1/2 -translate-x-1/2 z-20 lg:hidden flex items-center gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 cursor-pointer ${
              i === current ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[55%_45%]">

        {/* LEFT: Hospital Identity & Content */}
        <div className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-14 xl:px-20 py-24 lg:py-20">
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
              offering Panchakarma, Shirodhara &amp; other classical therapies — each treatment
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

        {/* RIGHT: Photo Carousel (desktop only — mobile uses full-bleed background above) */}
        <div
          className="hidden lg:block relative lg:pt-20 overflow-hidden touch-pan-y"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Slide images with cross-fade + swipe */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={handleDragEnd}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover object-center pointer-events-none"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f0d]/55 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f0d]/50 via-transparent to-[#0d1f0d]/20" />

          {/* Slide counter + pause button */}
          <div className="absolute top-6 right-6 flex items-center gap-2 z-10">
            <button
              onClick={() => setPaused((p) => !p)}
              className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            >
              {paused ? (
                <Play className="w-3.5 h-3.5 text-white" />
              ) : (
                <Pause className="w-3.5 h-3.5 text-white" />
              )}
            </button>
          </div>

          {/* Dynamic floating card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="absolute bottom-8 left-6 right-8 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/15"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">
                {slide.tag}
              </p>
              <p className="text-white font-semibold text-sm">{slide.title}</p>
              <p className="text-white/50 text-xs mt-1 leading-relaxed">
                {slide.description}
              </p>
              <div className="flex items-center gap-5 mt-3 pt-3 border-t border-white/10">
                <div>
                  <p className="text-white font-semibold text-sm">{slide.duration}</p>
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
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="absolute bottom-48 left-6 flex items-center gap-2 z-10">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  i === current
                    ? "w-6 h-1.5 bg-white"
                    : "w-1.5 h-1.5 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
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
