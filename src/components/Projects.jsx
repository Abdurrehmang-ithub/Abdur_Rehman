import React, { useState } from 'react';
import { Eye, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';
import ProjectThumbnail from './ProjectThumbnail';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const { projects } = personalInfo;
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All Projects (6)' },
    { id: 'web', label: 'Web Applications' },
    { id: 'systems', label: 'ERP & Operations' },
    { id: 'creative', label: 'Media & Studio' },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'web') return p.id === 'project-01' || p.id === 'project-02' || p.id === 'project-05';
    if (filter === 'systems') return p.id === 'project-03' || p.id === 'project-04';
    if (filter === 'creative') return p.id === 'project-06';
    return true;
  });

  const handleViewCode = (project, e) => {
    e.stopPropagation();
    if (project.github) {
      window.open(project.github, '_blank', 'noopener,noreferrer');
    } else {
      alert(`Repository for "${project.title}" will be linked as code is published to GitHub. You can set the github URL in portfolioData.js!`);
    }
  };

  return (
    <section id="projects" className="py-24 relative bg-[#090b11] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Production web applications, management ERPs, and custom software systems built with modern engineering standards.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#121622] rounded-xl border border-white/[0.08] self-start md:self-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  filter === tab.id
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group bg-[#0e121b] border border-white/[0.08] hover:border-white/25 rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 shadow-lg hover:shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Visual Thumbnail */}
                <div className="relative">
                  <ProjectThumbnail project={project} />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white text-black shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                      View Dashboard
                    </span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6 space-y-4">
                  
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>{project.category}</span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-white group-hover:text-slate-200 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#141824] text-slate-300 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 rounded-md text-[11px] font-mono bg-[#141824] text-slate-400 border border-white/[0.06]">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-3.5 border-t border-white/[0.06] bg-[#0b0e16] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  <span>View Dashboard</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleViewCode(project, e)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-slate-400 hover:text-white bg-[#121622] hover:bg-[#181d2c] border border-white/[0.06] transition-all"
                  title="View repository source"
                >
                  <GithubIcon className="w-3 h-3" />
                  <span>Code</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
