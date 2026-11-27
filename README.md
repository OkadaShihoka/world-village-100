# もし世界が100人の村だったら — 最新データダッシュボード

82億人を超える世界の「今」を、国連・世界銀行・WHO・UNESCO・ITU・Pew Research Centerなどの最新公式統計にもとづいて「100人の村」に換算し、7つの分野から直感的に理解できる日本語インタラクティブ・データダッシュボードです。

閲覧者自身の生活環境を入力し、世界の100人の村で同じ条件に当てはまる人の割合や違いを比較できるシミュレーターも搭載しています。

---

## 主な機能・構成

1. **トップ画面（インタラクティブ100人の村ビュー）**
   - タイトル「もし世界が100人の村だったら」、サブタイトル「最新データで見る、世界の今」、データ基準日を提示
   - 地域・所得・飲料水・インターネット・宗教の5視点で切り替わる100人ピクトグラム
   - 7分野へのナビゲーションと出典台帳モーダル
2. **7つの統計分野**
   - **① 人口**: 6地域別人口構成（合計100人調整）・男女比・年齢3区分（UN WPP 2024 / 世界銀行 WDI）
   - **② 所得**: 所得水準4区分・国際貧困ライン（2021年PPP `$3.00` / `$4.20` / `$8.30`）・【別枠】1人当たりGDPや1日当たり平均所得（平均値は人数換算せず表示）
   - **③ 健康**: 安全な飲料水・衛生設備・乳幼児予防接種率（分母：生後12〜23か月児明記）・【別枠】平均寿命
   - **④ 教育**: 成人識字率（15歳以上）・若年識字率（15〜24歳）・不就学児童/若者（2億7,300万人）・低所得国と高所得国の格差
   - **⑤ 情報**: インターネット利用者・携帯電話所有率（10歳以上）・5G人口カバー率・所得階層別デジタル格差
   - **⑥ 宗教**: 7区分（キリスト教・イスラム教・無宗教・ヒンドゥー教・仏教・その他の宗教・ユダヤ教）。推計対象年 `2020年` を明記
   - **⑦ 言語**: 主要母語（L1）構成比と100人換算、母語（L1）と総話者（L1＋L2）の違い、Ethnologue有料データ非掲載に関するライセンス明記
3. **自分と世界を比較する機能**
   - 8項目（年齢・地域/国・1日の生活費・安全な飲み水・読み書き・インターネット・母語・宗教）をすべて任意・スキップ可で入力可能
   - **プライバシー保護**: 入力情報はReactのメモリ（`useState`）上のみで処理され、サーバー送信・データベース・Cookie・LocalStorage・SessionStorageへの保存は一切行いません。リロードまたはページを閉じると初期化されます。

---

## 技術スタック

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Recharts
- Lucide React

データおよび出典メタ情報は [src/data/worldVillageData.json](./src/data/worldVillageData.json) で一元管理し、全項目の一覧表は [DATA_CATALOG.md](./DATA_CATALOG.md) にまとめています。

---

## ローカル起動方法

```bash
# 1. 依存パッケージのインストール
npm install

# 2. 開発サーバーの起動
npm run dev

# 3. 型チェックおよび本番ビルド
npm run build

# 4. 本番ビルドのローカルプレビュー
npm run preview
```

---

## データ出典一覧

| 分野 | 主な出典機関 | 収録統計対象年 | 公式リンク |
|---|---|---|---|
| ① 人口 | 国連経済社会局（UN DESA）WPP 2024 / 世界銀行 WDI | 2024年・2025年 | https://population.un.org/wpp/ |
| ② 所得 | 世界銀行 WDI / Poverty and Inequality Platform (PIP) | 2024年・2025年 | https://pip.worldbank.org/ |
| ③ 健康 | WHO / UNICEF JMP・WUENIC / 世界銀行 WDI | 2024年（一部2025年速報） | https://data.unicef.org/resources/jmp-report-2025/ |
| ④ 教育 | UNESCO UIS / Global Education Monitoring Report | 2023年〜2024年 | https://www.unesco.org/en/literacy |
| ⑤ 情報 | 国際電気通信連合（ITU）Facts and Figures 2025 / 世界銀行 WDI | 2025年 | https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/ |
| ⑥ 宗教 | Pew Research Center（2025年6月公表） | **2020年推計** | https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ |
| ⑦ 言語 | CIA World Factbook（パブリックドメイン） / Ethnologue（参照リンクのみ） | 2018年（L1）・2022年（L1+L2） | https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers |

詳細は [DATA_CATALOG.md](./DATA_CATALOG.md) をご覧ください。

---

## データの注意事項・丸め処理・ライセンス

- **推計年と公開年の区別**: たとえばPew Research Centerの宗教報告書は2025年6月公開ですが、統計の対象年は2020年であるため「2020年推計」と明記しています。
- **丸め処理**: 四捨五入により合計が100人にならない項目（例：国連6地域の単純四捨五入合計は101人）については、最大剰余法（ハミルトン方式）による100人調整または注記を添え、小数点値と併記しています。
- **平均値の扱い**: 平均寿命・1人当たりGDP・1日当たり平均所得などの平均値は人数に換算せず、別枠カードで表示しています。
- **未取得データ・ライセンス制限**: 確認できない統計値（例：世界全体の1日当たり所得中央値）は「データ未取得」と明記し、推測値で補完していません。また、Ethnologueの有料詳細データは再配布ライセンス上の制限により本リポジトリには含めず、公式ページ（https://www.ethnologue.com/statistics/ ）へのリンクのみを掲載しています。

---

## GitHub公開・GitHub Pagesデプロイ手順と公開URL確認方法

### 1. GitHubリポジトリへプッシュ

```bash
git init
git add .
git commit -m "Initial commit: もし世界が100人の村だったら ダッシュボード"
git branch -M main
git remote add origin https://github.com/<あなたのユーザー名>/<リポジトリ名>.git
git push -u origin main
```

### 2. GitHub Pagesの設定

本リポジトリには `.github/workflows/deploy.yml` が含まれており、`vite.config.ts` も `base: './'` に設定済みです。

1. GitHub上の対象リポジトリを開き、**Settings** > **Pages** を開きます。
2. **Build and deployment** の **Source** で **GitHub Actions** を選択します。
3. `main` ブランチへのプッシュ後、**Actions** タブで「Deploy to GitHub Pages」ワークフローが完了（緑のチェック）するのを待ちます。

### 3. 公開URLの確認方法

ワークフロー完了後、以下のいずれかで公開URLを確認できます。

- リポジトリの **Settings** > **Pages** 画面上部に表示される **「Your site is live at `https://<あなたのユーザー名>.github.io/<リポジトリ名>/`」** をクリック
- または **Actions** タブ ＞ 完了した `Deploy to GitHub Pages` 実行画面内の `deploy` ジョブに表示される URL リンクをクリック
