import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsStrip from "@/components/StatsStrip";
import ProgramsSection from "@/components/ProgramsSection";
import TpaSection from "@/components/TpaSection";
import WhyUsSection from "@/components/WhyUsSection";
import ScheduleSection from "@/components/ScheduleSection";
import TestimonialSection from "@/components/TestimonialSection";
import RegistrationForm from "@/components/RegistrationForm";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsStrip />
        <ProgramsSection />
        <TpaSection />
        <WhyUsSection />
        <ScheduleSection />
        <TestimonialSection />
        <RegistrationForm />
        <LocationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
