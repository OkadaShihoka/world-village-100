# 「もし世界が100人の村だったら」最新データ一覧・出典台帳

- **データ基準日（最終収集・照合日）**: 2026年11月27日
- **収録統計の対象年**: 2018年〜2025年（各指標の最新公開済み確定値または公式推計値を採用。公表年と統計対象年を明確に区別しています）
- **未取得・ライセンス制限の扱い**:
  - 公式統計が確認できない数値（例：世界全体の1日当たり所得中央値など）は推測で補完せず「**データ未取得**」として扱います。
  - **Ethnologue** の有料・詳細データベースは再配布ライセンス上の制限により公開・転載を行わず、言語分野の母語（L1）構成比にはパブリックドメインの **CIA World Factbook** 公開推計値を使用し、Ethnologue については公式統計ページへの参照リンクのみを掲載しています。
- **平均値の扱い**: 平均寿命・1人当たりGDP・1日当たり平均所得などの平均値は「100人中の人数」に変換せず、別枠の統計値として表示します。

---

## 1. 人口（Population）

| 指標名 | 統計値 | 対象年 | 対象人口・分母 | 100人換算 | 出典機関 | 出典URL | 算出方法 | 注意事項 |
|---|---|---|---|---|---|---|---|---|
| 世界総人口（UN基準） | 81億6,197万人（8,161,973千人） | 2024年 | 世界の総人口 | 100人（基準） | 国連経済社会局（UN DESA）WPP 2024 | https://population.un.org/wpp/ | 年央人口推計（2024年改訂版） | 2024年時点の推計値（2025年以降は中位推計予測）。 |
| アジア人口構成比 | 48億0,690万人（58.89%） | 2024年 | 2024年世界総人口 | 59人（58.9人） | UN DESA WPP 2024 | https://population.un.org/wpp/ | 地域人口 ÷ 世界総人口 × 100 | 最大剰余法により6地域合計が100人になるよう配分。 |
| アフリカ人口構成比 | 15億1,514万人（18.56%） | 2024年 | 2024年世界総人口 | 18人（18.6人） | UN DESA WPP 2024 | https://population.un.org/wpp/ | 地域人口 ÷ 世界総人口 × 100 | 単純四捨五入は19人だが6地域合計100人調整（最大剰余法）により18人表示。 |
| ヨーロッパ人口構成比 | 7億4,508万人（9.13%） | 2024年 | 2024年世界総人口 | 9人（9.1人） | UN DESA WPP 2024 | https://population.un.org/wpp/ | 地域人口 ÷ 世界総人口 × 100 | ロシア連邦全域を含む国連地域区分。 |
| 中南米・カリブ海人口構成比 | 6億6,347万人（8.13%） | 2024年 | 2024年世界総人口 | 8人（8.1人） | UN DESA WPP 2024 | https://population.un.org/wpp/ | 地域人口 ÷ 世界総人口 × 100 | メキシコ・中米・カリブ海・南米を含む。 |
| 北米人口構成比 | 3億8,530万人（4.72%） | 2024年 | 2024年世界総人口 | 5人（4.7人） | UN DESA WPP 2024 | https://population.un.org/wpp/ | 地域人口 ÷ 世界総人口 × 100 | 米国・カナダ等（UN Northern America区分）。 |
| オセアニア人口構成比 | 4,609万人（0.56%） | 2024年 | 2024年世界総人口 | 1人（0.6人） | UN DESA WPP 2024 | https://population.un.org/wpp/ | 地域人口 ÷ 世界総人口 × 100 | オーストラリア・NZ・太平洋島嶼国を含む。 |
| 男女別人口比率 | 男性 50.27% / 女性 49.73% | 2025年 | 2025年世界総人口（82.15億人） | 男性 50人 / 女性 50人 | 世界銀行 WDI（UN WPP準拠） | https://data.worldbank.org/indicator/SP.POP.TOTL.FE.ZS | `SP.POP.TOTL.FE.ZS` と補数 | 四捨五入により男女各50人。 |
| 年齢3区分別人口比率 | 0–14歳 24.41% / 15–64歳 65.19% / 65歳以上 10.40% | 2025年 | 2025年世界総人口（82.15億人） | 24人 / 65人 / 10人（計99人※） | 世界銀行 WDI（UN WPP準拠） | https://data.worldbank.org/indicator/SP.POP.0014.TO.ZS | `SP.POP.0014.TO.ZS` 等 | ※単純四捨五入の合計は99人（小数合計100.0%）。最大剰余法では0–14歳が25人。 |

---

## 2. 所得（Income）

