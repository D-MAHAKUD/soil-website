export interface ClassificationResult {
  soilType: string;
  explanation: string;
  recommendedCrops: string[];
  confidence: number;
  fertilizers: string[];
  npk: { n: number; p: number; k: number };
  characteristics: string[];
}

export type SupportedLanguage = 'English' | 'Hindi' | 'Odia';
