import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Navbar } from "@/components/sections/Navbar";
import { Reviews } from "@/components/sections/Reviews";
import { Stats } from "@/components/sections/Stats";
import { Stays } from "@/components/sections/Stays";
import { MobileCallFab } from "@/components/MobileCallFab";

export function App() {
  return (
    <div className="min-h-screen bg-[#11090c] text-[#f7f2ec]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#f7f2ec] focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-[#1d1215]"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal">
        <Hero />
        <Stats />
        <Stays />
        <Reviews />
        <Location />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <MobileCallFab />
    </div>
  );
}

export default App;