| 指標名 | 統計値 | 対象年 | 対象人口・分母 | 100人換算 | 出典機関 | 出典URL | 算出方法 | 注意事項 |
|---|---|---|---|---|---|---|---|---|
| 所得グループ別人口（高所得国） | 14億2,374万人（17.33%） | 2025年 | 2025年世界総人口（82.15億人） | 17人 | 世界銀行 WDI | https://data.worldbank.org/indicator/SP.POP.TOTL | 1人当たりGNI $14,375超の国・地域人口 | 2025/2026年分類基準（Atlas法）。 |
| 所得グループ別人口（高中所得国） | 30億7,891万人（37.48%） | 2025年 | 2025年世界総人口 | 38人 | 世界銀行 WDI | https://data.worldbank.org/indicator/SP.POP.TOTL | 1人当たりGNI $4,636〜$14,375 | 中国・ブラジル等を含む。 |
| 所得グループ別人口（低中所得国） | 29億4,528万人（35.85%） | 2025年 | 2025年世界総人口 | 36人 | 世界銀行 WDI | https://data.worldbank.org/indicator/SP.POP.TOTL | 1人当たりGNI $1,176〜$4,635 | インド等を含む。 |
| 所得グループ別人口（低所得国） | 7億6,749万人（9.34%） | 2025年 | 2025年世界総人口 | 9人 | 世界銀行 WDI | https://data.worldbank.org/indicator/SP.POP.TOTL | 1人当たりGNI $1,175以下 | 4区分合計は17+38+36+9=100人。 |
| 極度の貧困率（1日$3.00未満） | 10.12%（8億2,430万人） | 2024年 | 2024年世界人口（81.42億人） | 10人 | 世界銀行 PIP | https://pip.worldbank.org/ | 2021年PPP基準国際貧困ライン未満の割合 | 2021年PPP改定後の新基準（旧$2.15から改定）。2025年nowcast推計は9.95%。 |
| 低中所得貧困ライン未満（1日$4.20未満） | 18.21%（14億8,279万人） | 2024年 | 2024年世界人口 | 18人 | 世界銀行 PIP | https://pip.worldbank.org/ | 2021年PPP $4.20/日未満 | 極度の貧困層を含む累積割合。 |
| 高中所得貧困ライン未満（1日$8.30未満） | 46.16%（37億5,811万人） | 2024年 | 2024年世界人口 | 46人 | 世界銀行 PIP | https://pip.worldbank.org/ | 2021年PPP $8.30/日未満 | 世界人口の約半数弱が$8.30/日未満で生活。 |
| 1人当たりGDP（名目・世界平均） | US$14,406 | 2025年 | 2025年世界人口 | 換算対象外（平均値） | 世界銀行 WDI | https://data.worldbank.org/indicator/NY.GDP.PCAP.CD | 世界名目GDP ÷ 世界総人口 | 平均値のため人数換算不可。高所得国と低所得国の格差が大きい。 |
| 1人当たりGDP（PPP・世界平均） | 25,704 国際ドル | 2025年 | 2025年世界人口 | 換算対象外（平均値） | 世界銀行 WDI | https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.CD | 購買力平価換算GDP ÷ 世界総人口 | 物価水準を調整した指標。平均値のため人数換算不可。 |
| 1日当たり平均所得・消費（2021 PPP） | US$21.61 / 日 | 2024年 | 2024年世界人口 | 換算対象外（平均値） | 世界銀行 PIP | https://pip.worldbank.org/ | 家計調査に基づく1日当たり平均 | 高所得層の数値に引き上げられる平均値。中央値は公式APIで「データ未取得」。 |

---

## 3. 健康（Health）

| 指標名 | 統計値 | 対象年 | 対象人口・分母 | 100人換算 | 出典機関 | 出典URL | 算出方法 | 注意事項 |
|---|---|---|---|---|---|---|---|---|
| 安全に管理された飲料水の利用 | 73.67%（未利用 約21億人） | 2024年 | 2024年世界総人口 | 74人（未利用26人） | WHO / UNICEF JMP（WDI掲載） | https://data.unicef.org/resources/jmp-report-2025/ | 敷地内・必要な時に利用可能・汚染のない水源 | 推計値。基礎的水供給を含めるとより高いが安全管理基準では74%。 |
| 安全に管理された衛生設備の利用 | 58.50%（未利用 約34億人） | 2024年 | 2024年世界総人口 | 58人（未利用42人） | WHO / UNICEF JMP（WDI掲載） | https://www.who.int/publications/m/item/progress-on-household-drinking-water--sanitation-and-hygiene-2000-2024--special-focus-on-inequalities | 他世帯と共有せず安全に処理される設備 | 58.495%を四捨五入すると58人。少なくとも基礎的な衛生設備（`SH.STA.BASS.ZS`）は82.16%（82人）。 |
| DTP3予防接種率（3種混合3回目） | 84.78%（2025年速報85%） | 2024年 | 生後12〜23か月児（乳幼児） | 85人（対象乳幼児100人中） | WHO / UNICEF WUENIC | https://www.who.int/news-room/fact-sheets/detail/immunization-coverage | 対象乳幼児のうち3回目接種完了割合 | 分母は全人口ではなく**12〜23か月児**。2025年対象推計も85%で横ばい。 |
| 麻しん（MCV1）予防接種率 | 84.30% | 2024年 | 生後12〜23か月児（乳幼児） | 84人（対象乳幼児100人中） | WHO / UNICEF WUENIC（WDI掲載） | https://www.who.int/news-room/fact-sheets/detail/immunization-coverage | 対象乳幼児のうち1回目接種完了割合 | 分母は**12〜23か月児**。 |
| 平均寿命（出生時平均余命） | 73.48歳 | 2024年 | 2024年出生コホート | 換算対象外（平均値） | 世界銀行 WDI / UN WPP | https://data.worldbank.org/indicator/SP.DYN.LE00.IN | 2024年の年齢別死亡率に基づく推計 | 平均値のため人数換算不可。 |

