import type { Question } from '../types';
import { THEORY_QUESTIONS } from './theoryQuestions';
import { EXERCISE_QUESTIONS } from './exerciseQuestions';
import { PRACTICE_EXAM_1_QUESTIONS } from './practiceExam1';
import { LECTURE_PLAYLIST, LECTURE_VIDEOS } from './lectures';
import { FIGURES } from './figures';
import { MOCK_EXAMS, generateRandomMockExam } from './mockExams';
import { ESSAY_MODELS } from './essays';
import { PAST_EXAMS } from './pastExams';
import {
  EXAM_ANALYTICS,
  THEORY_FREQUENCY_STATS,
  EXERCISE_FREQUENCY_STATS,
} from './examAnalytics';
import { FLASHCARDS } from './flashcards';

export const ALL_QUESTIONS: Question[] = [
  ...THEORY_QUESTIONS,
  ...EXERCISE_QUESTIONS,
  ...PRACTICE_EXAM_1_QUESTIONS,
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export {
  THEORY_QUESTIONS,
  EXERCISE_QUESTIONS,
  PRACTICE_EXAM_1_QUESTIONS,
  LECTURE_PLAYLIST,
  LECTURE_VIDEOS,
  FIGURES,
  MOCK_EXAMS,
  generateRandomMockExam,
  ESSAY_MODELS,
  PAST_EXAMS,
  EXAM_ANALYTICS,
  THEORY_FREQUENCY_STATS,
  EXERCISE_FREQUENCY_STATS,
  FLASHCARDS,
};
