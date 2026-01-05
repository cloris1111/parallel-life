
export enum SimulationStep {
  INTRO = 'INTRO',
  INPUT_ARCHIVE = 'INPUT_ARCHIVE',
  TIMELINE_REVIEW = 'TIMELINE_REVIEW',
  PARALLEL_RESULT = 'PARALLEL_RESULT'
}

export interface UserProfile {
  birthDate: string;
  birthTime: string;
  isLunar: boolean;
  birthPlace: string;
  regretYear: string;
  regretPlace: string; // 当时所在地
  regretDescription: string;
  gender: 'male' | 'female';
  baziString?: string; // 精准排盘结果
}

export interface OriginalReviewData {
  baziAnalysis: {
    pillars: string;
    personality: string;
    luckStatus: string;
  };
  macroHistory: string;
  reviewText: string;
}

export interface ParallelResultData {
  identity: string;
  assetValue: string;
  emotionStatus: string;
  healthValue: number;
  aiComment: string;
  detailedPath: string;
}
