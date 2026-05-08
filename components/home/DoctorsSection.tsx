"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, GraduationCap, Award, CheckCircle2 } from "lucide-react";
import { DOCTORS } from "@/lib/constants";

const doc = DOCTORS[0];

export function DoctorsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-3">
            Lead Physician
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
            Meet Your Doctor
          </h2>
        </motion.div>

        {/* Featured doctor card */}
        <motion.div
          className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-[280px_1fr]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Photo */}
          <div className="relative h-72 md:h-auto bg-[#F8F4ED] overflow-hidden">
            <img
              src={doc.photo}
              alt={doc.name}
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                const el = e.currentTarget;
                el.style.display = "none";
                const parent = el.parentElement;
                if (parent) {
                  parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${doc.gradient} flex items-center justify-center"><span class="text-white font-bold text-6xl">${doc.initials}</span></div>`;
                }
              }}
            />
            {/* Green accent bar on right edge */}
            <div className="absolute top-0 right-0 w-1 h-full bg-[#4A7043]" />
          </div>

          {/* Details */}
          <div className="p-8 lg:p-10">
            {/* Name & title */}
            <div className="mb-5">
              <h3 className="font-serif text-2xl font-semibold text-[#1a1a1a]">{doc.name}</h3>
              <p className="text-[#4A7043] font-medium text-sm mt-1">{doc.designation}</p>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <span className="flex items-center gap-1.5 text-xs text-[#5a5a5a]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#4A7043]" />
                  {doc.qualification}
                </span>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span className="flex items-center gap-1.5 text-xs text-[#5a5a5a]">
                  <Award className="w-3.5 h-3.5 text-[#4A7043]" />
                  {doc.experience} clinical experience
                </span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-[#5a5a5a] text-sm leading-relaxed mb-6 border-l-2 border-[#4A7043]/20 pl-4">
              {doc.bio}
            </p>

            {/* Specializations */}
            <div className="mb-6">
              <p className="text-[11px] uppercase tracking-widest text-[#9a9a8e] font-semibold mb-3">
                Areas of Specialisation
              </p>
              <div className="flex flex-wrap gap-2">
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
            </div>

            {/* CTA */}
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#4A7043] text-white text-sm font-semibold hover:bg-[#3a5835] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Book a Consultation
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
