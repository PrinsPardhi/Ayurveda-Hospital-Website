"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Navigation, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function MapSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#4A7043] bg-[#4A7043]/10 rounded-full mb-3">
            Find Us
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
            Visit Our Hospital
          </h2>
          <p className="text-[#5a5a5a] mt-2 text-base max-w-xl">
            Conveniently located in Bandra West, Mumbai — easily accessible by road and rail.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Real Google Maps iframe — 2/3 width */}
          <motion.div
            className="lg:col-span-2 rounded-2xl overflow-hidden border border-gray-200 shadow-sm"
            style={{ minHeight: 420 }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <iframe
              title="Dhanvantari Ayurvedic Hospital Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0554785247374!2d72.82662431490374!3d19.059636387089867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9c676018b43%3A0x75f29a4205098f99!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra%20400050!5e0!3m2!1sen!2sin!4v1715090000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 420, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Contact Info Panel — 1/3 width */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Address */}
            <div className="bg-[#F8F4ED] rounded-xl p-5 border border-[#E5D9C2]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#4A7043]/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-[#4A7043]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7a7a6e] uppercase tracking-wider mb-1">Address</p>
                  <p className="text-sm text-[#2C2C2C] leading-relaxed">{SITE_CONFIG.address}</p>
                  <a
                    href="https://maps.google.com/?q=Bandra+West+Mumbai+400050"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#4A7043] hover:underline"
                  >
                    <Navigation className="w-3 h-3" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#F8F4ED] rounded-xl p-5 border border-[#E5D9C2]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#C17A3F]/15 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-[#C17A3F]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7a7a6e] uppercase tracking-wider mb-1">Phone</p>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="text-sm font-semibold text-[#2C2C2C] hover:text-[#4A7043] block">
                    {SITE_CONFIG.phone} <span className="text-xs font-normal text-[#7a7a6e]">(OPD)</span>
                  </a>
                  <a href={`tel:${SITE_CONFIG.altPhone}`} className="text-sm text-[#4a4a42] hover:text-[#4A7043] block mt-0.5">
                    {SITE_CONFIG.altPhone} <span className="text-xs text-[#7a7a6e]">(Reception)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-[#F8F4ED] rounded-xl p-5 border border-[#E5D9C2]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#8C2F2F]/12 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#8C2F2F]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7a7a6e] uppercase tracking-wider mb-1">Email</p>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm text-[#2C2C2C] hover:text-[#4A7043] break-all">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#F8F4ED] rounded-xl p-5 border border-[#E5D9C2]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#6B8F6B]/15 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-[#6B8F6B]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7a7a6e] uppercase tracking-wider mb-1">OPD Hours</p>
                  <p className="text-sm text-[#2C2C2C]">{SITE_CONFIG.hours.weekdays}</p>
                  <p className="text-sm text-[#4a4a42]">{SITE_CONFIG.hours.sunday}</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-green-700 font-semibold">WhatsApp Open 24/7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#25d366] text-white font-semibold text-sm hover:bg-[#1ebe57] transition-colors shadow-md shadow-[#25d366]/25"
            >
              <MessageCircle className="w-4 h-4 fill-white stroke-white" />
              WhatsApp for Quick Booking
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
