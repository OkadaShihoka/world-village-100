import { useState } from 'react';
import {
  Compass,
  Calendar,
  Users,
  Wallet,
  HeartPulse,
  GraduationCap,
  Wifi,
  Sparkles,
  Languages,
  UserCheck,
  BookOpen,
} from 'lucide-react';
import type { WorldVillageDataset } from '../types/data';
import { VillagePictogram } from './VillagePictogram';

interface HeroSectionProps {
  data: WorldVillageDataset;
  onOpenCatalog: () => void;
}

const NAV_ITEMS = [
  { id: 'population', num: '01', label: '人口', icon: Users },
  { id: 'income', num: '02', label: '所得', icon: Wallet },
  { id: 'health', num: '03', label: '健康', icon: HeartPulse },
  { id: 'education', num: '04', label: '教育', icon: GraduationCap },
  { id: 'information', num: '05', label: '情報', icon: Wifi },
  { id: 'religion', num: '06', label: '宗教', icon: Sparkles },
  { id: 'language', num: '07', label: '言語', icon: Languages },
];

export function HeroSection({ data, onOpenCatalog }: HeroSectionProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(data.villagePresets[0].id);
  const activePreset =
    data.villagePresets.find((p) => p.id === selectedPresetId) ?? data.villagePresets[0];

  return (
    <>
      {/* Top Utility Bar */}
      <header className="sticky top-0 z-40 bg-[#F8F7F4]/92 backdrop-blur-md border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 gap-3">
            <a href="#top" className="flex items-center gap-2 shrink-0 group">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0F2540] text-white group-hover:bg-[#0891B2] transition-colors">
                <Compass className="w-4 h-4" />
              </span>
              <span className="font-extrabold text-sm sm:text-base text-[#0F2540] tracking-tight">
                世界が100人の村だったら
              </span>
            </a>

            {/* 7 Domain Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="7分野ナビゲーション"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-[#0F2540] hover:bg-white transition-all"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#0891B2]" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-[#E6E2D8] bg-white text-[#0F2540] hover:border-[#0F2540] transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#0891B2]" />
                <span className="hidden sm:inline">出典・データ一覧</span>
                <span className="sm:hidden">出典</span>
              </button>
              <a
                href="#compare"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#EA580C] text-white hover:bg-[#C2410C] shadow-xs transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>自分と比較</span>
              </a>
            </div>
          </div>

          {/* Mobile/Tablet Horizontal Scroll Nav */}
          <nav
            className="flex lg:hidden items-center gap-1.5 pb-2.5 overflow-x-auto no-scrollbar"
            aria-label="モバイル用7分野ナビゲーション"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white border border-[#E6E2D8] text-[#0F2540] shrink-0"
                >
                  <Icon className="w-3 h-3 text-[#0891B2]" />
                  <span>{item.num} {item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-[#0F2540] via-[#132F52] to-[#173B66] text-white pt-10 pb-14 sm:pt-16 sm:pb-20">
        {/* Subtle decorative grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Title & Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-teal-200">
                <Calendar className="w-3.5 h-3.5" />
                <span>データ基準日: {data.meta.referenceDate}</span>
                <span className="text-white/40">|</span>
                <span className="text-white/85">{data.meta.dataYearRange}</span>
              </div>

              <div className="space-y-3">
                <p className="text-sm sm:text-base font-bold tracking-wide text-[#38BDF8]">
                  {data.meta.subtitle}
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
                  もし世界が
                  <span className="text-[#2DD4BF]">100人の村</span>
                  だったら
                </h1>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                  82億人を超える地球の「今」を、国連・世界銀行・WHO・UNESCO・ITU・Pew Research Centerなどの公式統計をもとに100人の村へ縮小。人口・所得・健康・教育・情報・宗教・言語の7つの視点から、世界の多様性と格差を旅するように読み解きます。
                </p>
              </div>

              {/* 4 Key Numbers */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {data.heroHighlights.map((hl) => (
                  <div
                    key={hl.id}
                    className="rounded-xl bg-white/8 border border-white/15 p-3.5 sm:p-4 backdrop-blur-xs"
                  >
                    <div className="text-[11px] font-semibold text-slate-300">{hl.label}</div>
                    <div className="text-xl sm:text-2xl font-extrabold tabular-nums text-white mt-1">
                      {hl.value}
                    </div>
                    <div className="text-[11px] text-teal-200/90 mt-1 leading-snug">{hl.subtext}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#compare"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm shadow-lg shadow-orange-950/30 transition-all"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>あなたは100人の村のどこにいる？</span>
                </a>
                <a
                  href="#population"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all"
                >
                  <span>7分野の統計を見る</span>
                </a>
              </div>
            </div>

            {/* Right Interactive 100-Person Village Explorer */}
            <div className="lg:col-span-6">
              <div className="bg-white text-[#0F2540] rounded-3xl p-5 sm:p-6 shadow-2xl border border-white/20">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0891B2]">
                      INTERACTIVE VILLAGE VIEW
                    </span>
                    <h2 className="text-lg font-extrabold text-[#0F2540]">
                      100人の村・切り口別ビュー
                    </h2>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F8F7F4] border border-[#E6E2D8] text-slate-600">
                    {activePreset.dataYear}・{activePreset.sourceOrg}
                  </span>
                </div>

                {/* Preset Switcher Tabs */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {data.villagePresets.map((preset) => {
                    const active = preset.id === activePreset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setSelectedPresetId(preset.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0F2540] text-white shadow-xs'
                            : 'bg-[#F8F7F4] text-slate-600 hover:bg-slate-200/70'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <VillagePictogram
                  groups={activePreset.items}
                  subtitle={activePreset.description}
                  roundingNote={activePreset.roundingNote}
                  compact
                />
              </div>
            </div>
          </div>

          {/* 7-Domain Quick Navigation Cards */}
          <div className="mt-10 pt-8 border-t border-white/15">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-3">
              7つのテーマから世界を旅する
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="group flex items-center gap-2.5 p-3 rounded-xl bg-white/8 hover:bg-white text-white hover:text-[#0F2540] border border-white/15 transition-all"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 group-hover:bg-[#0891B2]/15 text-[#38BDF8] group-hover:text-[#0891B2] shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold opacity-70">{item.num}</div>
                      <div className="text-sm font-bold truncate">{item.label}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
