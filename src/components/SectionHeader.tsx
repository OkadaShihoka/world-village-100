import type { ReactNode } from 'react';

interface SectionHeaderProps {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  accentColor: string;
  badgeText?: string;
}

export function SectionHeader({
  id,
  number,
  title,
  subtitle,
  icon,
  accentColor,
  badgeText,
}: SectionHeaderProps) {
  return (
    <div id={id} className="scroll-mt-24 mb-6 sm:mb-8">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span
          className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-white font-extrabold text-sm shadow-xs"
          style={{ backgroundColor: accentColor }}
        >
          {number}
        </span>
        <div className="flex items-center gap-2 text-[#0F2540]">
          <span style={{ color: accentColor }}>{icon}</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h2>
        </div>
        {badgeText && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#0F2540]/8 text-[#0F2540] border border-[#0F2540]/15">
            {badgeText}
          </span>
        )}
      </div>
      <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">{subtitle}</p>
    </div>
  );
}
