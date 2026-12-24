import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Launches } from "@/components/sections/Launches";
import { Process } from "@/components/sections/Process";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { JsonLd } from "@/components/seo/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd part="home" />
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Experience resume={<ResumeLink variant="solid" />} />
        <Skills />
        <Process />
        <Launches />
        <About />
        <Contact resume={<ResumeLink />} />
      </main>
      <Footer />
    </>
  );
}
