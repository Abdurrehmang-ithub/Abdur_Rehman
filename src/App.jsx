import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Cybersecurity from './components/Cybersecurity';
import Experience from './components/Experience';
import Services from './components/Services';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-electric/25 selection:text-electric flex flex-col">
      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Cybersecurity />
        <Experience />
        <Services />
        <Education />
        <Contact />
      </main>

      {/* Professional Footer */}
      <Footer />

      {/* Vercel Realtime Web Analytics */}
      <Analytics />
    </div>
  );
}