---

## 4. 教育（Education）

| 指標名 | 統計値 | 対象年 | 対象人口・分母 | 100人換算 | 出典機関 | 出典URL | 算出方法 | 注意事項 |
|---|---|---|---|---|---|---|---|---|
| 成人識字率（15歳以上） | 87.74%（非識字 約7億3,900万人） | 2024年 | 15歳以上の世界成人人口 | 88人（非識字12人） | UNESCO UIS（WDI掲載） | https://www.unesco.org/en/literacy | 15歳以上で簡単な文章を読み書きできる割合 | 分母は**15歳以上**。非識字成人の約3分の2が女性。 |
| 若年識字率（15〜24歳） | 93.11% | 2024年 | 15〜24歳の世界若年人口 | 93人（対象100人中） | UNESCO UIS（WDI掲載） | https://www.unesco.org/en/literacy | 15〜24歳の読み書き可能割合 | 分母は**15〜24歳**。 |
| 不就学児童・生徒・若者数 | 2億7,300万人 | 2024年 | 小学校・前期中等・後期中等学齢人口 | 学校段階別に算出（下記） | UNESCO GEM Report 2026 / UIS | https://www.unesco.org/en/articles/more-children-out-school-7th-year-row-up-273-million | 推計モデルに基づく不就学者数 | 2026年3月発表（対象年は2024年）。 |
| 学校段階別不就学率（小・前期中・後期中） | 小学校 約11% / 前期中等 約15% / 後期中等 約31% | 2023–2024年 | 各学校段階の学齢人口 | 11人 / 15人 / 31人（各段階100人中） | UNESCO UIS / GEM Report | https://www.unesco.org/gem-report/en/out-of-school-population-higher-previously-thought-%E2%80%93-and-rising | 不就学数 ÷ 各段階の学齢人口 | 分母が段階ごとに異なるため合算不可。低所得国では全学齢の36%、高所得国では3%が不就学。 |

---

## 5. 情報（Information）

| 指標名 | 統計値 | 対象年 | 対象人口・分母 | 100人換算 | 出典機関 | 出典URL | 算出方法 | 注意事項 |
|---|---|---|---|---|---|---|---|---|
| インターネット利用者割合 | 73.6%（約60億人、オフライン約22億人） | 2025年 | 2025年世界総人口 | 74人（未利用26人） | ITU Facts and Figures 2025 / WDI | https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/ | 過去3か月以内のネット利用割合推計 | ITU公表サマリーは約74%（四捨五入表現で74〜75%と表記）。WDI収録値は73.6%。 |
| 所得階層別ネット利用格差 | 高所得国 94.2% / 低所得国 23.4% | 2025年 | 各所得グループ総人口 | 94人 vs 23人（各100人中） | ITU / 世界銀行 WDI | https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/ | `IT.NET.USER.ZS`（HIC / LIC） | 同一地球上でも約4倍の利用格差が存在。 |
| 携帯電話所有率（10歳以上） | 世界全体 82%（高所得国95%超 / 低所得国53%） | 2025年 | 10歳以上の人口 | 82人（対象100人中） | ITU Facts and Figures 2025 | https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/ | 10歳以上で携帯電話を所有する人の割合推計 | 分母は**10歳以上**。女性は男性より所有率が約10%低い。 |
| 5Gネットワーク人口カバー率 | 世界全体 55%（高所得国84% / 低所得国4%） | 2025年 | 2025年世界総人口 | 55人（圏内人口） | ITU Facts and Figures 2025 | https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/ | 5G電波到達圏内の人口割合 | カバー率であり実際の契約・利用とは異なる。 |

---

## 6. 宗教（Religion）

