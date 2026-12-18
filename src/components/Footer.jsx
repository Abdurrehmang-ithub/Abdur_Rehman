import React from 'react';
import { 
  ArrowUp, 
  Mail, 
  ShieldCheck, 
  Terminal,
  Heart
} from 'lucide-react';
import { LinkedinIcon, GithubIcon, WhatsAppIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const { name, tagline, title, socialLinks, monogram } = personalInfo;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Cybersecurity', href: '#cybersecurity' },
    { label: 'Experience', href: '#experience' },
    { label: 'Services', href: '#services' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#05060a] border-t border-white/10 pt-16 pb-12 overflow-hidden text-slate-400 text-xs">
      
      {/* Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-electric/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-blue-600 p-[1px]">
                <div className="w-full h-full bg-[#07090e] rounded-[11px] flex items-center justify-center font-display font-extrabold text-white text-sm">
                  AR<span className="text-electric">.</span>
                </div>
              </div>
              <span className="font-display font-bold text-lg text-white tracking-wider">
                {name.toUpperCase()}
              </span>
            </a>

            <p className="text-sm font-display font-semibold text-slate-200">
              "{tagline}"
            </p>

            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              {title} from Pakistan, exploring web engineering, computing architectures, and cybersecurity.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={socialLinks.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0f131f] text-slate-400 hover:text-electric hover:bg-[#151d2f] border border-white/5 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0f131f] text-slate-400 hover:text-white hover:bg-[#151d2f] border border-white/5 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${socialLinks.email.address}`}
                className="p-2 rounded-lg bg-[#0f131f] text-slate-400 hover:text-electric hover:bg-[#151d2f] border border-white/5 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0f131f] text-slate-400 hover:text-emerald-400 hover:bg-[#151d2f] border border-white/5 transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-electric transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-500">Location</span>
              <p className="text-xs text-slate-300 font-medium">Pakistan</p>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 md:mt-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0f131f] hover:bg-[#161f33] border border-white/10 hover:border-electric/40 text-slate-300 hover:text-electric transition-all shadow-md"
              aria-label="Back to top"
            >
              <span className="text-xs font-mono">Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Credits Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Built with React &amp; Tailwind CSS</span>
            <span className="text-slate-600">•</span>
            <span className="text-electric">Air University</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
