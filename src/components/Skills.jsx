import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Skills() {
  const { skills } = personalInfo;
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'web-dev', label: 'Web Development' },
    { id: 'cs-prog', label: 'Computer Science' },
    { id: 'cyber-net', label: 'Networking & Security' },
    { id: 'tools', label: 'Tools & DevOps' },
  ];

  const filteredSkillCategories = activeCategory === 'all'
    ? skills
    : skills.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative bg-[#090b11] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Technical Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Skills &amp; Technologies
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Core frameworks, runtime environments, databases, and system networking fundamentals.
            </p>
          </div>

          {/* Filter Navigation */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#121622] rounded-xl border border-white/[0.08] self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  activeCategory === cat.id
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSkillCategories.map((group) => (
            <div
              key={group.id}
              className="bg-[#0e121b] border border-white/[0.08] rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col justify-between"
            >
              <div>
                {/* Card Title */}
                <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b border-white/[0.06]">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      {group.category}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {group.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {group.items.length} skills
                  </span>
                </div>

                {/* Skill Item Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                  {group.items.map((skill, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2 rounded-lg bg-[#141824] border border-white/[0.04] text-xs font-mono text-slate-200 hover:text-white hover:border-white/10 transition-colors"
                    >
                      {skill.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
