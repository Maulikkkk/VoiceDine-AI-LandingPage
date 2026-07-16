import { Demo } from "@/components/Demo";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { TechStack } from "@/components/TechStack";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <HowItWorks />
        <TechStack />
        <Demo />
      </main>
      <Footer />
    </div>
  );
}
