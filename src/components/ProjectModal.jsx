import React, { useEffect } from 'react';
import { X, CheckCircle2, Code2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-[#0c0f17] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10 my-4 sm:my-8 transition-all">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#090b11]">
          <div>
            <span className="text-[11px] font-mono text-slate-400">
              Project #{project.number} &bull; {project.category}
            </span>
            <h3 className="text-xl font-display font-bold text-white mt-0.5">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dashboard Screenshot Display */}
        <div className="bg-[#07090e] border-b border-white/[0.08] p-4 sm:p-6 flex justify-center">
          <div className="w-full max-w-3xl rounded-xl overflow-hidden border border-white/10 shadow-xl bg-black">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} Dashboard`}
                className="w-full max-h-[55vh] object-contain sm:object-cover object-top"
              />
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-500 font-mono text-xs">
                No Preview Available
              </div>
            )}
          </div>
        </div>

        {/* Project Description & Details Content */}
        <div className="p-6 space-y-5 max-h-[35vh] overflow-y-auto">
          
          {/* Summary */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-slate-300 text-sm leading-relaxed">
            <span className="font-semibold text-white">Project Scope: </span>
            {project.description}
          </div>

          {/* Key Deliverables & Modules */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Key Deliverables &amp; Functionality
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feat, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start gap-2 p-2.5 rounded-lg bg-[#111520] border border-white/[0.04] text-xs text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies Used */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#141824] text-slate-300 border border-white/[0.08]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-white/[0.08] bg-[#090b11]">
          <div className="text-xs text-slate-400 font-mono">
            Front Dashboard Showcase
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                alert(`Repository for "${project.title}" will be linked as code is published to GitHub. You can configure this in portfolioData.js!`);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-300 hover:text-white bg-[#121622] hover:bg-[#181d2c] border border-white/10 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Repository</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg text-xs font-semibold bg-white text-black hover:bg-slate-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
