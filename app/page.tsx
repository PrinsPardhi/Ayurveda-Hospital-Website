import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyAyurvedaSection } from "@/components/home/WhyAyurvedaSection";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { VideoSection } from "@/components/home/VideoSection";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { MapSection } from "@/components/home/MapSection";
import { GallerySection } from "@/components/home/GallerySection";
import { SuccessShortsSection } from "@/components/home/SuccessShortsSection";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Ayurvedic Hospital in Mumbai`,
  description:
    "Mumbai's premier Ayurvedic hospital. Panchakarma, Shirodhara, Abhyanga & classical Ayurvedic treatments. Experience holistic healing. Book your free consultation today.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyAyurvedaSection />

      {/* Mid-page Appointment Banner */}
      <section className="py-14 bg-[#FAF6F0]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="section-label mb-2">Ready to Begin?</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#2C2C2C] mb-4">
            Your First Step Towards{" "}
            <em className="italic text-[#4A7043]">Holistic Wellness</em>
          </h2>
          <p className="text-[#4a4a42] text-base max-w-xl mx-auto mb-7">
            Schedule your complimentary 30-minute consultation with one of our senior physicians
            and receive a personalised assessment of your health and constitution.
          </p>
          <Link href="/appointment" className="btn-accent text-base px-8 py-4">
            Book Your Free Consultation
          </Link>
        </div>
      </section>

      <DoctorsSection />
      <TestimonialsSection />
      <SuccessShortsSection />
      <VideoSection />
      <FacilitiesSection />
      <MapSection />
      <GallerySection />
    </>
  );
}
