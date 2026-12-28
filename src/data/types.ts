// TypeScript interfaces for Econometrics Study Console

export type QuestionSourceCategory =
  | 'past_exam'
  | 'prof_bank'
  | 'case_study'
  | 'textbook_core';

export const QUESTION_SOURCE_LABELS: Record<QuestionSourceCategory, string> = {
  past_exam: '历年真题',
  prof_bank: '老师题库',
  case_study: '老师案例',
  textbook_core: '教材核心',
};

export interface ChapterMeta {
  id: number;
  title: string;
  totalQuestions: number;
  totalPoints: number;
  sections: {
    id: string;
    title: string;
    questionCount: number;
    points: number;
  }[];
}

export interface EViewsTableRow {
  variable: string;
  coef: string;
  stdError: string;
  tStat: string;
  prob: string;
  highlightBlank?: boolean;
}

export interface EViewsTableData {
  title?: string;
  dependentVar: string;
  method?: string;
  sample?: string;
  includedObs: string;
  extraNote?: string;
  rows: EViewsTableRow[];
  statsLeft: [string, string][];
  statsRight: [string, string][];
}

export interface UserMasteryState {
  // Question IDs marked as memorized [✓]
  memorized: number[];
  // Starred/favorited question IDs
  starred: number[];
  // Completed homework & EViews topic IDs
  homeworkCompleted: number[];
  // Terminology memorized & starred IDs
  termMemorized: number[];
  termStarred?: number[];
  // Practice single-choice memorized & starred IDs
  choiceMemorized?: number[];
  choiceStarred?: number[];
  // Practice multi-choice memorized & starred IDs
  multiMemorized?: number[];
  multiStarred?: number[];
  // Practice calculation / EViews table reading memorized & starred IDs
  calcMemorized?: number[];
  calcStarred?: number[];
  // Deprecated T/F compatibility fields
  tfMemorized?: number[];
  tfStarred?: number[];
  // Practice fill-in memorized & starred IDs
  fillMemorized?: number[];
  fillStarred?: number[];
  // Practice short-answer memorized & starred IDs
  shortMemorized?: number[];
  shortStarred?: number[];
  // Practice proof / essay memorized & starred IDs
  essayMemorized?: number[];
  essayStarred?: number[];
  // Persisted single-choice answers: question id -> selected option
  practiceChoiceAnswers?: Record<number, 'A' | 'B' | 'C' | 'D'>;
  // Persisted historical wrong-attempt counts: question id -> number of times answered wrong
  practiceChoiceWrongCounts?: Record<number, number>;
  // Persisted multi-choice answers: question id -> sorted selected option keys
  practiceMultiAnswers?: Record<number, string[]>;
  // Persisted historical wrong-attempt counts for multi-choice
  practiceMultiWrongCounts?: Record<number, number>;
  // Persisted attempted (answer-revealed) question IDs per practice tab
  practiceAttempted?: {
    terms?: number[];
    fill?: number[];
    choice?: number[];
    multi?: number[];
    calc?: number[];
    short?: number[];
    essay?: number[];
  };
  // User exam records
  examHistory: ExamRecord[];
}

export interface RecitationQuestion {
  id: number;
  chapterId: number; // 1 to 8
  chapterTitle: string;
  sectionId: string; // e.g. "2.1"
  sectionTitle: string;
  title: string;
  points: number;
  content: string; // 4-tier markdown with \(...\) / $$...$$ KaTeX
  isCore?: boolean;
  keywords?: string[]; // >= 3 core score-bearing keywords
}

export interface HomeworkQuestion {
  id: number;
  chapterId: number; // 1 to 8
  chapterTitle: string;
  question: string;
  answer: string; // step-by-step markdown answer with \(...\) / $$...$$
  points: number;
  keywords?: string[]; // >= 3 keywords
  eviewsTables?: EViewsTableData[];
}

export interface TerminologyQuestion {
  id: number;
  term: string;
  definition: string; // concise definition with **bold keywords** and \(...\) math
  nature?: string;
  functionOrFeature?: string;
  totalPoints?: number;
  chapterId: number;
  chapterTitle: string;
  source?: string;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
}

export interface FillInQuestion {
  id: number;
  stem: string; // with _____ placeholders
  answers: string[];
  points: number; // 1 pt
  chapterId: number;
  recitationQuestionId?: number;
  explanation?: string;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
}

