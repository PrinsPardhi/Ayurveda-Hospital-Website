"use client";

import { Phone, Calendar, MessageCircle } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] lg:hidden safe-area-bottom">
      <div className="flex items-stretch divide-x divide-gray-200">
        <a
          href={`tel:${SITE_CONFIG.phone}`}
          className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 text-[#4A7043] active:bg-[#4A7043]/5 transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span className="text-[10px] font-semibold">Call</span>
        </a>
        <Link
          href="/appointment"
          className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 bg-[#4A7043] text-white active:bg-[#3a5835] transition-colors"
        >
          <Calendar className="w-4 h-4" />
          <span className="text-[10px] font-semibold">Book Now</span>
        </Link>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 text-[#4A7043] active:bg-[#4A7043]/5 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] font-semibold">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
