import { useState } from 'react';
import { ExternalLink, Info, ChevronDown, ChevronUp } from 'lucide-react';
import type { SourceCitation } from '../types/data';

interface SourceFooterProps {
  citation: SourceCitation;
  compact?: boolean;
}

export function SourceFooter({ citation, compact = false }: SourceFooterProps) {
  const [expanded, setExpanded] = useState(false);

  const badgeStyles: Record<SourceCitation['estimateType'], string> = {
    '推計値': 'bg-[#0891B2]/10 text-[#0E7490] border-[#0891B2]/25',
    '実測値・調査集計': 'bg-[#16A34A]/10 text-[#15803D] border-[#16A34A]/25',
    'モデル推計': 'bg-[#EA580C]/10 text-[#C2410C] border-[#EA580C]/25',
    '未取得': 'bg-slate-200 text-slate-700 border-slate-300',
  };

  return (
    <div className="mt-4 pt-3 border-t border-[#E6E2D8] text-xs text-slate-600 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full font-semibold bg-[#0F2540]/8 text-[#0F2540]">
            統計年: {citation.dataYear}
          </span>
          {citation.publishedYear && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
              公表: {citation.publishedYear}
            </span>
          )}
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full border font-medium ${badgeStyles[citation.estimateType]}`}
          >
            {citation.estimateType}
          </span>
        </div>

        <a
          href={citation.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#0891B2] hover:text-[#0E7490] hover:underline transition-colors"
        >
          <span>出典: {citation.sourceOrg}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <span>
          <strong className="font-semibold text-slate-600">対象・分母:</strong> {citation.denominator}
        </span>

        {!compact && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 text-slate-500 hover:text-[#0F2540] font-medium transition-colors cursor-pointer"
            aria-expanded={expanded}
          >
            <Info className="w-3.5 h-3.5" />
            <span>算出方法・注記</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {(expanded || compact) && (
        <div className="bg-[#F8F7F4] rounded-lg p-2.5 text-[11px] leading-relaxed text-slate-600 space-y-1 border border-[#E6E2D8]/80">
          <p>
            <span className="font-semibold text-[#0F2540]">算出方法:</span> {citation.methodology}
          </p>
          <p>
            <span className="font-semibold text-[#0F2540]">注意事項:</span> {citation.notes}
          </p>
        </div>
      )}
    </div>
  );
}
