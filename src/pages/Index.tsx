import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import Stats from "@/components/portfolio/Stats";
import About from "@/components/portfolio/About";
import Services from "@/components/portfolio/Services";
import TechStack from "@/components/portfolio/TechStack";
import Projects from "@/components/portfolio/Projects";
import Workflow from "@/components/portfolio/Workflow";
import Certifications from "@/components/portfolio/Certifications";
import OpenSource from "@/components/portfolio/OpenSource";
import Behance from "@/components/portfolio/Behance";
import Videos from "@/components/portfolio/Videos";
import Testimonials from "@/components/portfolio/Testimonials";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

const Index = () => (
  <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
    <Navbar />
    <main id="main-content">
      <Hero />
      <Stats />
      <About />
      <Services />
      <TechStack />
      <Projects />
      <Workflow />
      <Certifications />
      <OpenSource />
      <Behance />
      <Videos />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;