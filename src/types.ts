export type ChapterId = 'CH4' | 'CH5' | 'CH6' | 'CH7' | 'CH8';

export const CHAPTER_IDS: ChapterId[] = ['CH4', 'CH5', 'CH6', 'CH7', 'CH8'];

export interface ChapterMeta {
  id: ChapterId;
  shortLabel: string;
  label: string;
  fullTitle: string;
  badgeClass: string;
  barClass: string;
}

export const CHAPTER_META: Record<ChapterId, ChapterMeta> = {
  CH4: {
    id: 'CH4',
    shortLabel: 'Ch.4',
    label: 'Ch.4 · Hoạch định & AON',
    fullTitle: 'Chương 4: Hoạch định & Lập tiến độ (WBS, Gantt, AON/CPM)',
    badgeClass:
      'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800',
    barClass: 'bg-indigo-600 dark:bg-indigo-500',
  },
  CH5: {
    id: 'CH5',
    shortLabel: 'Ch.5',
    label: 'Ch.5 · Rủi ro & PERT',
    fullTitle: 'Chương 5: Quản lý Rủi ro, FMEA & Phương pháp PERT',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
    barClass: 'bg-amber-500 dark:bg-amber-500',
  },
  CH6: {
    id: 'CH6',
    shortLabel: 'Ch.6',
    label: 'Ch.6 · Rút ngắn & Nguồn lực',
    fullTitle: 'Chương 6: Rút ngắn tiến độ (Crashing) & Điều hòa nguồn lực',
    badgeClass:
      'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800',
    barClass: 'bg-emerald-600 dark:bg-emerald-500',
  },
  CH7: {
    id: 'CH7',
    shortLabel: 'Ch.7',
    label: 'Ch.7 · Kiểm soát & EVM',
    fullTitle: 'Chương 7: Đo lường, Đánh giá tiến độ & Giá trị làm ra (EVM)',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800',
    barClass: 'bg-sky-600 dark:bg-sky-500',
  },
  CH8: {
    id: 'CH8',
    shortLabel: 'Ch.8',
    label: 'Ch.8 · Kết thúc dự án',
    fullTitle: 'Chương 8: Kết thúc dự án (Nhân sự, Kiểm toán, Chuyển giao)',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800',
    barClass: 'bg-rose-600 dark:bg-rose-500',
  },
};

export type QuestionKind = 'theory' | 'exercise';

export type FrequencyLevel = 'Rất hay ra' | 'Hay ra' | 'Đã ra';

export type RoadmapDay = 1 | 2 | 3;

export interface Question {
  id: string;
  syllabusCode: string;
  chapter: ChapterId;
  subtopic: string;
  kind: QuestionKind;
  frequency: FrequencyLevel;
  roadmapDay: RoadmapDay;
  source: string;
  prompt: string;
  options: string[]; // 2 options (Đúng/Sai) or 4 options (A/B/C/D)
  correctIndex: number;
  explanation: string;
  tip: string;
  figureId?: string;
}

export interface Flashcard {
  id: string;
  chapter: ChapterId;
  category: string;
  front: string;
  back: string;
  formula?: string;
  tip?: string;
}

export interface FigureAsset {
  id: string;
  filename: string;
  title: string;
  caption: string;
  source: string;
  chapter: ChapterId;
}

export interface MockExam {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionIds: string[];
}

export interface EssayStep {
  stepTitle: string;
  points: number;
  content: string;
}

export interface EssayModel {
  id: string;
  syllabusCode: string;
  chapter: ChapterId;
  subtopic: string;
  title: string;
  frequency: FrequencyLevel;
  roadmapDay: RoadmapDay;
  problemStatement: string;
  steps: EssayStep[];
  finalAnswer: string;
  commonMistakes: string[];
  figureIds?: string[];
}

export interface ChapterStatEntry {
  correct: number;
  total: number;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  mode: 'exam' | 'practice';
  completedAt: string;
  durationSeconds: number;
  score10: number;
  correctCount: number;
  totalCount: number;
  chapterStats: Record<ChapterId, ChapterStatEntry>;
  answers: Record<string, number>;
}

export type ActiveTab =
  | 'dashboard'
  | 'analytics'
  | 'past-exams'
  | 'roadmap'
  | 'theory'
  | 'exam'
  | 'essays'
  | 'calculator'
  | 'flashcards';

export interface PastExamFigure {
  filename: string;
  caption: string;
  isAnswerFigure?: boolean;
}

export interface PastExamSubQuestion {
  label: string;
  points?: number;
  prompt: string;
  answer: string;
  options?: string[];
  correctIndex?: number;
  tip?: string;
  questionId?: string;
}

export type PastExamChapterTag = ChapterId | 'L.O.1 Tổng hợp';

export interface PastExamQuestion {
  id: string;
  numberLabel: string;
  points: number;
  chapterTag: PastExamChapterTag;
  inCurrentSyllabus: boolean;
  topicTag: string;
  prompt: string;
  subQuestions: PastExamSubQuestion[];
  figures: PastExamFigure[];
  notes?: string;
}

export interface PastExam {
  id: string;
  semester: string;
  shortCode: string;
  courseCode: string;
  examDate: string;
  durationMinutes: number;
  hasOfficialKey: boolean;
  sourceFiles: string[];
  headerNotes: string[];
  questions: PastExamQuestion[];
}

export interface ExamQuestionRef {
  examId: string;
  shortCode: string;
  questionId: string;
  label: string;
}

export interface FrequencyStatItem {
  id: string;
  category: 'theory' | 'exercise';
  chapter: ChapterId;
  title: string;
  appearances: number;
  totalExams: number;
  avgPointsLabel: string;
  examRefs: ExamQuestionRef[];
  coreTakeaway: string;
  priority: 'Cực kỳ hay ra' | 'Hay ra' | 'Thỉnh thoảng';
}

export interface PastExamProgress {
  checkedSubKeys: string[];
  selfScores: Record<string, number>;
  mcqAnswers?: Record<string, number>;
  completed: boolean;
  lastVisitedAt: string;
}

export interface ExamAnalyticsPillar {
  title: string;
  chapter: ChapterId;
  weightLabel: string;
  description: string;
  targetExamRefs: ExamQuestionRef[];
}

export interface ExcludedMaterialItem {
  item: string;
  reason: string;
}

export interface ExamAnalyticsSummary {
  totalExams: number;
  semesterRange: string;
  totalParts: number;
  totalMcqs: number;
  totalProblems: number;
  excludedFromDrive: ExcludedMaterialItem[];
  keptFromDrive: string[];
  topMustKnowPillars: ExamAnalyticsPillar[];
  strategyNotes: string[];
}
