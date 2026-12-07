import { About } from './_components/about';
import { Experience } from './_components/experience';
import { Header } from './_components/header';
import { Hero } from './_components/hero';
import { Projects } from './_components/projects';
import { Footer, Skills } from './_components/skills';

export default function Home() {
  return (
    <div id="top" className="min-h-screen transition-colors duration-200">
      <Header />
      <main className="max-w-[820px] lg:max-w-6xl lg:article:max-w-[820px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-24 transition-all">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Footer />
      </main>
    </div>
  );
}
