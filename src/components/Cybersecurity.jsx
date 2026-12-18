import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Network, 
  Cpu, 
  ShieldAlert, 
  Lock, 
  Terminal, 
  KeyRound, 
  Layers, 
  Server, 
  Code2, 
  CheckCircle2, 
  Loader2, 
  Clock,
  ArrowRight,
  Shield,
  FileCode
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Cybersecurity() {
  const { cybersecurity } = personalInfo;
  const [activeTopic, setActiveTopic] = useState(0);

  // Map icon name to Lucide icon
  const getTopicIcon = (iconName) => {
    switch (iconName) {
      case 'Network': return <Network className="w-5 h-5 text-electric" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-cyan-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-blue-400" />;
      case 'Lock': return <Lock className="w-5 h-5 text-purple-400" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-emerald-400" />;
      case 'KeyRound': return <KeyRound className="w-5 h-5 text-amber-400" />;
      default: return <Shield className="w-5 h-5 text-electric" />;
    }
  };

  const getToolIcon = (iconName) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-5 h-5 text-electric" />;
      case 'Server': return <Server className="w-5 h-5 text-blue-400" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-emerald-400" />;
      default: return <Shield className="w-5 h-5 text-electric" />;
    }
  };

  const getRoadmapStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'Practicing':
        return <CheckCircle2 className="w-4 h-4 text-cyan-400" />;
      case 'In Progress':
        return <Loader2 className="w-4 h-4 text-electric animate-spin" />;
      case 'Upcoming':
        return <Clock className="w-4 h-4 text-slate-500" />;
      default:
        return <Clock className="w-4 h-4 text-slate-500" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/50 text-emerald-400 border border-emerald-500/30">
            Completed
          </span>
        );
      case 'Practicing':
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/50 text-cyan-300 border border-cyan-500/30">
            Practicing
          </span>
        );
      case 'In Progress':
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-electric/15 text-electric border border-electric/30">
            In Progress
          </span>
        );
      case 'Upcoming':
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-white/5">
            Upcoming
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="cybersecurity" className="py-24 relative bg-[#07090e] overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-electric/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Security &amp; Networking
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            {cybersecurity.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {cybersecurity.intro}
          </p>
        </div>

        {/* 1. Interactive Topic Cards */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-electric" />
              Core Cybersecurity Learning Domains
            </h3>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">
              Click any card to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cybersecurity.topics.map((topic, idx) => {
              const isSelected = activeTopic === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveTopic(idx)}
                  className={`cursor-pointer rounded-2xl p-5 transition-all duration-300 border ${
                    isSelected
                      ? 'bg-[#111827] border-electric shadow-xl shadow-electric/15 -translate-y-1'
                      : 'bg-[#0f131f]/80 border-white/10 hover:border-white/20 hover:bg-[#141a2c]'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-[#080b12] border border-white/5">
                      {getTopicIcon(topic.icon)}
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#080b12] text-slate-400 border border-white/5">
                      {topic.status}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-base text-white mb-2">
                    {topic.title}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Visual Learning Roadmap (Connected Cards) */}
        <div className="mb-16">
          <div className="mb-8 text-center sm:text-left">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300 flex items-center justify-center sm:justify-start gap-2">
              <Network className="w-4 h-4 text-cyan-400" />
              Cybersecurity &amp; Systems Learning Roadmap
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Step-by-step knowledge progression distinguishing completed foundations from active studies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cybersecurity.roadmap.map((item) => {
              const isDone = item.status === 'Completed';
              const isInProgress = item.status === 'In Progress' || item.status === 'Practicing';

              return (
                <div
                  key={item.step}
                  className={`rounded-2xl p-5 border transition-all duration-200 ${
                    isInProgress
                      ? 'bg-[#0f1422] border-electric/40 shadow-lg shadow-electric/10'
                      : isDone
                      ? 'bg-[#0b101b] border-emerald-500/20'
                      : 'bg-[#080a10] border-white/5 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-[#07090e] border border-white/10 flex items-center justify-center text-xs font-mono font-bold text-white">
                        {item.step}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {item.highlight}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {getRoadmapStatusIcon(item.status)}
                      {getStatusBadge(item.status)}
                    </div>
                  </div>

                  <h4 className="font-display font-bold text-sm text-white mb-1.5">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Learning Tools & Simulation Environments */}
        <div>
          <div className="mb-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              Current Security &amp; Network Simulation Toolset
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cybersecurity.tools.map((tool, idx) => (
              <div
                key={idx}
                className="bg-[#0f131f]/70 border border-white/10 rounded-2xl p-5 space-y-3 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-[#080b12] border border-white/5">
                    {getToolIcon(tool.icon)}
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-electric/10 text-electric border border-electric/25">
                    {tool.level}
                  </span>
                </div>

                <div>
                  <h4 className="font-display font-bold text-sm text-white">
                    {tool.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    {tool.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
