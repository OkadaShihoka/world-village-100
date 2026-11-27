import { Wifi, Sparkles, Languages, ShieldAlert } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  CartesianGrid,
  Legend,
} from 'recharts';
import type { WorldVillageDataset } from '../types/data';
import { SectionHeader } from './SectionHeader';
import { VillagePictogram } from './VillagePictogram';
import { SourceFooter } from './SourceFooter';
import { StatCard } from './StatCard';

interface DomainPart2Props {
  domains: WorldVillageDataset['domains'];
}

export function DomainSectionsPart2({ domains }: DomainPart2Props) {
  const { information, religion, language } = domains;

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* ==================== 05. INFORMATION ==================== */}
      <section aria-labelledby="information">
        <SectionHeader
          id="information"
          number="05"
          title="情報 — つながる74人とオフラインの26人"
          subtitle="2025年、世界のインターネット利用者は約60億人（約74%）に達しました。しかし低所得国では利用者が約23%にとどまり、5G電波のカバー率でも大きなデジタル格差が続いています。"
          icon={<Wifi className="w-6 h-6" />}
          accentColor="#16A34A"
          badgeText="ITU Facts and Figures 2025 / 世界銀行 WDI"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {information.cards.map((c) => (
            <StatCard key={c.id} card={c} accentColor="#16A34A" />
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 mt-6">
          {/* Internet Pictogram */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                インターネット利用者の100人ピクトグラム（2025年）
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                100人中74人（約60億人）がオンライン、26人（約22億人）がオフラインです
              </p>
              <VillagePictogram
                groups={information.internetBreakdown.map((i) => ({
                  label: i.label,
                  count: i.per100 ?? 0,
                  percentage: i.percentage,
                  color: i.color,
                }))}
              />
            </div>
            <SourceFooter citation={information.internetCitation} />
          </div>

          {/* Digital Divide Comparison Chart */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                高所得国 vs 低所得国：デジタル格差（2025年）
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                ネット利用・携帯電話所有（10歳以上）・5Gカバー率の比較
              </p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={information.divideMetrics}
                    margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6E2D8" />
                    <XAxis
                      dataKey="metric"
                      tick={{ fontSize: 11, fontWeight: 600, fill: '#0F2540' }}
                      interval={0}
                    />
                    <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip
                      formatter={(value: number, name: string) => [`${value}%`, name]}
                      contentStyle={{ borderRadius: 10, fontSize: 12 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="highIncomePct" name="高所得国" fill="#0F2540" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="worldPct" name="世界平均" fill="#0891B2" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="lowIncomePct" name="低所得国" fill="#EA580C" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                ※携帯電話所有率の高所得国値はITU報告の「95%超（95%+）」を下限値95%として図示しています。分母は10歳以上人口です。
              </p>
            </div>
            <SourceFooter citation={information.cards[1].citation} />
          </div>
        </div>
      </section>

      {/* ==================== 06. RELIGION ==================== */}
      <section aria-labelledby="religion">
        <SectionHeader
          id="religion"
          number="06"
          title="宗教 — 信仰と無宗教の多様性（2020年推計）"
          subtitle="Pew Research Centerが2025年6月に公表した最新のグローバル調査（推計対象年：2020年）では、キリスト教が最大、イスラム教が最も急速に増加し、特定の宗教を持たない「無宗教」も約24人に達しています。"
          icon={<Sparkles className="w-6 h-6" />}
          accentColor="#6366F1"
          badgeText="推計対象年: 2020年（2025年6月公表）"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* 100-person Religion Pictogram */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-lg font-extrabold text-[#0F2540]">
                  世界の宗教構成（100人の村）
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">
                  推計対象年：2020年
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                2020年世界総人口（約78.9億人）を基準とした構成比
              </p>

              <VillagePictogram
                groups={religion.groups.map((g) => ({
                  label: g.label,
                  count: g.per100 ?? 0,
                  percentage: g.percentage,
                  color: g.color,
                }))}
                roundingNote="※ユダヤ教は0.2%（約1,480万人・100人換算で0.2人）のため、整数ベースの100人ピクトグラムでは0人表示となります（29+26+24+15+4+2+0=100人）。"
              />
            </div>
            <SourceFooter citation={religion.citation} />
          </div>

          {/* Donut + List */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                宗教・無宗教別の人口規模と割合
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                信仰を持つ人75.8%・無宗教24.2%（2020年推計）
              </p>
              <div className="grid sm:grid-cols-2 gap-4 items-center">
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={religion.groups}
                        dataKey="percentage"
                        nameKey="label"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={84}
                        paddingAngle={2}
                      >
                        {religion.groups.map((g) => (
                          <Cell key={g.id} fill={g.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number, _n, p) => [
                          `${value}%（${p.payload.rawDisplay} / ${p.payload.per100Exact}人）`,
                          p.payload.label,
                        ]}
                        contentStyle={{ borderRadius: 10, fontSize: 12 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2">
                  {religion.groups.map((g) => (
                    <div
                      key={g.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F8F7F4] border border-[#E6E2D8]/80"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: g.color }} />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0F2540] truncate">{g.label}</div>
                          <div className="text-[10px] text-slate-500 truncate">{g.rawDisplay}</div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-extrabold tabular-nums text-[#0F2540]">
                          {g.per100Exact}人
                        </div>
                        <div className="text-[10px] tabular-nums text-slate-500">{g.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <SourceFooter citation={religion.citation} />
          </div>
        </div>
      </section>

      {/* ==================== 07. LANGUAGE ==================== */}
      <section aria-labelledby="language">
        <SectionHeader
          id="language"
          number="07"
          title="言語 — 母語（L1）と第二言語（L2）の違い"
          subtitle="第二言語との重複を除いた「母語（第一言語・L1）」で見ると、最も多いのは中国語（官話）で約12人、日本語は約2人です。一方、第二言語を含めると英語が逆転して世界最多となります。"
          icon={<Languages className="w-6 h-6" />}
          accentColor="#E11D48"
          badgeText="CIA World Factbook（パブリックドメイン）"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Native Languages (L1) Horizontal Bar */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                世界の主要な母語（L1）構成比と100人換算
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                第一言語（L1）のみの割合（2018年推計）。上位11言語で約44.5人、残りの約55.5人は数千の多様な言語を母語としています。
              </p>

              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={language.nativeLanguages.filter((l) => l.id !== 'other_lang')}
                    layout="vertical"
                    margin={{ top: 4, right: 30, left: 16, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E6E2D8" />
                    <XAxis type="number" domain={[0, 14]} unit="%" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis
                      type="category"
                      dataKey="label"
                      width={122}
                      tick={{ fontSize: 11, fontWeight: 600, fill: '#0F2540' }}
                    />
                    <Tooltip
                      formatter={(value: number, _n, p) => [
                        `${value}%（村で${p.payload.per100}人 / 正確には${p.payload.per100Exact}人）`,
                        '母語(L1)比率',
                      ]}
                      contentStyle={{ borderRadius: 10, fontSize: 12 }}
                    />
                    <Bar dataKey="percentage" radius={[0, 8, 8, 0]} barSize={18}>
                      {language.nativeLanguages
                        .filter((l) => l.id !== 'other_lang')
                        .map((item) => (
                          <Cell key={item.id} fill={item.color} />
                        ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 p-3 rounded-xl bg-[#F8F7F4] border border-[#E6E2D8] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#0F2540]">その他の数千の言語（L1合計）</span>
                <span className="tabular-nums font-extrabold text-[#0891B2]">55.5%（100人の村で56人）</span>
              </div>
              <p className="text-[11px] text-slate-500 bg-amber-50/70 border border-amber-200/80 rounded-lg px-3 py-2 mt-3">
                {language.nativeRoundingNote}
              </p>
            </div>
            <SourceFooter citation={language.nativeCitation} />
          </div>

          {/* L1 vs L1+L2 Difference & License Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                  母語（L1）と総話者（L1＋L2）の違い
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  英語は母語では3位（5.1%）ですが、第二言語話者を含めると世界1位（18.8%）になります
                </p>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={language.l1VsTotalComparison}
                      margin={{ top: 8, right: 16, left: 0, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6E2D8" />
                      <XAxis dataKey="language" tick={{ fontSize: 11, fontWeight: 600, fill: '#0F2540' }} />
                      <YAxis domain={[0, 22]} unit="%" tick={{ fontSize: 11, fill: '#475569' }} />
                      <Tooltip
                        formatter={(value: number, name: string) => [`${value}%`, name]}
                        contentStyle={{ borderRadius: 10, fontSize: 12 }}
                      />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="l1Pct" name="母語のみ（L1・2018年）" fill="#0F2540" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="totalPct" name="総話者（L1+L2・2022年）" fill="#0891B2" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <SourceFooter citation={language.l1VsTotalCitation} />
            </div>

            {/* Ethnologue License Transparency Card */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-700">
                <ShieldAlert className="w-4 h-4 text-[#EA580C]" />
                <span>データライセンス・未掲載に関する明記</span>
              </div>
              {language.cards.map((c) => (
                <StatCard key={c.id} card={c} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
