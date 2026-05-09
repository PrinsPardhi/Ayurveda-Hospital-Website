"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, X, CheckCircle2 } from "lucide-react";

const VIDEO_ID = "YwxabXeE-hY";
const THUMBNAIL = `https://img.youtube.com/vi/${VIDEO_ID}/hqdefault.jpg`;
const EMBED_URL = `https://www.youtube.com/embed/${VIDEO_ID}`;

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-4">
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a] leading-snug mb-5">
              Understanding Ayurveda &amp; How We Heal
            </h2>
            <p className="text-[#5a5a5a] text-base leading-relaxed mb-5">
              Ayurveda is not simply a system of medicine — it is a complete science of life
              rooted in 5,000 years of clinical wisdom. At Dhanvantari, every treatment plan
              begins with understanding <em className="not-italic font-semibold text-[#2C2C2C]">you</em> —
              your unique constitution, lifestyle, and imbalances.
            </p>
            <p className="text-[#5a5a5a] text-base leading-relaxed mb-7">
              Watch this short video to understand the Ayurvedic approach to healing and why
              it produces results that conventional medicine often cannot.
            </p>

            <ul className="space-y-3">
              {[
                "Nadi Pariksha (Pulse Diagnosis) for precise assessment",
                "Panchakarma: deep cellular detoxification",
                "Personalised herbal formulations",
                "Post-treatment diet & lifestyle guidance",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4A7043] mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-[#4a4a42]">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: YouTube Player */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/15 bg-black aspect-video">
              {!isPlaying ? (
                /* Thumbnail with YouTube play button */
                <div
                  className="relative w-full h-full cursor-pointer group"
                  onClick={() => setIsPlaying(true)}
                  role="button"
                  aria-label="Play video"
                >
                  <img
                    src={THUMBNAIL}
                    alt="Watch: Understanding Ayurveda"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&h=506&fit=crop&q=80";
                    }}
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* YouTube-style play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600 flex items-center justify-center shadow-2xl"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    >
                      <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white ml-1" />
                    </motion.div>
                  </div>

                  {/* Video info badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="bg-black/70 text-white text-xs px-2.5 py-1 rounded-md backdrop-blur-sm">
                      ▶ Ayurvedic Daily Routine — 6 min
                    </div>
                  </div>
                </div>
              ) : (
                /* Embedded YouTube player */
                <>
                  <iframe
                    src={`${EMBED_URL}?autoplay=1&rel=0&modestbranding=1`}
                    title="Understanding Ayurveda"
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/70 flex items-center justify-center text-white hover:bg-black transition-colors"
                    aria-label="Close video"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Video caption */}
            <p className="text-xs text-[#7a7a6e] mt-3 text-center">
              Learn how Ayurveda addresses the root cause of illness, not just symptoms.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