export interface SingleChoiceQuestion {
  id: number;
  stem: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctKey: 'A' | 'B' | 'C' | 'D';
  rationale: string;
  points: number; // 1 pt
  chapterId: number;
  recitationQuestionId?: number;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
}

export type MultiOptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface MultiChoiceQuestion {
  id: number;
  stem: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
    E?: string;
  };
  correctKeys: MultiOptionKey[];
  rationale: string;
  points: number;
  chapterId: number;
  recitationQuestionId?: number;
  source?: string;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
}

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  isCorrect: boolean;
  errorCorrection: string;
  points: number; // 1 pt
  chapterId: number;
  recitationQuestionId?: number;
}

export interface ShortAnswerRubric {
  point: string;
  score: number;
}

export interface CalculationQuestion {
  id: number;
  title?: string;
  question: string;
  sampleAnswer: string;
  rubricPoints: ShortAnswerRubric[];
  totalPoints: number; // 10 pt
  chapterId: number;
  recitationQuestionId?: number;
  eviewsTables?: EViewsTableData[];
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
}

export interface ShortAnswerQuestion {
  id: number;
  title?: string;
  question: string;
  points?: number; // 6 or 7 pt
  totalPoints: number;
  chapterId: number;
  standardAnswer?: string;
  sampleAnswer: string;
  rubrics?: ShortAnswerRubric[];
  rubricPoints: ShortAnswerRubric[];
  eviewsTables?: EViewsTableData[];
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
}

export interface EssayRubricPart {
  dimension: string;
  score: number; // 4, 8, 6, 2 pt
  criterion: string;
}

export interface EssayRubricDimension {
  desc: string;
  score: number;
}

export type EssayTopicCategory =
  | 'theory-proof'
  | 'violation-remedy'
  | 'model-specification'
  | 'monetary-policy'
  | 'financial-regulation'
  | string;

export interface EssayQuestion {
  id: number;
  chapterId?: number;
  topicCategory: EssayTopicCategory;
  title: string;
  question: string;
  points?: number; // 20 pt
  totalPoints: number;
  chapterRange: string;
  standardOutline?: string;
  sampleAnswer: string;
  rubrics?: EssayRubricPart[];
  rubric: {
    theory: EssayRubricDimension;
    mechanism: EssayRubricDimension;
    practice: EssayRubricDimension;
    conclusion: EssayRubricDimension;
  };
  eviewsTables?: EViewsTableData[];
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
}

export interface ExamPaper {
  id: string;
  createdAt: number;
  durationMinutes: number; // 120
  terms: TerminologyQuestion[]; // 5 * 3 = 15 pt
  singleChoices: SingleChoiceQuestion[]; // 10 * 1 = 10 pt
  fillIns: FillInQuestion[]; // 10 * 1 = 10 pt
  calculations: CalculationQuestion[]; // 2 * 10 = 20 pt
  shortAnswers: ShortAnswerQuestion[]; // 6 + 6 + 6 + 7 = 25 pt
  essay: EssayQuestion; // 20 pt
  totalPoints: number; // 100
}

export interface ExamUserAnswers {
  terms: Record<number, string>;
  fillIns: Record<number, string[]>;
  singleChoices: Record<number, 'A' | 'B' | 'C' | 'D'>;
  calculations: Record<number, string>;
  trueFalse?: Record<number, boolean>;
  shortAnswers: Record<number, string>;
  essay: Record<number, string>;
}

export interface ExamUserScores {
  termScores: Record<number, number>;
  calcScores: Record<number, Record<number, boolean>>;
  shortAnswerScores: Record<number, Record<number, boolean>>;
  essayScores: { theory: number; mechanism: number; practice: number; conclusion: number };
}

export interface ExamRecord {
  id: string;
  timestamp: number;
  durationMinutes: number;
  score: number;
  details: {
    terminologyScore: number;
    fillInScore: number;
    singleChoiceScore: number;
    calculationScore: number;
    trueFalseScore?: number;
    shortAnswerScore: number;
    essayScore: number;
  };
}

export interface SyncStatus {
  account: string;
  autoSyncEnabled: boolean;
  isSyncing: boolean;
  lastSyncedAt: number | null;
  statusText: string;
}
