import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import SocialSidebar from "@/components/SocialSidebar";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: '#fafaf7' }}>
      <Nav />
      <SocialSidebar />
      <Hero />
      <Metrics />
      <Projects />
      <Stack />
      <About />
      <CTA />
      <Footer />
    </main>
  );
}
