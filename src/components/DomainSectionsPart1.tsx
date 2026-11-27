import {
  Users,
  Wallet,
  HeartPulse,
  GraduationCap,
  AlertTriangle,
  Scale,
} from 'lucide-react';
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

interface DomainPart1Props {
  domains: WorldVillageDataset['domains'];
}

export function DomainSectionsPart1({ domains }: DomainPart1Props) {
  const { population, income, health, education } = domains;

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* ==================== 01. POPULATION ==================== */}
      <section aria-labelledby="population">
        <SectionHeader
          id="population"
          number="01"
          title="人口 — 村人はどこに、どんな世代で暮らしている？"
          subtitle="世界人口は82億人を超えました。アジアに約6割が暮らし、アフリカは最も若い人口構成、ヨーロッパは高齢化が進むなど地域ごとに大きく姿が異なります。"
          icon={<Users className="w-6 h-6" />}
          accentColor="#0F2540"
          badgeText="UN WPP 2024 / 世界銀行 WDI"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* 100-person Regional Pictogram */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs">
            <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
              地域別人口構成（100人の村）
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              国連6地域の人口比率を合計100人に換算（2024年推計：世界総人口 81億6,197万人）
            </p>
            <VillagePictogram
              groups={population.regions.map((r) => ({
                label: r.label,
                count: r.per100 ?? 0,
                percentage: r.percentage,
                color: r.color,
              }))}
              roundingNote={population.regionsRoundingNote}
            />
            <SourceFooter citation={population.regionsCitation} />
          </div>

          {/* Regional Horizontal Bar Chart */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                地域別の実数と構成比（横棒グラフ）
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                アジアとアフリカだけで100人のうち77人（約77.5%）を占めます
              </p>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={population.regions}
                    layout="vertical"
                    margin={{ top: 4, right: 28, left: 16, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E6E2D8" />
                    <XAxis type="number" domain={[0, 65]} unit="%" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis
                      type="category"
                      dataKey="label"
                      width={110}
                      tick={{ fontSize: 12, fontWeight: 600, fill: '#0F2540' }}
                    />
                    <Tooltip
                      formatter={(value: number, _name, props) => [
                        `${value}%（${props.payload.rawDisplay} / 村で${props.payload.per100}人）`,
                        '構成比',
                      ]}
                      contentStyle={{ borderRadius: 12, borderColor: '#E6E2D8', fontSize: 12 }}
                    />
                    <Bar dataKey="percentage" radius={[0, 8, 8, 0]} barSize={24}>
                      {population.regions.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <SourceFooter citation={population.regionsCitation} />
          </div>
        </div>

        {/* Sex Ratio, Age Structure, and Total Population Card */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {/* Sex Ratio */}
          <div className="bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0F2540] mb-1">男女比（世界全体）</h3>
              <p className="text-xs text-slate-500 mb-3">100人中 男性50人・女性50人</p>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={population.sexRatio}
                      dataKey="percentage"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      innerRadius={44}
                      outerRadius={68}
                      paddingAngle={3}
                    >
                      {population.sexRatio.map((item) => (
                        <Cell key={item.id} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [`${value.toFixed(2)}%`, '割合']}
                      contentStyle={{ borderRadius: 10, fontSize: 12 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {population.sexRatio.map((s) => (
                  <div key={s.id} className="rounded-xl bg-[#F8F7F4] p-2.5 text-center border border-[#E6E2D8]/80">
                    <div className="text-xs font-bold text-slate-600">{s.label}</div>
                    <div className="text-xl font-extrabold tabular-nums text-[#0F2540]">{s.per100}人</div>
                    <div className="text-[11px] text-slate-500 tabular-nums">{s.percentage?.toFixed(2)}%</div>
                  </div>
                ))}
              </div>
            </div>
            <SourceFooter citation={population.sexRatioCitation} />
          </div>

          {/* Age Structure */}
          <div className="bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0F2540] mb-1">年齢3区分別構成</h3>
              <p className="text-xs text-slate-500 mb-3">子ども24人・生産年齢65人・高齢者10人</p>
              <div className="space-y-3 mt-4">
                {population.ageGroups.map((ag) => (
                  <div key={ag.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#0F2540]">{ag.label}</span>
                      <span className="tabular-nums font-bold text-[#0891B2]">
                        {ag.per100}人 ({ag.percentage?.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-[#F8F7F4] overflow-hidden border border-[#E6E2D8]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${ag.percentage ?? 0}%`, backgroundColor: ag.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 bg-amber-50/70 border border-amber-200/80 rounded-lg px-2.5 py-2 mt-4">
                {population.ageRoundingNote}
              </p>
            </div>
            <SourceFooter citation={population.ageGroupsCitation} />
          </div>

          {/* Total Population Card */}
          {population.cards.map((c) => (
            <StatCard key={c.id} card={c} accentColor="#0F2540" />
          ))}
        </div>
      </section>

      {/* ==================== 02. INCOME ==================== */}
      <section aria-labelledby="income">
        <SectionHeader
          id="income"
          number="02"
          title="所得 — 村の経済格差と暮らしのライン"
          subtitle="世界人口の7割超は中所得国に暮らしていますが、1日8.30ドル未満で生活する人は46人、1日3.00ドル未満の極度の貧困層も約10人存在します。平均値だけでは見えない分布を確認しましょう。"
          icon={<Wallet className="w-6 h-6" />}
          accentColor="#EA580C"
          badgeText="世界銀行 WDI / PIP (2021 PPP)"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Income Groups Donut + Breakdown */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                国の所得水準別人口構成（4区分）
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                世界銀行の1人当たりGNI分類に基づく村の住民構成（合計100人）
              </p>
              <div className="grid sm:grid-cols-2 gap-4 items-center">
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={income.incomeGroups}
                        dataKey="percentage"
                        nameKey="label"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={82}
                        paddingAngle={2}
                      >
                        {income.incomeGroups.map((g) => (
                          <Cell key={g.id} fill={g.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number, _n, p) => [
                          `${value.toFixed(2)}%（${p.payload.rawDisplay} / ${p.payload.per100}人）`,
                          p.payload.label,
                        ]}
                        contentStyle={{ borderRadius: 10, fontSize: 12 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2.5">
                  {income.incomeGroups.map((g) => (
                    <div
                      key={g.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F8F7F4] border border-[#E6E2D8]/80"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: g.color }}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0F2540] truncate">{g.label}</div>
                          <div className="text-[10px] text-slate-500 truncate">{g.sublabel}</div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-sm font-extrabold tabular-nums text-[#0F2540]">
                          {g.per100}人
                        </div>
                        <div className="text-[10px] tabular-nums text-slate-500">
                          {g.percentage?.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <SourceFooter citation={income.incomeGroupsCitation} />
          </div>

          {/* Poverty Lines / Daily Consumption Brackets */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                1日の生活費・貧困ライン別人口（2021年PPP基準）
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                購買力平価（PPP）調整後の1日当たり所得・消費水準で100人を分類
              </p>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={income.povertyBrackets}
                    layout="vertical"
                    margin={{ top: 4, right: 28, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E6E2D8" />
                    <XAxis type="number" domain={[0, 60]} unit="%" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis
                      type="category"
                      dataKey="label"
                      width={155}
                      tick={{ fontSize: 11, fontWeight: 600, fill: '#0F2540' }}
                    />
                    <Tooltip
                      formatter={(value: number, _n, p) => [
                        `${value.toFixed(2)}%（${p.payload.rawDisplay} / ${p.payload.per100}人）`,
                        '割合',
                      ]}
                      contentStyle={{ borderRadius: 10, fontSize: 12 }}
                    />
                    <Bar dataKey="percentage" radius={[0, 8, 8, 0]} barSize={24}>
                      {income.povertyBrackets.map((b) => (
                        <Cell key={b.id} fill={b.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Cumulative Poverty Badges */}
              <div className="grid grid-cols-3 gap-2 mt-3">
                {income.cumulativePoverty.map((cp) => (
                  <div key={cp.id} className="rounded-xl bg-[#F8F7F4] p-2.5 border border-[#E6E2D8]">
                    <div className="text-[10px] font-semibold text-slate-500 leading-tight">{cp.label}</div>
                    <div className="text-lg font-extrabold tabular-nums text-[#0F2540] mt-1">
                      {cp.per100}人
                      <span className="text-[11px] font-normal text-slate-500 ml-1">
                        ({cp.percentage?.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <SourceFooter citation={income.povertyBracketsCitation} />
          </div>
        </div>

        {/* Poverty Highlight Cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {income.cards.map((c) => (
            <StatCard key={c.id} card={c} accentColor="#EA580C" />
          ))}
        </div>

        {/* Separate Box for Averages (NOT converted to people out of 100!) */}
        <div className="mt-6 rounded-2xl bg-amber-50/60 border border-amber-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Scale className="w-5 h-5 text-amber-700" />
            <h3 className="text-base sm:text-lg font-extrabold text-[#0F2540]">
              【別枠】1人当たりGDP・平均所得などの平均値指標（100人換算対象外）
            </h3>
            <span className="text-xs font-semibold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full">
              平均値は人数に変換しません
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {income.averages.map((avg) => (
              <StatCard key={avg.id} card={avg} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 03. HEALTH ==================== */}
      <section aria-labelledby="health">
        <SectionHeader
          id="health"
          number="03"
          title="健康 — 水・衛生・ワクチンと命の長さ"
          subtitle="安全な飲み水や衛生的なトイレは健康の土台です。また、乳幼児期の予防接種率には「生後12〜23か月児」という明確な対象年齢があり、平均寿命は人数換算せずに別枠で示します。"
          icon={<HeartPulse className="w-6 h-6" />}
          accentColor="#0891B2"
          badgeText="WHO / UNICEF JMP・WUENIC"
        />

        {/* Water & Sanitation Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {health.waterSanitationCards.map((c) => (
            <StatCard key={c.id} card={c} accentColor="#0891B2" />
          ))}
        </div>

        {/* Visual Pictogram for Water + Sanitation + Immunization & Life Expectancy */}
        <div className="grid lg:grid-cols-12 gap-6 mt-6">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs">
            <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
              安全な飲み水 vs 衛生設備の100人比較
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              安全な飲料水は74人、安全管理された衛生設備は58人にとどまります（2024年）
            </p>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="text-[#0F2540]">安全に管理された飲料水（WHO/UNICEF JMP 2024）</span>
                  <span className="text-[#0891B2] tabular-nums">74人 / 100人（73.7%）</span>
                </div>
                <VillagePictogram
                  groups={health.waterBreakdown.map((w) => ({
                    label: w.label,
                    count: w.per100 ?? 0,
                    percentage: w.percentage,
                    color: w.color,
                  }))}
                  compact
                />
              </div>

              <div className="pt-4 border-t border-[#E6E2D8]">
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-[#0F2540]">衛生設備（トイレ）の段階別内訳（2024年）</span>
                  <span className="text-[#16A34A] tabular-nums">安全管理 58人 / 基礎的以上 82人</span>
                </div>
                <div className="h-6 w-full rounded-full overflow-hidden flex border border-[#E6E2D8]">
                  {health.sanitationBreakdown.map((s) => (
                    <div
                      key={s.id}
                      style={{ width: `${s.percentage}%`, backgroundColor: s.color }}
                      title={`${s.label}: ${s.percentage}%`}
                      className="h-full flex items-center justify-center text-[10px] font-bold text-white"
                    >
                      {s.per100}人
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-2.5 text-xs text-slate-600">
                  {health.sanitationBreakdown.map((s) => (
                    <span key={s.id} className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                      <span>{s.label}: <strong className="tabular-nums">{s.percentage?.toFixed(1)}%</strong></span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <SourceFooter citation={health.waterSanitationCards[0].citation} />
          </div>

          {/* Immunization & Life Expectancy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              {health.immunizationCards.map((c) => (
                <StatCard key={c.id} card={c} accentColor="#16A34A" />
              ))}
            </div>
            <div className="rounded-2xl bg-amber-50/60 border border-amber-200 p-4 sm:p-5">
              <div className="text-xs font-bold text-amber-800 mb-2">
                【別枠】平均寿命（出生時平均余命・人数換算対象外）
              </div>
              {health.averages.map((avg) => (
                <StatCard key={avg.id} card={avg} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 04. EDUCATION ==================== */}
      <section aria-labelledby="education">
        <SectionHeader
          id="education"
          number="04"
          title="教育 — 読み書きの力と学校に通えない子どもたち"
          subtitle="成人の識字率は88%近くまで上昇しましたが、約7億3,900万人の大人が読み書きできず、2億7,300万人の子ども・若者が学校に通えていません。"
          icon={<GraduationCap className="w-6 h-6" />}
          accentColor="#16A34A"
          badgeText="UNESCO UIS / GEM Report"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {education.cards.map((c) => (
            <StatCard key={c.id} card={c} accentColor="#16A34A" />
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 mt-6">
          {/* Out of school by level */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F2540] mb-1">
                学校段階別の不就学率（各段階の学齢人口あたり）
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                年齢が上がるほど不就学率が高まり、後期中等（高校相当）では100人中約31人が通えていません
              </p>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={education.outOfSchoolByLevel}
                    layout="vertical"
                    margin={{ top: 4, right: 28, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E6E2D8" />
                    <XAxis type="number" domain={[0, 40]} unit="%" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis
                      type="category"
                      dataKey="label"
                      width={130}
                      tick={{ fontSize: 12, fontWeight: 600, fill: '#0F2540' }}
                    />
                    <Tooltip
                      formatter={(value: number, _n, p) => [
                        `約${value}%（${p.payload.sublabel}）`,
                        '不就学率',
                      ]}
                      contentStyle={{ borderRadius: 10, fontSize: 12 }}
                    />
                    <Bar dataKey="percentage" radius={[0, 8, 8, 0]} barSize={26}>
                      {education.outOfSchoolByLevel.map((item) => (
                        <Cell key={item.id} fill={item.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <SourceFooter citation={education.outOfSchoolCitation} />
          </div>

          {/* Education Income Disparity Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-[#EA580C]" />
                <h3 className="text-lg font-extrabold text-[#0F2540]">教育機会の地域・所得格差</h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                低所得国と高所得国では、学校に通えない子どもの割合に12倍の開きがあります
              </p>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: '不就学率（全学齢）', 低所得国: 36, 高所得国: 3 },
                      { name: '成人識字率（参考）', 低所得国: 69, 高所得国: 95 },
                    ]}
                    margin={{ top: 8, right: 16, left: 0, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6E2D8" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#0F2540', fontWeight: 600 }} />
                    <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="低所得国" fill="#EA580C" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="高所得国" fill="#0F2540" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                ※成人識字率の低所得側「69%」はサハラ以南アフリカ地域平均（UNESCO UIS）、高所得側「95%」は東アジア・欧米等の水準（95%超）。
              </p>
            </div>
            <SourceFooter citation={education.cards[2].citation} compact />
          </div>
        </div>
      </section>
    </div>
  );
}
