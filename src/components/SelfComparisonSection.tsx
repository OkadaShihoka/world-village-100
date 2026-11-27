import { useMemo, useState } from 'react';
import {
  ShieldCheck,
  RotateCcw,
  UserCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import type { WorldVillageDataset } from '../types/data';
import { VillagePictogram } from './VillagePictogram';

interface SelfComparisonSectionProps {
  data: WorldVillageDataset;
}

type AgeBracket = '' | '0-14' | '15-24' | '25-64' | '65+';
type RegionId = '' | 'asia' | 'africa' | 'europe' | 'lac' | 'na' | 'oceania';
type SpendBracket = '' | 'under_3' | '3_to_420' | '420_to_830' | '830_to_2161' | 'over_2161';
type YesNo = '' | 'yes' | 'no';
type LangId =
  | ''
  | 'jpn'
  | 'cmn'
  | 'spa'
  | 'eng'
  | 'ara'
  | 'hin'
  | 'ben'
  | 'por'
  | 'rus'
  | 'pnb'
  | 'jav'
  | 'other_lang';
type ReligionId =
  | ''
  | 'christian'
  | 'muslim'
  | 'unaffiliated'
  | 'hindu'
  | 'buddhist'
  | 'other_religion'
  | 'jewish';

interface UserProfileState {
  ageBracket: AgeBracket;
  region: RegionId;
  countryNote: string;
  spendBracket: SpendBracket;
  safeWater: YesNo;
  literacy: YesNo;
  internet: YesNo;
  nativeLanguage: LangId;
  religion: ReligionId;
}

const INITIAL_STATE: UserProfileState = {
  ageBracket: '',
  region: '',
  countryNote: '',
  spendBracket: '',
  safeWater: '',
  literacy: '',
  internet: '',
  nativeLanguage: '',
  religion: '',
};

interface ComparisonResultItem {
  key: string;
  category: string;
  yourValue: string;
  worldStat: string;
  sameIn100: string;
  samePct: number;
  differenceSummary: string;
  color: string;
}

export function SelfComparisonSection({ data }: SelfComparisonSectionProps) {
  // メモリ上のみ（useState）で保持。localStorage / sessionStorage / Cookie / サーバー送信は一切行わない。
  const [form, setForm] = useState<UserProfileState>(INITIAL_STATE);
  const [selectedPictogramKey, setSelectedPictogramKey] = useState<string | null>(null);

  const answeredCount = useMemo(() => {
    let count = 0;
    if (form.ageBracket) count++;
    if (form.region) count++;
    if (form.spendBracket) count++;
    if (form.safeWater) count++;
    if (form.literacy) count++;
    if (form.internet) count++;
    if (form.nativeLanguage) count++;
    if (form.religion) count++;
    return count;
  }, [form]);

  const results = useMemo<ComparisonResultItem[]>(() => {
    const items: ComparisonResultItem[] = [];
    const { domains } = data;

    // 1. 年齢
    if (form.ageBracket) {
      if (form.ageBracket === '0-14') {
        items.push({
          key: 'age',
          category: '年齢層',
          yourValue: '0〜14歳',
          worldStat: '世界人口の 24.4%（2025年）',
          sameIn100: '100人中 約24人',
          samePct: 24.41,
          differenceSummary:
            '世界の子ども世代（0〜14歳）は約4人に1人。特にアフリカでは人口の約40%がこの世代である一方、先進国では少子化が進んでいます。',
          color: '#16A34A',
        });
      } else if (form.ageBracket === '15-24') {
        items.push({
          key: 'age',
          category: '年齢層',
          yourValue: '15〜24歳（若年・生産年齢）',
          worldStat: '15〜64歳が世界人口の 65.2%（2025年）',
          sameIn100: '15〜64歳枠で 約65人',
          samePct: 65.19,
          differenceSummary:
            '生産年齢人口（15〜64歳）は村の約65人を占めます。15〜24歳の若年識字率は世界全体で93.1%に達しています。',
          color: '#0F2540',
        });
      } else if (form.ageBracket === '25-64') {
        items.push({
          key: 'age',
          category: '年齢層',
          yourValue: '25〜64歳（生産年齢）',
          worldStat: '15〜64歳が世界人口の 65.2%（2025年）',
          sameIn100: '15〜64歳枠で 約65人',
          samePct: 65.19,
          differenceSummary:
            '15〜64歳の生産年齢人口は村の65人を占める最大のボリューム層です。世界の平均寿命（73.5歳）に向けて社会を支える世代に属しています。',
          color: '#0F2540',
        });
      } else {
        items.push({
          key: 'age',
          category: '年齢層',
          yourValue: '65歳以上',
          worldStat: '世界人口の 10.4%（2025年）',
          sameIn100: '100人中 約10人',
          samePct: 10.4,
          differenceSummary:
            '世界全体では65歳以上は100人中わずか10人程度です。欧州（約21〜22%）や日本など高齢化が進む地域と比べると、世界はまだ比較的若い構成です。',
          color: '#EA580C',
        });
      }
    }

    // 2. 地域・国
    if (form.region) {
      const reg = domains.population.regions.find((r) => r.id === form.region);
      if (reg) {
        const countrySuffix = form.countryNote.trim() ? `（${form.countryNote.trim()}）` : '';
        items.push({
          key: 'region',
          category: '住んでいる地域',
          yourValue: `${reg.label}${countrySuffix}`,
          worldStat: `${reg.label}: ${reg.percentage}%（${reg.rawDisplay}・2024年）`,
          sameIn100: `100人中 ${reg.per100}人`,
          samePct: reg.percentage ?? 0,
          differenceSummary:
            reg.id === 'asia'
              ? '世界最大の人口地域であり、100人の村の過半数（59人）がアジアで暮らしています。'
              : reg.id === 'africa'
                ? '世界で最も人口増加が速い地域で、100人中約18〜19人がアフリカに暮らしています。'
                : reg.id === 'oceania'
                  ? 'オセアニアは6地域の中で最も人口規模が小さく、100人の村ではわずか1人です。'
                  : `${reg.label}で暮らす人は100人の村の中で${reg.per100}人（${reg.percentage}%）です。世界の約6割がアジア、約2割がアフリカに集中しています。`,
          color: reg.color,
        });
      }
    }

    // 3. 1日の生活費
    if (form.spendBracket) {
      const map: Record<
        Exclude<SpendBracket, ''>,
        { label: string; world: string; per100: number; pct: number; note: string; color: string }
      > = {
        under_3: {
          label: '1日 $3.00未満（約450円未満目安）',
          world: '極度の貧困ライン（2021 PPP $3.00未満）: 10.1%（2024年）',
          per100: 10,
          pct: 10.12,
          note: '世界銀行が定める極度の貧困ライン（1日$3.00未満・2021年PPP）に該当し、世界で約8億2,430万人（100人中10人）と同じ水準です。',
          color: '#DC2626',
        },
        '3_to_420': {
          label: '1日 $3.00〜$4.20未満（約450〜630円目安）',
          world: '$3.00〜$4.20未満の層: 8.1%（$4.20未満の累積18.2%・2024年）',
          per100: 8,
          pct: 8.09,
          note: '極度の貧困ラインは上回るものの、低中所得国の貧困基準（$4.20/日）未満であり、世界で下位約18%の厳しい経済水準に含まれます。',
          color: '#EA580C',
        },
        '420_to_830': {
          label: '1日 $4.20〜$8.30未満（約630〜1,245円目安）',
          world: '$4.20〜$8.30未満の層: 28.0%（$8.30未満の累積46.2%・2024年）',
          per100: 28,
          pct: 27.95,
          note: '世界で非常に厚い層（28人）ですが、世界人口の約46%が1日$8.30未満で暮らしている現状の中間に位置します。',
          color: '#F59E0B',
        },
        '830_to_2161': {
          label: '1日 $8.30〜$21.60未満（約1,245〜3,240円目安）',
          world: '$8.30以上全体が 53.8%（世界平均は $21.61/日・2024年）',
          per100: 54,
          pct: 53.84,
          note: '世界人口の半数近く（46.2%）が$8.30/日未満で暮らす中、それを上回る生活水準（$8.30以上は村で54人）に属しています。',
          color: '#0891B2',
        },
        over_2161: {
          label: '1日 $21.60以上（約3,240円以上目安）',
          world: '世界平均 $21.61/日を上回る層（$8.30以上全体で53.8%・2024年）',
          per100: 54,
          pct: 53.84,
          note: '世界の1人1日当たり平均所得・消費（US$21.61 / 2021年PPP）以上です。1日$8.30以上で暮らす54人の中でも、より余裕のある上位層に含まれます。',
          color: '#0F2540',
        },
      };
      const m = map[form.spendBracket];
      items.push({
        key: 'spend',
        category: '1日の生活費（PPP参考比較）',
        yourValue: m.label,
        worldStat: m.world,
        sameIn100:
          form.spendBracket === '830_to_2161' || form.spendBracket === 'over_2161'
            ? '$8.30以上の層 約54人'
            : `100人中 約${m.per100}人`,
        samePct: m.pct,
        differenceSummary: m.note,
        color: m.color,
      });
    }

    // 4. 安全な飲み水
    if (form.safeWater) {
      const yes = form.safeWater === 'yes';
      items.push({
        key: 'water',
        category: '安全な飲み水',
        yourValue: yes ? '利用できる' : '利用できない',
        worldStat: '安全に管理された飲料水: 73.7%（2024年・WHO/UNICEF）',
        sameIn100: yes ? '100人中 約74人' : '100人中 約26人',
        samePct: yes ? 73.67 : 26.33,
        differenceSummary: yes
          ? '自宅等で安全な水をいつでも使える約74人と同じ環境です。一方、世界では約21億人（26人）が安全に管理された水を利用できていません。'
          : '世界で約21億人（100人中26人）が直面している深刻な水アクセス課題と同じ状況にあります。',
        color: yes ? '#0891B2' : '#EA580C',
      });
    }

    // 5. 読み書き
    if (form.literacy) {
      const yes = form.literacy === 'yes';
      items.push({
        key: 'literacy',
        category: '読み書き（識字）',
        yourValue: yes ? 'できる' : 'できない',
        worldStat: '15歳以上の成人識字率: 87.7%（2024年・UNESCO）',
        sameIn100: yes ? '15歳以上100人中 約88人' : '15歳以上100人中 約12人',
        samePct: yes ? 87.74 : 12.26,
        differenceSummary: yes
          ? '15歳以上の成人約88人と同じく基礎的な識字力を持っています。世界では今なお約7億3,900万人の大人が読み書きできず、その約3分の2は女性です。'
          : '15歳以上の成人のうち約12%（7億3,900万人以上）にあたる非識字層と重なります。教育機会の地域・ジェンダー格差が背景にあります。',
        color: yes ? '#16A34A' : '#EA580C',
      });
    }

    // 6. インターネット
    if (form.internet) {
      const yes = form.internet === 'yes';
      items.push({
        key: 'internet',
        category: 'インターネット利用',
        yourValue: yes ? '利用できる' : '利用できない',
        worldStat: 'インターネット利用率: 73.6%（2025年・ITU）',
        sameIn100: yes ? '100人中 約74人' : '100人中 約26人',
        samePct: yes ? 73.6 : 26.4,
        differenceSummary: yes
          ? 'オンラインでつながる約60億人（74人）の一員です。ただし低所得国では利用率が23.4%にとどまり、約22億人は依然オフラインです。'
          : '世界で約22億人（100人中26人）のオフライン層と同じ状態です。特に低所得国では約4人に3人がネットにつながっていません。',
        color: yes ? '#16A34A' : '#64748B',
      });
    }

    // 7. 母語
    if (form.nativeLanguage) {
      const lang = domains.language.nativeLanguages.find((l) => l.id === form.nativeLanguage);
      if (lang) {
        items.push({
          key: 'language',
          category: '母語（L1）',
          yourValue: lang.label,
          worldStat: `世界全体の母語比率: ${lang.percentage}%（2018年推計・CIA）`,
          sameIn100: `100人中 ${lang.per100}人（${lang.per100Exact}人）`,
          samePct: lang.percentage ?? 0,
          differenceSummary:
            lang.id === 'jpn'
              ? '日本語を母語とする人は100人の村に約2人（1.7%）。話者のほぼ全員が母語話者であるため、第二言語を含めても比率がほとんど変わらない特徴があります。'
              : lang.id === 'eng'
                ? '英語を母語（L1）とする人は村で5人（5.1%）ですが、第二言語話者を含めると19人（18.8%）へと急増します。'
                : lang.id === 'cmn'
                  ? '中国語（官話）は母語話者として世界最多で、100人の村に約12人（12.3%）います。'
                  : `${lang.label}を母語とする人は100人の村で${lang.per100}人（${lang.percentage}%）です。世界の約56人は主要11言語以外の数千の言語を母語としています。`,
          color: lang.color,
        });
      }
    }

    // 8. 宗教
    if (form.religion) {
      const rel = domains.religion.groups.find((g) => g.id === form.religion);
      if (rel) {
        items.push({
          key: 'religion',
          category: '宗教・信仰',
          yourValue: rel.label,
          worldStat: `${rel.label}: ${rel.percentage}%（2020年推計・Pew）`,
          sameIn100:
            rel.id === 'jewish'
              ? '100人中 0.2人（整数丸め0人）'
              : `100人中 ${rel.per100}人（${rel.per100Exact}人）`,
          samePct: rel.percentage ?? 0,
          differenceSummary:
            rel.id === 'unaffiliated'
              ? '特定の宗教に属さない「無宗教」は世界で約19億人（24人）に達し、キリスト教・イスラム教に次ぐ第3のグループです。'
              : rel.id === 'buddhist'
                ? '仏教徒は世界で約3億2,400万人（100人中4人）。2010〜2020年の10年間で唯一人口が減少した主要宗教でした。'
                : `${rel.label}は世界人口の${rel.percentage}%（${rel.rawDisplay}）を占めています（2020年推計・2025年6月Pew公表）。`,
          color: rel.color,
        });
      }
    }

    return items;
  }, [form, data]);

  const activeComparisonPictogram = useMemo(() => {
    const target =
      results.find((r) => r.key === selectedPictogramKey) ?? results[0] ?? null;
    if (!target) return null;
    const rounded = Math.round(target.samePct);
    return {
      item: target,
      groups: [
        {
          label: `あなたと同じ条件（${target.yourValue}）`,
          count: rounded,
          percentage: target.samePct,
          color: target.color,
        },
        {
          label: 'それ以外の村人',
          count: 100 - rounded,
          percentage: Number((100 - target.samePct).toFixed(2)),
          color: '#CBD5E1',
        },
      ],
    };
  }, [results, selectedPictogramKey]);

  return (
    <section id="compare" className="scroll-mt-24">
      <div className="rounded-3xl bg-gradient-to-br from-[#0F2540] to-[#1A3B63] text-white p-6 sm:p-10 shadow-xl">
        {/* Header & Strict Privacy Notice */}
        <div className="max-w-3xl space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2DD4BF]/15 border border-[#2DD4BF]/30 text-[#5EEAD4] text-xs font-bold">
            <UserCheck className="w-4 h-4" />
            <span>自分と世界を比較するシミュレーター</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            あなたは世界の100人の村の中で
            <br className="hidden sm:block" />
            どんな暮らしをしている？
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            下の項目から比較したいものだけを選んでください。回答したくない項目は「回答しない（スキップ）」のままでも比較できます。
          </p>

          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/10 border border-white/15 text-xs text-slate-100 leading-relaxed">
            <ShieldCheck className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-white">プライバシー保護（データ非保存）：</strong>
              入力内容はブラウザのメモリ上でのみ計算され、サーバーへの送信・データベース保存・Cookie・LocalStorage等への保存は一切行いません。ページを閉じるか再読み込みすると入力内容はすべて消去されます。
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Input Form (All Optional / Skippable) */}
          <div className="lg:col-span-6 bg-white text-[#0F2540] rounded-2xl p-5 sm:p-6 shadow-lg space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6E2D8]">
              <div>
                <h3 className="text-base font-extrabold">あなたの生活情報（すべて任意）</h3>
                <p className="text-xs text-slate-500">
                  現在 {answeredCount} / 8 項目に入力中（未入力は自動スキップ）
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_STATE);
                  setSelectedPictogramKey(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-[#E6E2D8] text-slate-600 hover:text-[#0F2540] hover:bg-[#F8F7F4] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>リセット</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* 1. 年齢 */}
              <div>
                <label htmlFor="cmp-age" className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  1. 年齢
                </label>
                <select
                  id="cmp-age"
                  value={form.ageBracket}
                  onChange={(e) => setForm({ ...form, ageBracket: e.target.value as AgeBracket })}
                  className="w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                >
                  <option value="">回答しない（スキップ）</option>
                  <option value="0-14">0〜14歳</option>
                  <option value="15-24">15〜24歳</option>
                  <option value="25-64">25〜64歳</option>
                  <option value="65+">65歳以上</option>
                </select>
              </div>

              {/* 2. 住んでいる地域・国 */}
              <div>
                <label htmlFor="cmp-region" className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  2. 住んでいる地域
                </label>
                <select
                  id="cmp-region"
                  value={form.region}
                  onChange={(e) => setForm({ ...form, region: e.target.value as RegionId })}
                  className="w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                >
                  <option value="">回答しない（スキップ）</option>
                  <option value="asia">アジア（日本など）</option>
                  <option value="africa">アフリカ</option>
                  <option value="europe">ヨーロッパ</option>
                  <option value="lac">中南米・カリブ海</option>
                  <option value="na">北米</option>
                  <option value="oceania">オセアニア</option>
                </select>
                <input
                  type="text"
                  value={form.countryNote}
                  onChange={(e) => setForm({ ...form, countryNote: e.target.value })}
                  placeholder="国名メモ（任意：例 日本）"
                  maxLength={30}
                  className="mt-1.5 w-full rounded-lg border border-[#E6E2D8] bg-white px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                />
              </div>

              {/* 3. 1日の生活費 */}
              <div className="sm:col-span-2">
                <label htmlFor="cmp-spend" className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  3. 1日の生活費（世界銀行 2021年PPP国際ドル基準の目安）
                </label>
                <select
                  id="cmp-spend"
                  value={form.spendBracket}
                  onChange={(e) => setForm({ ...form, spendBracket: e.target.value as SpendBracket })}
                  className="w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                >
                  <option value="">回答しない（スキップ）</option>
                  <option value="under_3">1日 $3.00未満（目安：約450円未満）</option>
                  <option value="3_to_420">1日 $3.00〜$4.20未満（目安：約450〜630円）</option>
                  <option value="420_to_830">1日 $4.20〜$8.30未満（目安：約630〜1,245円）</option>
                  <option value="830_to_2161">1日 $8.30〜$21.60未満（目安：約1,245〜3,240円）</option>
                  <option value="over_2161">1日 $21.60以上（目安：約3,240円以上）</option>
                </select>
                <p className="text-[10px] text-slate-500 mt-1">
                  ※国際貧困ラインは物価差を調整した購買力平価（PPP）基準です。円換算（1ドル=150円）はイメージ目安です。
                </p>
              </div>

              {/* 4. 安全な飲み水 */}
              <div>
                <span className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  4. 安全な飲み水を利用できるか
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { val: '', label: 'スキップ' },
                    { val: 'yes', label: 'はい' },
                    { val: 'no', label: 'いいえ' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setForm({ ...form, safeWater: opt.val as YesNo })}
                      className={`py-2 px-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        form.safeWater === opt.val
                          ? 'bg-[#0891B2] text-white border-[#0891B2]'
                          : 'bg-[#F8F7F4] text-slate-600 border-[#E6E2D8] hover:border-[#0891B2]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. 読み書き */}
              <div>
                <span className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  5. 読み書きができるか
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { val: '', label: 'スキップ' },
                    { val: 'yes', label: 'できる' },
                    { val: 'no', label: 'できない' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setForm({ ...form, literacy: opt.val as YesNo })}
                      className={`py-2 px-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        form.literacy === opt.val
                          ? 'bg-[#16A34A] text-white border-[#16A34A]'
                          : 'bg-[#F8F7F4] text-slate-600 border-[#E6E2D8] hover:border-[#16A34A]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 6. インターネット */}
              <div className="sm:col-span-2">
                <span className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  6. インターネットを利用できるか
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: '', label: '回答しない（スキップ）' },
                    { val: 'yes', label: '利用できる' },
                    { val: 'no', label: '利用できない' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setForm({ ...form, internet: opt.val as YesNo })}
                      className={`py-2 px-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        form.internet === opt.val
                          ? 'bg-[#0F2540] text-white border-[#0F2540]'
                          : 'bg-[#F8F7F4] text-slate-600 border-[#E6E2D8] hover:border-[#0F2540]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 7. 母語 */}
              <div>
                <label htmlFor="cmp-lang" className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  7. 母語（第一言語）
                </label>
                <select
                  id="cmp-lang"
                  value={form.nativeLanguage}
                  onChange={(e) => setForm({ ...form, nativeLanguage: e.target.value as LangId })}
                  className="w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                >
                  <option value="">回答しない（スキップ）</option>
                  {data.domains.language.nativeLanguages.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* 8. 宗教 */}
              <div>
                <label htmlFor="cmp-religion" className="block text-xs font-bold text-[#0F2540] mb-1.5">
                  8. 宗教・信仰
                </label>
                <select
                  id="cmp-religion"
                  value={form.religion}
                  onChange={(e) => setForm({ ...form, religion: e.target.value as ReligionId })}
                  className="w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                >
                  <option value="">回答しない（スキップ）</option>
                  {data.domains.religion.groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right: Live Comparison Results */}
          <div className="lg:col-span-6 space-y-5">
            {results.length === 0 ? (
              <div className="rounded-2xl bg-white/10 border border-white/20 p-8 text-center space-y-4">
                <Sparkles className="w-10 h-10 text-[#2DD4BF] mx-auto" />
                <h3 className="text-lg font-bold">左のフォームから項目を選んでみてください</h3>
                <p className="text-sm text-slate-200 leading-relaxed max-w-md mx-auto">
                  1つだけの選択でもすぐに結果が表示されます。たとえば「安全な飲み水」「インターネット」「母語」だけでも、100人の村であなたと同じ境遇の人が何人いるかを確認できます。
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ageBracket: '25-64',
                        region: 'asia',
                        countryNote: '日本',
                        spendBracket: 'over_2161',
                        safeWater: 'yes',
                        literacy: 'yes',
                        internet: 'yes',
                        nativeLanguage: 'jpn',
                        religion: 'unaffiliated',
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2DD4BF] text-[#0F2540] font-bold text-xs hover:bg-[#5EEAD4] transition-colors cursor-pointer"
                  >
                    <span>例（日本在住モデル）を試してみる</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* 100-Person Interactive Visual for Selected Comparison Item */}
                {activeComparisonPictogram && (
                  <div className="bg-white text-[#0F2540] rounded-2xl p-5 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div>
                        <span className="text-[11px] font-bold text-[#0891B2] uppercase">
                          100人の村でのあなたの位置
                        </span>
                        <h3 className="text-base font-extrabold">
                          {activeComparisonPictogram.item.category}:{' '}
                          {activeComparisonPictogram.item.yourValue}
                        </h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#0F2540] text-white tabular-nums">
                        {activeComparisonPictogram.item.sameIn100}
                      </span>
                    </div>

                    {results.length > 1 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {results.map((r) => {
                          const isCurrent = r.key === activeComparisonPictogram.item.key;
                          return (
                            <button
                              key={r.key}
                              type="button"
                              onClick={() => setSelectedPictogramKey(r.key)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#0891B2] text-white'
                                  : 'bg-[#F8F7F4] text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {r.category}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <VillagePictogram groups={activeComparisonPictogram.groups} compact />
                  </div>
                )}

                {/* Detailed Comparison Cards */}
                <div className="space-y-3">
                  {results.map((r) => (
                    <div
                      key={r.key}
                      onClick={() => setSelectedPictogramKey(r.key)}
                      className="rounded-2xl bg-white text-[#0F2540] p-4 sm:p-5 shadow-md border-l-4 cursor-pointer hover:shadow-lg transition-shadow"
                      style={{ borderLeftColor: r.color }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: r.color }} />
                          <span className="text-xs font-bold text-slate-500">{r.category}</span>
                          <span className="text-sm font-extrabold text-[#0F2540]">
                            {r.yourValue}
                          </span>
                        </div>
                        <span
                          className="px-2.5 py-0.5 rounded-full text-xs font-extrabold text-white tabular-nums"
                          style={{ backgroundColor: r.color }}
                        >
                          {r.sameIn100}（{r.samePct.toFixed(1)}%）
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-[#0891B2] mb-1.5">
                        世界の統計値: {r.worldStat}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{r.differenceSummary}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
