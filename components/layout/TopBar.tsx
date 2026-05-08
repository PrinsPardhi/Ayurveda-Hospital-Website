import Link from "next/link";
import { Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function TopBar() {
  return (
    <div className="bg-[#2d4a2a] text-white/80 text-xs hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-5">
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors font-medium"
          >
            <Phone className="w-3 h-3" />
            {SITE_CONFIG.phone} (OPD)
          </a>
          <span className="w-px h-3 bg-white/20" />
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3 h-3" />
            {SITE_CONFIG.email}
          </a>
          <span className="w-px h-3 bg-white/20" />
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-[#C17A3F]" />
            AYUSH Certified · ISO 9001:2015
          </span>
        </div>
        {/* Right */}
        <div className="flex items-center gap-1.5">
          <Clock className="w-3 h-3" />
          <span>{SITE_CONFIG.hours.weekdays} &nbsp;|&nbsp; {SITE_CONFIG.hours.sunday}</span>
          <span className="ml-3 px-2.5 py-0.5 rounded-sm bg-[#C17A3F]/30 text-[#e8a45f] font-semibold">
            24/7 WhatsApp
          </span>
        </div>
      </div>
    </div>
  );
}
