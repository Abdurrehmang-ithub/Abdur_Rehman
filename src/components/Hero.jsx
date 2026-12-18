import React from 'react';
import { 
  ArrowRight, 
  MapPin, 
  GraduationCap, 
  CheckCircle2,
  Code2,
  ShieldCheck,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { LinkedInIcon, WhatsAppIcon, GithubIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const { location, institution, currentDegree, avatarUrl, socialLinks } = personalInfo;

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#090b11]"
    >
      {/* Subtle Ambient Background - Elegant & Minimal */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e2638_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-500/[0.04] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Web Projects &amp; Collaborations</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.08]">
                Abdur Rehman
                <span className="block text-xl sm:text-2xl lg:text-3xl font-normal text-slate-300 mt-2 font-sans">
                  Web Developer &amp; Computer Science Student
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                I build clean, responsive web applications and operational management tools. Experienced with modern frontend engineering (React, Next.js, Tailwind) and solid relational database backends (PHP, MySQL).
              </p>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {['React', 'Next.js', 'PHP & MySQL', 'Tailwind CSS', 'TypeScript', 'Network Security'].map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-[#121622] text-slate-300 border border-white/[0.08]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-white text-black hover:bg-slate-200 transition-all duration-200 shadow-md"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={socialLinks.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-[#121622] hover:bg-[#181d2e] text-slate-200 border border-white/10 hover:border-emerald-500/40 transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={socialLinks.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-[#121622] hover:bg-[#181d2e] text-slate-200 border border-white/10 hover:border-blue-500/40 transition-all duration-200"
                title="LinkedIn Profile"
              >
                <LinkedInIcon className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Location & Academic Affiliation */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                <span>{currentDegree} &bull; Air University</span>
              </div>
            </div>

          </div>

          {/* Right Column: Clean Portrait & Portfolio Highlights */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm bg-[#0e121a] border border-white/[0.08] rounded-2xl p-4 shadow-xl space-y-4">
              
              {/* Clean Portrait Image */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#07090e] border border-white/10">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Abdur Rehman — Web Developer"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl font-bold font-display text-white">
                    AR
                  </div>
                )}
                
                {/* Tasteful Corner Tag */}
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-[#090b11]/85 backdrop-blur-md border border-white/10 text-xs font-mono text-white">
                  Abdur Rehman &bull; Developer
                </div>
              </div>

              {/* Highlights Summary Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="p-3 rounded-xl bg-[#131722] border border-white/[0.06]">
                  <div className="text-xl font-bold font-display text-white">6+</div>
                  <div className="text-[11px] text-slate-400 font-sans mt-0.5">Projects Built</div>
                </div>

                <div className="p-3 rounded-xl bg-[#131722] border border-white/[0.06]">
                  <div className="text-xl font-bold font-display text-cyan-400">Full-Stack</div>
                  <div className="text-[11px] text-slate-400 font-sans mt-0.5">Web &amp; Databases</div>
                </div>
              </div>

              {/* Verified Specialization Note */}
              <div className="p-3 rounded-xl bg-[#090b11] border border-white/[0.06] flex items-center gap-2.5 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Practicing secure coding &amp; modern UI standards</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
