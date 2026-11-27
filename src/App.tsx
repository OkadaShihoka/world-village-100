import { useState } from 'react';
import { BookOpen, ArrowUp, Globe2 } from 'lucide-react';
import rawData from './data/worldVillageData.json';
import type { WorldVillageDataset } from './types/data';
import { HeroSection } from './components/HeroSection';
import { DomainSectionsPart1 } from './components/DomainSectionsPart1';
import { DomainSectionsPart2 } from './components/DomainSectionsPart2';
import { SelfComparisonSection } from './components/SelfComparisonSection';
import { DataCatalogModal } from './components/DataCatalogModal';

const dataset = rawData as WorldVillageDataset;

export function App() {
  const [catalogOpen, setCatalogOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0F2540]">
      <HeroSection data={dataset} onOpenCatalog={() => setCatalogOpen(true)} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20 sm:space-y-24">
        <DomainSectionsPart1 domains={dataset.domains} />
        <DomainSectionsPart2 domains={dataset.domains} />
        <SelfComparisonSection data={dataset} />
      </main>

      <footer className="bg-[#0F2540] text-slate-300 border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-white">
              <Globe2 className="w-5 h-5 text-[#2DD4BF]" />
              <span className="font-extrabold text-base">{dataset.meta.title}</span>
              <span className="text-xs text-slate-400">— {dataset.meta.subtitle}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCatalogOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#2DD4BF]" />
                <span>データ一覧・出典台帳を開く</span>
              </button>
              <a
                href="#top"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <ArrowUp className="w-4 h-4" />
                <span>トップへ</span>
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-400 pt-4 border-t border-white/10">
            <p>
              <strong className="text-slate-200">丸め処理について:</strong> {dataset.meta.roundingPolicy}
            </p>
            <p>
              <strong className="text-slate-200">データ方針・ライセンス:</strong> {dataset.meta.licensingPolicy}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-2">
            <span>データ基準日: {dataset.meta.referenceDate}（{dataset.meta.dataYearRange}）</span>
            <span>入力情報は保存・送信されません（完全クライアントサイド実行）</span>
          </div>
        </div>
      </footer>

      <DataCatalogModal
        open={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        data={dataset}
      />
    </div>
  );
}

export default App;
