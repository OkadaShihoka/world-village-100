import { useState } from 'react';

export interface PictogramGroup {
  label: string;
  count: number;
  percentage?: number | null;
  color: string;
}

interface VillagePictogramProps {
  groups: PictogramGroup[];
  title?: string;
  subtitle?: string;
  roundingNote?: string;
  highlightLabel?: string | null;
  compact?: boolean;
}

export function VillagePictogram({
  groups,
  title,
  subtitle,
  roundingNote,
  highlightLabel = null,
  compact = false,
}: VillagePictogramProps) {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);

  // Build 100 slots
  const cells: { label: string; color: string; percentage?: number | null }[] = [];
  for (const g of groups) {
    const safeCount = Math.max(0, Math.round(g.count));
    for (let i = 0; i < safeCount && cells.length < 100; i++) {
      cells.push({ label: g.label, color: g.color, percentage: g.percentage });
    }
  }
  while (cells.length < 100) {
    cells.push({ label: 'その他・端数調整', color: '#CBD5E1', percentage: null });
  }

  const activeLabel = hoveredGroup ?? highlightLabel;

  return (
    <div className="space-y-4">
      {(title || subtitle) && (
        <div>
          {title && <h4 className="text-sm font-bold text-[#0F2540]">{title}</h4>}
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
      )}

      {/* 10x10 Pictogram Grid */}
      <div
        className={`grid grid-cols-10 ${compact ? 'gap-1 sm:gap-1.5' : 'gap-1.5 sm:gap-2'} bg-[#F8F7F4] p-3 sm:p-4 rounded-2xl border border-[#E6E2D8]`}
        role="img"
        aria-label={title ? `${title}の100人ピクトグラム` : '100人の村ピクトグラム'}
      >
        {cells.map((cell, idx) => {
          const isDimmed = activeLabel !== null && cell.label !== activeLabel;
          const isHighlighted = activeLabel !== null && cell.label === activeLabel;
          return (
            <button
              key={idx}
              type="button"
              onMouseEnter={() => setHoveredGroup(cell.label)}
              onMouseLeave={() => setHoveredGroup(null)}
              onFocus={() => setHoveredGroup(cell.label)}
              onBlur={() => setHoveredGroup(null)}
              title={`${cell.label}${cell.percentage != null ? ` (${cell.percentage}%)` : ''}`}
              className={`group relative flex items-center justify-center aspect-square rounded-md transition-all duration-150 focus:outline-none ${
                isDimmed ? 'opacity-25 scale-95' : 'opacity-100'
              } ${isHighlighted ? 'ring-2 ring-[#0F2540]/40 scale-105 bg-white shadow-xs' : ''}`}
            >
              {/* Person SVG Icon */}
              <svg
                viewBox="0 0 24 24"
                className={`${compact ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-5 h-5 sm:w-6 sm:h-6'} transition-transform`}
                fill={cell.color}
                aria-hidden="true"
              >
                <circle cx="12" cy="6.2" r="3.4" />
                <path d="M12 10.8c-3.8 0-6.2 2.1-6.2 5.4v2.6c0 .7.5 1.2 1.2 1.2h10c.7 0 1.2-.5 1.2-1.2v-2.6c0-3.3-2.4-5.4-6.2-5.4z" />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2">
        {groups.map((g) => {
          const isSelected = activeLabel === g.label;
          return (
            <button
              key={g.label}
              type="button"
              onMouseEnter={() => setHoveredGroup(g.label)}
              onMouseLeave={() => setHoveredGroup(null)}
              className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#0F2540] text-white border-[#0F2540] shadow-xs'
                  : 'bg-white text-[#0F2540] border-[#E6E2D8] hover:border-[#0891B2]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: g.color }}
              />
              <span className="font-semibold">{g.label}</span>
              <span className={`tabular-nums font-bold ${isSelected ? 'text-white/95' : 'text-[#0891B2]'}`}>
                {g.count}人
              </span>
              {g.percentage != null && (
                <span className={`tabular-nums text-[11px] ${isSelected ? 'text-white/75' : 'text-slate-500'}`}>
                  ({g.percentage.toFixed(1)}%)
                </span>
              )}
            </button>
          );
        })}
      </div>

      {roundingNote && (
        <p className="text-[11px] leading-relaxed text-slate-500 bg-amber-50/70 border border-amber-200/80 rounded-lg px-3 py-2">
          {roundingNote}
        </p>
      )}
    </div>
  );
}
