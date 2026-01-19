import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Layout from './components/Layout';
import Hero from './components/Hero';
import ProjectList from './components/ProjectList';
import Footer from './components/Footer';
import ThinkingText from './components/ThinkingText';

const App: React.FC = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Layout>
      <Hero />
      <ProjectList />
      <section className="py-24 space-y-8">
        <h2 className="text-sm font-medium text-text/60 uppercase tracking-widest mb-8">Philosophy</h2>
        <div className="space-y-6 max-w-2xl">
          <p className="text-xl font-light leading-relaxed">
            I believe <ThinkingText annotation="Systems must evolve with data.">learning should adapt</ThinkingText>. I prefer <ThinkingText annotation="Reusable logic > one-off features.">systems over features</ThinkingText>.
          </p>
          <p className="text-xl font-light leading-relaxed text-text/80">
            <ThinkingText annotation="This changed how I design systems.">Code is just a tool for thought.</ThinkingText> The real work happens in the design of the logic itself.
          </p>
          <ul className="space-y-2 pt-4 text-text/60">
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 bg-accent rounded-full"></span>
              I remove until the system becomes clear.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 bg-accent rounded-full"></span>
              Silence gives structure room to speak.
            </li>
          </ul>
        </div>
      </section>
      <Footer />
    </Layout>
  );
};

export default App;