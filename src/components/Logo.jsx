import React from 'react';

export default function Logo({ className = 'h-10 md:h-12' }) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <span className="w-9 h-9 md:w-10 md:h-10 rounded-DEFAULT bg-primary flex items-center justify-center shadow-sm shrink-0">
        <span className="material-symbols-outlined text-[22px] text-on-primary" aria-hidden="true">
          eco
        </span>
      </span>
      <span className="font-display font-bold text-headline-md tracking-tight text-on-surface">
        Food<span className="text-secondary">Loop</span>
      </span>
    </span>
  );
}

