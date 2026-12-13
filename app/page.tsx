import { CursorRing } from "@/components/chrome/CursorRing";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { IntroProvider } from "@/components/chrome/Intro";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Launches } from "@/components/sections/Launches";
import { Process } from "@/components/sections/Process";
import { Skills } from "@/components/sections/Skills";
import { Story } from "@/components/sections/Story";
import { Ticker } from "@/components/sections/Ticker";
import { Work } from "@/components/sections/Work";
import { JsonLd } from "@/components/seo/JsonLd";

export default function Home() {
  return (
    <IntroProvider>
      <JsonLd part="home" />
      <CursorRing />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Launches />
        <Story />
        <Skills />
        <Process />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </IntroProvider>
  );
}