| 指標名 | 統計値 | 対象年 | 対象人口・分母 | 100人換算 | 出典機関 | 出典URL | 算出方法 | 注意事項 |
|---|---|---|---|---|---|---|---|---|
| キリスト教 | 28.8%（約23億人） | 2020年推計 | 2020年世界人口（約78.9億人） | 29人（28.8人） | Pew Research Center（2025年6月公表） | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ | 201か国・地域の2,700超の国勢調査・調査統合推計 | **推計対象年は2020年**（公開年は2025年）。 |
| イスラム教 | 25.6%（約20億人） | 2020年推計 | 2020年世界人口 | 26人（25.6人） | Pew Research Center | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ | 同上 | 2010〜2020年で最も急速に増加した宗教。 |
| 無宗教（特定の宗教なし） | 24.2%（約19億人） | 2020年推計 | 2020年世界人口 | 24人（24.2人） | Pew Research Center | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ | 無神論・不可知論・特定の信仰なしを含む | 世界第3位の規模。 |
| ヒンドゥー教 | 14.9%（約12億人） | 2020年推計 | 2020年世界人口 | 15人（14.9人） | Pew Research Center | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ | 同上 | 主に南アジアに集中。 |
| 仏教 | 4.1%（約3億2,400万人） | 2020年推計 | 2020年世界人口 | 4人（4.1人） | Pew Research Center | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ | 同上 | 2010〜2020年で人口が減少した唯一の主要宗教。 |
| その他の宗教 | 2.2% | 2020年推計 | 2020年世界人口 | 2人（2.2人） | Pew Research Center | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ | 民俗宗教・シク教・道教・ジャイナ教・神道等 | 7区分合計は29+26+24+15+4+2+0=100人。 |
| ユダヤ教 | 0.2%（約1,480万人） | 2020年推計 | 2020年世界人口 | 0人（0.2人） | Pew Research Center | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ | 同上 | 100人換算では1人に満たないため0.2人と併記。 |

---

## 7. 言語（Language）

| 指標名 | 統計値 | 対象年 | 対象人口・分母 | 100人換算 | 出典機関 | 出典URL | 算出方法 | 注意事項 |
|---|---|---|---|---|---|---|---|---|
| 母語（L1）世界シェア：中国語（官話） | 12.3% | 2018年推計 | 世界総人口 | 12人（12.3人） | CIA World Factbook（パブリックドメイン） | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | 第一言語（母語・L1）のみ集計 | Ethnologue有料詳細データは再配布ライセンス制限により非掲載。 |
| 母語（L1）世界シェア：スペイン語 | 6.0% | 2018年推計 | 世界総人口 | 6人 | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | 第二言語話者を含まない。 |
| 母語（L1）世界シェア：英語 | 5.1% | 2018年推計 | 世界総人口 | 5人（5.1人） | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | 第二言語を含む総話者（2022年）は18.8%（世界1位）。 |
| 母語（L1）世界シェア：アラビア語 | 5.1% | 2018年推計 | 世界総人口 | 5人（5.1人） | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計（マクロランゲージ） | 方言を含む広義のアラビア語集計。 |
| 母語（L1）世界シェア：ヒンディー語 | 3.5% | 2018年推計 | 世界総人口 | 4人（3.5人） | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | 第二言語を含む総話者（2022年）は7.5%。 |
| 母語（L1）世界シェア：ベンガル語 | 3.3% | 2018年推計 | 世界総人口 | 3人（3.3人） | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | バングラデシュ・インド東部が中心。 |
| 母語（L1）世界シェア：ポルトガル語 | 3.0% | 2018年推計 | 世界総人口 | 3人 | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | ブラジル・ポルトガル・アフリカ諸国等。 |
| 母語（L1）世界シェア：ロシア語 | 2.1% | 2018年推計 | 世界総人口 | 2人（2.1人） | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | 東欧・中央アジア等で広域使用。 |
| 母語（L1）世界シェア：日本語 | 1.7% | 2018年推計 | 世界総人口 | 2人（1.7人） | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | 話者の大半が母語話者でありL1・総話者差が小さい。 |
| 母語（L1）世界シェア：西パンジャーブ語・ジャワ語・その他 | 西パンジャーブ語 1.3% / ジャワ語 1.1% / その他 55.5% | 2018年推計 | 世界総人口 | 1人 / 1人 / 56人 | CIA World Factbook | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers | L1のみ集計 | 全区分合計は12+6+5+5+4+3+3+2+2+1+1+56=100人。 |
| 最新版（2026年）L1詳細実数データ（Ethnologue第29版） | データ未取得（ライセンス制限により非掲載） | — | — | — | Ethnologue（参照リンクのみ） | https://www.ethnologue.com/statistics/ | 有料・商用再配布制限対象 | 再配布許諾のない有料データセットのため本アプリには収録せず公式ページリンクのみ掲載。 |
