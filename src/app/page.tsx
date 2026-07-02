import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import PropertyShowcase from "@/components/PropertyShowcase";
import GuestGuides from "@/components/GuestGuides";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <PropertyShowcase />
        <GuestGuides />
        <About />
        <Contact />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
