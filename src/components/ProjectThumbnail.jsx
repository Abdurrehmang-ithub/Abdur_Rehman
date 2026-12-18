import React from 'react';

export default function ProjectThumbnail({ project }) {
  const { title, number, image } = project;

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#07090e] border-b border-white/[0.08]">
      {image ? (
        <img
          src={image}
          alt={`${title} screenshot`}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center font-mono text-xs text-slate-500">
          Preview
        </div>
      )}

      {/* Subtle top subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e121b] via-transparent to-black/20 opacity-60 pointer-events-none" />

      {/* Clean Project Index Badge */}
      <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-md bg-[#090b11]/85 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-300">
        #{number}
      </div>
    </div>
  );
}
