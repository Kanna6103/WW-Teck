import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Preloader from '@/components/Preloader';

import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Services from '@/sections/Services';
import WhyChooseUs from '@/sections/WhyChooseUs';
import Portfolio from '@/sections/Portfolio';
// import Testimonials from '@/sections/Testimonials';
import ContactSection from '@/sections/ContactSection';

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <main className="relative min-h-screen bg-black dark:bg-black text-white selection:bg-[#90FF00] selection:text-black transition-colors duration-300">
        {/* FIXED REGULAR 6-SIDED HONEYCOMB BACKGROUND LAYER */}
        <div className="fixed inset-0 z-0 pointer-events-none bg-hexagon-grid opacity-90">
          {/* Subtle Soft Vignette Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.8)_100%)] light-vignette" />
        </div>

        {/* SCROLLING CONTENT SECTIONS */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <Portfolio />
          <About />
          <Services />
          <WhyChooseUs />
          {/* <Testimonials /> */}
          <ContactSection />
          <Footer />
        </div>
        <FloatingWhatsApp />
      </main>
    </SmoothScroll>
  );
}
