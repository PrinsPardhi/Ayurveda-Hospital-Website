"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, Phone, Calendar } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: "appointment" | "contact";
}

export function SuccessModal({ isOpen, onClose, type = "appointment" }: SuccessModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            {/* Modal Card */}
            <motion.div
              className="relative bg-[#FAF6F0] rounded-3xl shadow-2xl max-w-md w-full p-8 text-center border border-[#E5D9C2]"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#E5D9C2] flex items-center justify-center hover:bg-[#D4C8B0] transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-[#2C2C2C]" />
              </button>

              {/* Success Icon */}
              <motion.div
                className="w-20 h-20 rounded-full bg-[#4A7043]/10 flex items-center justify-center mx-auto mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
              >
                <CheckCircle2 className="w-10 h-10 text-[#4A7043]" strokeWidth={1.5} />
              </motion.div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-semibold text-[#2C2C2C] mb-3">
                {type === "appointment" ? "Appointment Request Sent!" : "Message Received!"}
              </h3>

              {/* Message */}
              <p className="text-[#4a4a42] text-sm leading-relaxed mb-6">
                {type === "appointment"
                  ? "Thank you for choosing Dhanvantari Ayurvedic Hospital. Our team will contact you within 2 hours to confirm your appointment."
                  : "Thank you for reaching out. Our team will respond to your message within 24 hours."}
              </p>

              {/* Divider */}
              <div className="h-px bg-[#E5D9C2] mb-6" />

              {/* Next Steps */}
              <div className="text-left space-y-3 mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C17A3F] mb-2">
                  What Happens Next
                </p>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#4A7043] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[#4a4a42]">
                    Our coordinator will call you at your provided number to confirm timing.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#4A7043] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[#4a4a42]">
                    Please arrive 15 minutes early for first-time consultations.
                  </p>
                </div>
              </div>

              {/* CTA */}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center text-sm"
              >
                Chat on WhatsApp for Quick Response
              </a>
              <button
                onClick={onClose}
                className="mt-3 w-full text-sm text-[#7a7a6e] hover:text-[#2C2C2C] transition-colors py-2"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
