import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import BenefitsSection from "./components/sections/BenefitsSection";
import ServicesSection from "./components/sections/ServicesSection";
// import TestimonialsSection from "./components/sections/TestimonialsSection";
import FaqSection from "./components/sections/FaqSection";
import LeadSection from "./components/sections/LeadSection";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <HeroSection />
        <BenefitsSection />
        <ServicesSection />
        {/* <TestimonialsSection /> */}
        <FaqSection />
        <LeadSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
