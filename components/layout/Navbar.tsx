"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf, Phone, Calendar } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setIsMobileOpen(false), [pathname]);

  const isTransparent = isHomePage && !isScrolled;

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 z-40 transition-all duration-300",
          isScrolled ? "top-0" : "top-0 md:top-9",
          isTransparent
            ? "bg-transparent"
            : "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300",
                  isTransparent ? "bg-white/20" : "bg-[#4A7043]"
                )}
              >
                <Leaf
                  className={cn(
                    "w-5 h-5 transition-colors duration-300",
                    isTransparent ? "text-white" : "text-white"
                  )}
                />
              </div>
              <div>
                <span
                  className={cn(
                    "font-serif font-semibold text-lg leading-tight block transition-colors duration-300",
                    isTransparent ? "text-white" : "text-[#2C2C2C]"
                  )}
                >
                  {SITE_CONFIG.shortName}
                </span>
                <span
                  className={cn(
                    "text-[10px] uppercase tracking-[0.15em] leading-tight block transition-colors duration-300",
                    isTransparent ? "text-white/70" : "text-[#6B8F6B]"
                  )}
                >
                  Ayurvedic Hospital
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "nav-link text-sm font-medium transition-colors duration-200",
                    isTransparent
                      ? "text-white/90 hover:text-white nav-link-light"
                      : "text-[#2C2C2C] hover:text-[#4A7043]",
                    pathname === link.href && !isTransparent && "text-[#4A7043]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className={cn(
                  "flex items-center gap-1.5 text-sm font-medium transition-colors",
                  isTransparent ? "text-white/80 hover:text-white" : "text-[#4A7043] hover:text-[#3a5835]"
                )}
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden xl:block">{SITE_CONFIG.phone}</span>
              </a>
              <Link
                href="/appointment"
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                  isTransparent
                    ? "bg-[#C17A3F] text-white hover:bg-[#a36534] shadow-lg shadow-black/20"
                    : "bg-[#4A7043] text-white hover:bg-[#3a5835] shadow-md shadow-[#4A7043]/20"
                )}
              >
                <Calendar className="w-3.5 h-3.5" />
                Book Now
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
              className={cn(
                "lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                isTransparent ? "text-white" : "text-[#2C2C2C] bg-[#E5D9C2]/50"
              )}
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-72 bg-[#FAF6F0] shadow-2xl flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-[#E5D9C2]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#4A7043] flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-serif font-semibold text-[#2C2C2C]">
                    {SITE_CONFIG.shortName}
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="w-8 h-8 rounded-lg bg-[#E5D9C2] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 overflow-y-auto p-5 space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all",
                        pathname === link.href
                          ? "bg-[#4A7043]/10 text-[#4A7043]"
                          : "text-[#2C2C2C] hover:bg-[#E5D9C2]/60"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Footer */}
              <div className="p-5 border-t border-[#E5D9C2] space-y-3">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-2 text-sm text-[#4A7043] font-medium"
                >
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phone}
                </a>
                <Link
                  href="/appointment"
                  className="btn-accent w-full justify-center text-sm py-3"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
