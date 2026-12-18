import React from 'react';
import { 
  Globe, 
  Shield, 
  Network, 
  Cpu, 
  Sparkles, 
  Flame, 
  GraduationCap, 
  Calendar, 
  Building2, 
  CheckCircle2,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const { about, educationTimeline } = personalInfo;

  // Map icon name to Lucide icon
  const getInterestIcon = (name) => {
    switch (name) {
      case 'Web Development': return <Globe className="w-5 h-5 text-electric" />;
      case 'Cybersecurity': return <Shield className="w-5 h-5 text-cyan-400" />;
      case 'Networking': return <Network className="w-5 h-5 text-blue-400" />;
      case 'Problem Solving': return <Cpu className="w-5 h-5 text-purple-400" />;
      case 'Artificial Intelligence': return <Sparkles className="w-5 h-5 text-amber-400" />;
      case 'Technology & Innovation': return <Flame className="w-5 h-5 text-rose-400" />;
      default: return <BookOpen className="w-5 h-5 text-electric" />;
    }
  };

  // Only take the top 2 university education items for the compact timeline in About
  const compactEducation = educationTimeline.slice(0, 2);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#07090e]">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-electric/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Background &amp; Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            {about.heading}
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Bio Narrative & Core Values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#0f131f]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
              <h3 className="text-xl font-display font-bold text-white flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-electric"></span>
                Developing Foundations in Code &amp; Security
              </h3>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {about.bio.map((paragraph, idx) => (
                  <p key={idx} className="text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Personal Tenets */}
              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex items-start gap-3 bg-[#080b12] p-3.5 rounded-xl border border-white/5">
                  <div className="p-1.5 rounded-lg bg-electric/10 text-electric mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Clean &amp; Accessible Code</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Writing responsive semantic markup that scales across devices.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-[#080b12] p-3.5 rounded-xl border border-white/5">
                  <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 mt-0.5">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Security-Minded Mindset</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Applying CIA triad and networking fundamentals from day one.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Interests Highlight Grid */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Core Domains &amp; Passions
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {about.interests.map((interest, idx) => (
                  <div
                    key={idx}
                    className="group bg-[#0f131f]/60 hover:bg-[#151c2e] border border-white/5 hover:border-electric/30 p-3.5 rounded-xl transition-all duration-200"
                  >
                    <div className="mb-2 p-2 w-fit rounded-lg bg-[#07090e] border border-white/5 group-hover:border-electric/30 transition-colors">
                      {getInterestIcon(interest.name)}
                    </div>
                    <h4 className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {interest.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                      {interest.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Compact Education Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0f131f]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-7 space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-electric" />
                  <h3 className="font-display font-bold text-lg text-white">Academic Journey</h3>
                </div>
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-full border border-cyan-500/20">
                  Continuous Learning
                </span>
              </div>

              {/* Connected Timeline Cards */}
              <div className="space-y-6 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-gradient-to-b before:from-electric before:via-blue-500 before:to-transparent">
                {compactEducation.map((edu) => (
                  <div key={edu.id} className="relative pl-8 group">
                    {/* Glowing Bullet */}
                    <div
                      className={`absolute left-1.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${
                        edu.isCurrent
                          ? 'bg-electric border-white shadow-lg shadow-electric/50'
                          : 'bg-[#0f131f] border-slate-500'
                      }`}
                    />

                    {/* Timeline Item Card */}
                    <div className="bg-[#080b12] border border-white/5 hover:border-electric/30 rounded-xl p-4 transition-all duration-200 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-electric/10 text-electric border border-electric/20">
                          {edu.period}
                        </span>
                        {edu.isCurrent && (
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/30">
                            Present
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-bold text-white group-hover:text-electric transition-colors">
                        {edu.degree}
                      </h4>

                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                        <span>{edu.institution}</span>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed pt-1">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* View Full Timeline link */}
              <div className="pt-2">
                <a
                  href="#education"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#111622] hover:bg-[#161d2d] text-slate-300 hover:text-white border border-white/10 hover:border-electric/40 transition-colors"
                >
                  <span>View Full Education History &amp; Certifications</span>
                  <ArrowRight className="w-3.5 h-3.5 text-electric" />
                </a>
              </div>

            </div>

            {/* Fast Stats Highlight */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#0f131f]/70 border border-white/5 rounded-xl p-4 text-center">
                <div className="text-2xl font-display font-extrabold text-white">4 Sem</div>
                <div className="text-xs text-slate-400 mt-1">CS Core Completed</div>
              </div>
              <div className="bg-[#0f131f]/70 border border-white/5 rounded-xl p-4 text-center">
                <div className="text-2xl font-display font-extrabold text-electric">BS Cyber</div>
                <div className="text-xs text-slate-400 mt-1">Air University (Active)</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
