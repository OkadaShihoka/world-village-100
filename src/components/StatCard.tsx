import { AlertCircle, Calculator, Users } from 'lucide-react';
import type { StatCardData } from '../types/data';
import { SourceFooter } from './SourceFooter';

interface StatCardProps {
  card: StatCardData;
  accentColor?: string;
}

export function StatCard({ card, accentColor = '#0891B2' }: StatCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-base font-bold text-[#0F2540] leading-snug">{card.title}</h3>
          {card.isUnavailable ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-300 shrink-0">
              <AlertCircle className="w-3.5 h-3.5" />
              データ未取得
            </span>
          ) : card.isAverageNotPer100 ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 shrink-0">
              <Calculator className="w-3.5 h-3.5" />
              平均値・人数換算なし
            </span>
          ) : (
            card.per100Display && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold text-white shrink-0"
                style={{ backgroundColor: accentColor }}
              >
                <Users className="w-3.5 h-3.5" />
                {card.per100Display}
              </span>
            )
          )}
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums ${
              card.isUnavailable ? 'text-slate-400 text-2xl sm:text-3xl' : 'text-[#0F2540]'
            }`}
          >
            {card.headlineValue}
          </span>
          {card.headlineUnit && !card.isUnavailable && (
            <span className="text-sm font-semibold text-slate-500">{card.headlineUnit}</span>
          )}
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{card.summary}</p>
      </div>

      <SourceFooter citation={card.citation} />
    </article>
  );
}
