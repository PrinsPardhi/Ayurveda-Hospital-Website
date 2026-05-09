"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { Star, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export function TestimonialsSection() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);

  const maxIndex = TESTIMONIALS.length - 1;

  const handleDotClick = (i: number) => setMobileIndex(i);

  return (
    <section className="py-20 bg-[#F8F4ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-3">
            Patient Stories
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
                What Our Patients Say
              </h2>
              <p className="text-[#5a5a5a] mt-2 text-sm">
                Real outcomes from real patients — verified consultations only.
              </p>
            </div>
            {/* Aggregate rating */}
            <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm self-start md:self-auto">
              <div className="text-center">
                <div className="font-serif text-3xl font-bold text-[#1a1a1a]">4.9</div>
                <div className="flex gap-0.5 justify-center mt-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-[#C17A3F] text-[#C17A3F]" />)}
                </div>
              </div>
              <div className="h-10 w-px bg-gray-100" />
              <div className="text-center">
                <div className="font-bold text-[#1a1a1a] text-sm">120+</div>
                <div className="text-[10px] text-[#7a7a6e] mt-0.5">Verified reviews</div>
              </div>
              <div className="h-10 w-px bg-gray-100" />
              <div className="text-center">
                <div className="font-bold text-[#1a1a1a] text-sm">96%</div>
                <div className="text-[10px] text-[#7a7a6e] mt-0.5">Would recommend</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Desktop: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <TestimonialCard t={t} />
            </motion.div>
          ))}
        </div>

        {/* Mobile: swipeable carousel */}
        <div className="md:hidden">
          <div className="overflow-hidden" ref={carouselRef}>
            <motion.div
              className="flex"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              style={{ x: dragX }}
              onDragEnd={(_, info) => {
                const threshold = 60;
                if (info.offset.x < -threshold && mobileIndex < maxIndex) {
                  setMobileIndex((prev) => prev + 1);
                } else if (info.offset.x > threshold && mobileIndex > 0) {
                  setMobileIndex((prev) => prev - 1);
                }
              }}
              animate={{ x: `-${mobileIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="w-full flex-shrink-0 px-1">
                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mx-1">
                    <TestimonialCard t={t} />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots + prev/next */}
          <div className="flex items-center justify-center gap-2 mt-5">
            <button
              onClick={() => setMobileIndex(Math.max(0, mobileIndex - 1))}
              disabled={mobileIndex === 0}
              className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center disabled:opacity-30 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-[#4A7043]" />
            </button>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => handleDotClick(i)}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  i === mobileIndex ? "w-5 h-1.5 bg-[#4A7043]" : "w-1.5 h-1.5 bg-[#4A7043]/30"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
            <button
              onClick={() => setMobileIndex(Math.min(maxIndex, mobileIndex + 1))}
              disabled={mobileIndex === maxIndex}
              className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center disabled:opacity-30 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-3.5 h-3.5 text-[#4A7043]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: typeof TESTIMONIALS[number] }) {
  return (
    <>
      {/* Rating + verified */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-0.5">
          {[...Array(t.rating)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-[#C17A3F] text-[#C17A3F]" />
          ))}
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#4A7043] font-semibold">
          <BadgeCheck className="w-3.5 h-3.5" />
          Verified Patient
        </div>
      </div>

      {/* Treatment tag */}
      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#4A7043]/8 text-[#4A7043] mb-3">
        {t.treatment}
      </span>

      {/* Quote */}
      <blockquote className="text-sm text-[#4a4a42] leading-relaxed italic mb-5">
        &ldquo;{t.text}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4A7043] to-[#2d4a2a] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {t.initials}
        </div>
        <div>
          <p className="font-semibold text-[#1a1a1a] text-sm">{t.name}</p>
          <p className="text-[10px] text-[#7a7a6e]">{t.location}</p>
        </div>
      </div>
    </>
  );
}
