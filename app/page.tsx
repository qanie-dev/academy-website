import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import StatsSection from "@/components/home/StatsSection";
import AboutSection from "@/components/home/AboutSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import TeachersSection from "@/components/home/TeachersSection";
import GallerySection from "@/components/home/GallerySection";
import RisingStars from "@/components/home/RisingStars";
import NewsEvents from "@/components/home/NewsEvents";

import ApplyNowSection from "@/components/home/ApplyNowSection";
import ContactCTA from "@/components/home/ContactCTA";
import Footer from "@/components/home/Footer";


export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />
      
      

      <StatsSection />

      <AboutSection />

      <ProgramsSection />

      <TeachersSection />

      <GallerySection />

      <RisingStars />

      <NewsEvents />

      

      <ApplyNowSection />

      <ContactCTA />

      <Footer />

    </main>
  );
}