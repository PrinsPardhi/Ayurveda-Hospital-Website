"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

function InstagramSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&h=700&fit=crop&q=80",
    alt: "Abhyanga oil massage therapy",
    label: "Abhyanga Therapy",
    span: "row-span-2",
  },
   {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&h=350&fit=crop&q=80",
    alt: "Shirodhara warm oil stream therapy",
    label: "Shirodhara Treatment",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=500&h=350&fit=crop&q=80",
    alt: "Herbal garden and Ayurvedic pharmacy",
    label: "Herbal Pharmacy",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&h=350&fit=crop&q=80",
    alt: "Herbal massage treatment oils",
    label: "Herbal Massage",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=500&h=350&fit=crop&q=80",
    alt: "Panchakarma therapeutic rejuvenation",
    label: "Panchakarma Therapy",
    span: "",
  },
];

export function GallerySection() {
  const [tappedIndex, setTappedIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#F8F4ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-3">
              Our Gallery
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
              Inside Dhanvantari
            </h2>
            <p className="text-[#5a5a5a] mt-2 text-sm">
              A glimpse into our healing spaces and authentic treatments.
            </p>
          </div>
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-[#4A7043] hover:text-[#3a5835] transition-colors whitespace-nowrap"
          >
            <InstagramSVG className="w-4 h-4" />
            Follow on Instagram
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {GALLERY.map((item, i) => {
            const isTapped = tappedIndex === i;
            return (
              <motion.div
                key={item.alt}
                className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                  i === 0 ? "row-span-2" : ""
                }`}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setTappedIndex(isTapped ? null : i)}
              >
                <div
                  className={`relative w-full ${
                    i === 0 ? "h-[350px] md:h-[464px]" : "h-[160px] md:h-[220px]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes={i === 0 ? "(max-width: 768px) 50vw, 33vw" : "(max-width: 768px) 50vw, 33vw"}
                    unoptimized
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-xs font-semibold">{item.label}</p>
                </div>

                {/* Instagram overlay — hover on desktop, tap on mobile */}
                <div
                  className={`absolute inset-0 transition-all duration-300 flex items-center justify-center ${
                    isTapped
                      ? "bg-[#4A7043]/40 lg:bg-[#4A7043]/0 lg:group-hover:bg-[#4A7043]/25"
                      : "bg-[#4A7043]/0 lg:group-hover:bg-[#4A7043]/25"
                  }`}
                >
                  <InstagramSVG
                    className={`w-7 h-7 text-white transition-opacity duration-300 ${
                      isTapped
                        ? "opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                        : "opacity-0 lg:group-hover:opacity-100"
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#4A7043] text-[#4A7043] font-semibold text-sm hover:bg-[#4A7043] hover:text-white transition-all duration-300"
          >
            <InstagramSVG className="w-4 h-4" />
            View More on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
