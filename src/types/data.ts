export type EstimateType = '推計値' | '実測値・調査集計' | 'モデル推計' | '未取得';

export type DomainId =
  | 'population'
  | 'income'
  | 'health'
  | 'education'
  | 'information'
  | 'religion'
  | 'language';

export interface SourceCitation {
  sourceOrg: string;
  sourceUrl: string;
  dataYear: string;
  publishedYear?: string;
  denominator: string;
  estimateType: EstimateType;
  methodology: string;
  notes: string;
}

export interface StatCategoryItem {
  id: string;
  label: string;
  sublabel?: string;
  rawValue: number | null;
  rawDisplay: string;
  percentage: number | null;
  per100: number | null;
  per100Exact?: number | null;
  color: string;
}

export interface StatCardData {
  id: string;
  title: string;
  headlineValue: string;
  headlineUnit?: string;
  per100Display: string | null;
  isAverageNotPer100?: boolean;
  isUnavailable?: boolean;
  summary: string;
  citation: SourceCitation;
}

export interface VillagePresetView {
  id: string;
  label: string;
  description: string;
  dataYear: string;
  sourceOrg: string;
  items: {
    label: string;
    count: number;
    percentage: number;
    color: string;
  }[];
  roundingNote?: string;
}

export interface WorldVillageDataset {
  meta: {
    title: string;
    subtitle: string;
    referenceDate: string;
    dataYearRange: string;
    worldPopulation2024: number;
    worldPopulation2025: number;
    roundingPolicy: string;
    licensingPolicy: string;
  };
  heroHighlights: {
    id: string;
    label: string;
    value: string;
    subtext: string;
    color: string;
  }[];
  villagePresets: VillagePresetView[];
  domains: {
    population: {
      regions: StatCategoryItem[];
      regionsCitation: SourceCitation;
      regionsRoundingNote: string;
      sexRatio: StatCategoryItem[];
      sexRatioCitation: SourceCitation;
      ageGroups: StatCategoryItem[];
      ageGroupsCitation: SourceCitation;
      ageRoundingNote: string;
      cards: StatCardData[];
    };
    income: {
      incomeGroups: StatCategoryItem[];
      incomeGroupsCitation: SourceCitation;
      povertyBrackets: StatCategoryItem[];
      povertyBracketsCitation: SourceCitation;
      cumulativePoverty: StatCategoryItem[];
      cards: StatCardData[];
      averages: StatCardData[];
    };
    health: {
      waterSanitationCards: StatCardData[];
      waterBreakdown: StatCategoryItem[];
      sanitationBreakdown: StatCategoryItem[];
      immunizationCards: StatCardData[];
      averages: StatCardData[];
    };
    education: {
      cards: StatCardData[];
      outOfSchoolByLevel: StatCategoryItem[];
      outOfSchoolCitation: SourceCitation;
      disparityComparison: {
        label: string;
        lowIncomePct: number;
        highIncomePct: number;
      }[];
    };
    information: {
      cards: StatCardData[];
      internetBreakdown: StatCategoryItem[];
      internetCitation: SourceCitation;
      divideMetrics: {
        metric: string;
        worldPct: number;
        highIncomePct: number;
        lowIncomePct: number;
        denominator: string;
      }[];
    };
    religion: {
      groups: StatCategoryItem[];
      citation: SourceCitation;
      cards: StatCardData[];
    };
    language: {
      nativeLanguages: StatCategoryItem[];
      nativeCitation: SourceCitation;
      nativeRoundingNote: string;
      l1VsTotalComparison: {
        language: string;
        l1Pct: number;
        totalPct: number;
        l1Per100: number;
        totalPer100: number;
      }[];
      l1VsTotalCitation: SourceCitation;
      cards: StatCardData[];
    };
  };
}
