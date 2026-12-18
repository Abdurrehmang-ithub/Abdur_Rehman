import React from 'react';
import { 
  Layout, 
  Palette, 
  FileSpreadsheet, 
  Film, 
  CheckCircle2, 
  ArrowUpRight, 
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Services() {
  const { services } = personalInfo;

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-6 h-6 text-electric" />;
      case 'Palette': return <Palette className="w-6 h-6 text-cyan-400" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-6 h-6 text-emerald-400" />;
      case 'Film': return <Film className="w-6 h-6 text-purple-400" />;
      default: return <Sparkles className="w-6 h-6 text-electric" />;
    }
  };

  return (
    <section id="services" className="py-24 relative bg-[#07090e] overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-electric/10 border border-electric/25 text-electric text-xs font-mono">
            <span>// {services.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            {services.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {services.subtext}
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-electric to-blue-600 mx-auto rounded-full mt-2" />
        </div>

        {/* Services 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.list.map((srv, idx) => (
            <div
              key={idx}
              className="bg-[#0f131f]/85 backdrop-blur-md border border-white/10 hover:border-electric/40 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-black/40 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Header Strip */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-[#080b12] border border-white/5">
                    {getServiceIcon(srv.icon)}
                  </div>
                  <span className="text-xs font-mono text-slate-500">
                    Service 0{idx + 1}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="font-display font-bold text-xl text-white">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="pt-3 space-y-2 border-t border-white/5">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Typical Deliverables:
                  </h4>
                  {srv.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Service Action Button */}
              <div className="pt-6 mt-6 border-t border-white/5">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-between w-full p-3 rounded-xl bg-[#080b12] hover:bg-electric/15 hover:border-electric/40 border border-white/5 text-xs font-semibold text-slate-200 hover:text-electric transition-all"
                >
                  <span>Inquire About This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Disclaimer / Transparency Note */}
        <div className="max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/25 flex items-start gap-3.5 text-xs text-slate-300">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-white text-xs uppercase font-mono tracking-wider">
              Transparency &amp; Ethics Disclosure
            </h4>
            <p className="text-slate-300 leading-relaxed">
              {services.disclaimer}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
