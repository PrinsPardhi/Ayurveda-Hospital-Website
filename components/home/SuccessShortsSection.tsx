"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ExternalLink } from "lucide-react";

interface Short {
  id: string;
  videoId: string;
  patient: string;
  condition: string;
  quote: string;
  location: string;
}

const SUCCESS_SHORTS: Short[] = [
  {
    id: "shorts-1",
    videoId: "w9OOUOE1yk8",
    patient: "Sudhir Kushwaha",
    condition: "Sarcoidosis Recovery",
    quote: "I was cured in about 3-4 months after years of steroids with no improvement.",
    location: "Planet Ayurveda",
  },
  {
    id: "shorts-2",
    videoId: "iMnDB9c9ggs",
    patient: "Anmol",
    condition: "Ulcerative Colitis",
    quote: "After 17 months of Ayurvedic treatment, I have relief from all symptoms completely.",
    location: "Mansa, Punjab",
  },
  {
    id: "shorts-3",
    videoId: "3e8sWE4YeqY",
    patient: "Liver Patient",
    condition: "Liver Cirrhosis",
    quote: "Everything is normal now. My liver cirrhosis is completely clear in just two months.",
    location: "Amethi, U.P.",
  },
  {
    id: "shorts-4",
    videoId: "qIck4YBUKy4",
    patient: "Anxiety Patient",
    condition: "Severe Anxiety & Palpitations",
    quote: "Started noticing significant improvement within just 4-5 days of Ayurvedic treatment.",
    location: "Lucknow",
  },
  {
    id: "shorts-5",
    videoId: "tYBkERGcWFY",
    patient: "Spinal Recovery Patient",
    condition: "Chronic Pain after Surgery",
    quote: "Ayurveda & physiotherapy gave me my life back after failed cervical spine surgery.",
    location: "India",
  },
];

export function SuccessShortsSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="py-20 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-3">
            Real Stories
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
            Patient <em className="italic text-[#4A7043]">Recovery</em> Stories
          </h2>
          <p className="text-[#5a5a5a] mt-2 text-sm max-w-xl mx-auto">
            Watch real patients share their healing journeys through Ayurveda — straight from their own words.
          </p>
        </motion.div>

        {/* Shorts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {SUCCESS_SHORTS.map((short, i) => (
            <motion.div
              key={short.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              onClick={() => setActiveVideo(short.videoId)}
            >
              <div className="relative rounded-2xl overflow-hidden bg-[#1a1a1a] aspect-[9/16] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Thumbnail */}
                <img
                  src={`https://img.youtube.com/vi/${short.videoId}/hqdefault.jpg`}
                  alt={short.condition}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=700&fit=crop&q=80";
                  }}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#4A7043] transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </motion.div>
                </div>

                {/* Bottom content */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white/50 text-[9px] uppercase tracking-wider font-semibold">
                    {short.condition}
                  </p>
                  <p className="text-white font-semibold text-xs mt-0.5 leading-tight line-clamp-2">
                    &ldquo;{short.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="w-5 h-5 rounded-full bg-[#4A7043] flex items-center justify-center text-[8px] text-white font-bold">
                      {short.patient.charAt(0)}
                    </div>
                    <span className="text-white/60 text-[9px] truncate">{short.patient}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="https://www.youtube.com/@planetayurvedatv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#4A7043] text-[#4A7043] font-semibold text-sm hover:bg-[#4A7043] hover:text-white transition-all duration-300"
          >
            <ExternalLink className="w-4 h-4" />
            Watch More on YouTube
          </a>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              className="relative w-full max-w-lg aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0&modestbranding=1`}
                title="Patient Success Story"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/70 flex items-center justify-center text-white hover:bg-black transition-colors"
                aria-label="Close video"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
