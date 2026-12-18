import React from 'react';
import { 
  Code, 
  Video, 
  Camera, 
  FileText, 
  FlaskConical, 
  Sparkles, 
  CheckCircle,
  FolderGit2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Experience() {
  const { experienceAndCreative } = personalInfo;

  const getActivityIcon = (iconName) => {
    switch (iconName) {
      case 'Code': return <Code className="w-5 h-5 text-electric" />;
      case 'Video': return <Video className="w-5 h-5 text-purple-400" />;
      case 'Camera': return <Camera className="w-5 h-5 text-cyan-400" />;
      case 'FileText': return <FileText className="w-5 h-5 text-emerald-400" />;
      case 'FlaskConical': return <FlaskConical className="w-5 h-5 text-amber-400" />;
      default: return <FolderGit2 className="w-5 h-5 text-electric" />;
    }
  };

  return (
    <section id="experience" className="py-24 relative bg-[#07090e] overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-electric/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            {experienceAndCreative.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {experienceAndCreative.subtext}
          </p>
        </div>

        {/* Experience Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experienceAndCreative.items.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0f131f]/80 backdrop-blur-md border border-white/10 hover:border-electric/30 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/30 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Card Top Strip */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-[#080b12] border border-white/5">
                    {getActivityIcon(item.icon)}
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-full border border-cyan-500/20">
                    {item.timeline}
                  </span>
                </div>

                {/* Title & Role */}
                <div>
                  <h3 className="font-display font-bold text-base text-white">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-electric mt-1">
                    <span>{item.role}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">{item.category}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-1.5 pt-2">
                  {item.highlights.map((hl, hlIdx) => (
                    <div key={hlIdx} className="flex items-center gap-2 text-[11px] text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-electric shrink-0"></div>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Editable Card Note */}
              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Personal &amp; Academic Focus</span>
                <span className="text-slate-400">Activity #{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Transparency Verification Callout */}
        <div className="mt-12 p-4 rounded-xl bg-[#0f131f]/60 border border-white/5 text-center text-xs text-slate-400 max-w-xl mx-auto">
          <p>
            <span className="text-white font-semibold">Ready for verified collaboration:</span> Details of client projects, formal organizational contracts, or freelance contracts can be appended seamlessly as milestones are concluded.
          </p>
        </div>

      </div>
    </section>
  );
}
