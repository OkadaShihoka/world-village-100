import { X, ExternalLink, BookOpen } from 'lucide-react';
import type { WorldVillageDataset, SourceCitation } from '../types/data';

interface DataCatalogModalProps {
  open: boolean;
  onClose: () => void;
  data: WorldVillageDataset;
}

interface CatalogRow {
  domain: string;
  title: string;
  citation: SourceCitation;
}

export function DataCatalogModal({ open, onClose, data }: DataCatalogModalProps) {
  if (!open) return null;

  const { domains } = data;
  const rows: CatalogRow[] = [
    { domain: '① 人口', title: '地域別人口構成（6地域）', citation: domains.population.regionsCitation },
    { domain: '① 人口', title: '男女別人口比率', citation: domains.population.sexRatioCitation },
    { domain: '① 人口', title: '年齢3区分別人口構成', citation: domains.population.ageGroupsCitation },
    { domain: '② 所得', title: '世界銀行 所得4区分別人口', citation: domains.income.incomeGroupsCitation },
    { domain: '② 所得', title: '1日の生活費・貧困ライン別人口（2021 PPP）', citation: domains.income.povertyBracketsCitation },
    ...domains.income.averages.map((a) => ({ domain: '② 所得（平均値）', title: a.title, citation: a.citation })),
    ...domains.health.waterSanitationCards.map((c) => ({ domain: '③ 健康', title: c.title, citation: c.citation })),
    ...domains.health.immunizationCards.map((c) => ({ domain: '③ 健康', title: c.title, citation: c.citation })),
    ...domains.health.averages.map((a) => ({ domain: '③ 健康（平均値）', title: a.title, citation: a.citation })),
    ...domains.education.cards.map((c) => ({ domain: '④ 教育', title: c.title, citation: c.citation })),
    { domain: '④ 教育', title: '学校段階別不就学率', citation: domains.education.outOfSchoolCitation },
    ...domains.information.cards.map((c) => ({ domain: '⑤ 情報', title: c.title, citation: c.citation })),
    { domain: '⑥ 宗教', title: '世界の宗教・無宗教構成', citation: domains.religion.citation },
    { domain: '⑦ 言語', title: '主要な母語（L1）構成比', citation: domains.language.nativeCitation },
    { domain: '⑦ 言語', title: '母語（L1）と総話者（L1+L2）比較', citation: domains.language.l1VsTotalCitation },
    ...domains.language.cards.map((c) => ({ domain: '⑦ 言語（ライセンス注記）', title: c.title, citation: c.citation })),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-modal-title"
    >
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-[#E6E2D8] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F2540] text-white">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#2DD4BF]" />
            <div>
              <h2 id="catalog-modal-title" className="text-base sm:text-lg font-extrabold">
                データ収集一覧・出典台帳（全{rows.length}項目）
              </h2>
              <p className="text-[11px] text-slate-300">
                基準日: {data.meta.referenceDate} / すべての出典リンクは公式機関またはパブリックデータに接続します
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          <div className="grid sm:grid-cols-2 gap-3 text-xs bg-[#F8F7F4] p-4 rounded-xl border border-[#E6E2D8]">
            <div>
              <strong className="text-[#0F2540]">丸め処理の方針:</strong>
              <p className="text-slate-600 mt-0.5 leading-relaxed">{data.meta.roundingPolicy}</p>
            </div>
            <div>
              <strong className="text-[#0F2540]">ライセンス・未取得データの扱い:</strong>
              <p className="text-slate-600 mt-0.5 leading-relaxed">{data.meta.licensingPolicy}</p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#E6E2D8] rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F7F4] border-b border-[#E6E2D8] text-[#0F2540]">
                  <th className="py-3 px-3 font-bold whitespace-nowrap">分野</th>
                  <th className="py-3 px-3 font-bold">指標</th>
                  <th className="py-3 px-3 font-bold whitespace-nowrap">対象年</th>
                  <th className="py-3 px-3 font-bold">対象人口・分母</th>
                  <th className="py-3 px-3 font-bold whitespace-nowrap">区分</th>
                  <th className="py-3 px-3 font-bold">出典リンク</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E2D8]">
                {rows.map((r, i) => (
                  <tr key={i} className="hover:bg-[#F8F7F4]/70">
                    <td className="py-2.5 px-3 font-bold text-[#0F2540] whitespace-nowrap">{r.domain}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">{r.title}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap tabular-nums">{r.citation.dataYear}</td>
                    <td className="py-2.5 px-3 text-slate-600">{r.citation.denominator}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
                        {r.citation.estimateType}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <a
                        href={r.citation.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0891B2] hover:underline"
                      >
                        <span>{r.citation.sourceOrg}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
