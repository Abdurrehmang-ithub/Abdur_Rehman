import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  Building2, 
  Award, 
  CheckCircle2, 
  ExternalLink, 
  Clock, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Education() {
  const { educationTimeline, certifications } = personalInfo;

  return (
    <section id="education" className="py-24 relative bg-[#07090e] overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Education &amp; Credentials
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Formal degrees in Computer Science and Cybersecurity, alongside continuous skill development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Full Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 pb-2">
              <GraduationCap className="w-5 h-5 text-electric" />
              <h3 className="font-display font-bold text-xl text-white">
                Formal Academic Progression
              </h3>
            </div>

            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-gradient-to-b before:from-electric via-blue-500 to-transparent">
              {educationTimeline.map((item, idx) => (
                <div key={item.id} className="relative group">
                  {/* Glowing Node */}
                  <div
                    className={`absolute -left-[27px] sm:-left-[35px] top-1.5 w-4 h-4 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${
                      item.isCurrent
                        ? 'bg-electric border-white shadow-lg shadow-electric/50'
                        : 'bg-[#0f131f] border-slate-500'
                    }`}
                  />

                  {/* Education Card */}
                  <div className="bg-[#0f131f]/80 backdrop-blur-md border border-white/10 hover:border-electric/30 rounded-2xl p-5 sm:p-6 transition-all duration-300 space-y-3 shadow-lg shadow-black/30">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-electric/10 text-electric border border-electric/25">
                        {item.period}
                      </span>
                      <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded-full border border-cyan-500/20">
                        {item.highlight}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-lg text-white group-hover:text-electric transition-colors">
                        {item.degree}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                        <span>{item.institution}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Verified Certifications Area */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 pb-2">
              <Award className="w-5 h-5 text-cyan-400" />
              <h3 className="font-display font-bold text-xl text-white">
                {certifications.heading}
              </h3>
            </div>

            <div className="bg-[#0f131f]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-7 space-y-6">
              
              <div className="space-y-2">
                <p className="text-xs text-slate-400 leading-relaxed">
                  {certifications.subtext}
                </p>
              </div>

              {/* Check if certifications exist or show the tasteful placeholder */}
              {certifications.items && certifications.items.length > 0 ? (
                <div className="space-y-3">
                  {certifications.items.map((cert, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#080b12] border border-white/10 hover:border-electric/30 transition-colors space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <h4 className="font-bold text-sm text-white">{cert.title}</h4>
                        <span className="text-[10px] font-mono text-slate-400">{cert.date}</span>
                      </div>
                      <p className="text-xs text-slate-400">{cert.issuer}</p>
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-electric hover:underline font-mono pt-1"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                /* Tasteful Placeholder */
                <div className="p-6 rounded-2xl bg-[#080b12] border border-dashed border-white/15 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
                    <Clock className="w-6 h-6 animate-pulse" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-white">
                      Credentials in Progress
                    </h4>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                      {certifications.placeholderNotice}
                    </p>
                  </div>

                  {/* Future Target Certifications Goals */}
                  <div className="pt-2 text-left space-y-2 border-t border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                      Planned Learning Targets:
                    </span>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                        <span>Cisco Certified Support Technician (CCST) Networking</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                        <span>Cisco Certified Support Technician (CCST) Cybersecurity</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                        <span>CompTIA Security+ (Academic Goal)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-white/5">
                <span>Verified credentials will be updated in portfolioData.js</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
