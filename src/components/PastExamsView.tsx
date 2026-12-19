import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  Image as ImageIcon,
  LayoutGrid,
  Lightbulb,
  List,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { PAST_EXAMS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import {
  CHAPTER_META,
  type PastExam,
  type PastExamChapterTag,
  type PastExamFigure,
  type PastExamQuestion,
  type PastExamSubQuestion,
} from '../types';
import MathText from './MathText';

interface PastExamsViewProps {
  initialExamId?: string;
  initialQuestionId?: string;
  onClearInitial?: () => void;
}

interface LightboxImage {
  src: string;
  caption: string;
  title: string;
}

interface FlatMcqItem {
  section: PastExamQuestion;
  sub: PastExamSubQuestion;
  subKey: string;
  index: number;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'] as const;

function isMcqSub(sub: PastExamSubQuestion): boolean {
  return Array.isArray(sub.options) && sub.options.length >= 2 && typeof sub.correctIndex === 'number';
}

function isPureMcqExam(exam: PastExam): boolean {
  const allSubs = exam.questions.flatMap((q) => q.subQuestions);
  return allSubs.length > 0 && allSubs.every(isMcqSub);
}

function getPastExamImageUrl(examId: string, filename: string): string {
  const baseUrl = import.meta.env.BASE_URL || './';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}past-exams/${examId}/${filename}`;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getTagBadgeClass(tag: PastExamChapterTag): string {
  if (tag === 'L.O.1 Tổng hợp') {
    return 'bg-slate-100 text-stone-700 dark:bg-slate-800 dark:text-stone-200 border-slate-300 dark:border-slate-600';
  }
  return CHAPTER_META[tag].badgeClass;
}

const PastExamFigureGrid: React.FC<{
  examId: string;
  examTitle: string;
  figures: PastExamFigure[];
  onZoom: (img: LightboxImage) => void;
  compact?: boolean;
}> = ({ examId, examTitle, figures, onZoom, compact = false }) => {
  const [errorMap, setErrorMap] = useState<Record<string, boolean>>({});
  useEffect(() => {
    setErrorMap({});
  }, [examId, figures]);

  if (figures.length === 0) return null;

  return (
    <div className={`grid gap-3 ${figures.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
      {figures.map((fig, idx) => {
        const src = getPastExamImageUrl(examId, fig.filename);
        const failed = Boolean(errorMap[fig.filename]);
        return (
          <figure
            key={`${fig.filename}-${idx}`}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs"
          >
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
              <span className="text-[11px] font-semibold text-stone-700 dark:text-stone-300 truncate">
                Hình / Bảng gốc từ đề thi
              </span>
              <button
                type="button"
                onClick={() => onZoom({ src, caption: fig.caption, title: examTitle })}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" />
                Phóng to
              </button>
            </div>
            <button
              type="button"
              onClick={() => onZoom({ src, caption: fig.caption, title: examTitle })}
              className="w-full block bg-white p-2 sm:p-3 cursor-zoom-in"
            >
              {failed ? (
                <div className="flex flex-col items-center justify-center py-6 text-stone-500 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  <ImageIcon className="w-6 h-6 mb-1.5 opacity-60" />
                  <span className="text-xs">Không tải được hình: {fig.filename}</span>
                </div>
              ) : (
                <img
                  src={src}
                  alt={fig.caption}
                  loading="lazy"
                  onError={() => setErrorMap((prev) => ({ ...prev, [fig.filename]: true }))}
                  className={`mx-auto w-auto object-contain ${compact ? 'max-h-56' : 'max-h-72'}`}
                />
              )}
            </button>
            <figcaption className="px-3 py-2 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs text-stone-700 dark:text-stone-300">
              {fig.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
};

interface McqOptionsBlockProps {
  sub: PastExamSubQuestion;
  picked: number | undefined;
  forceShowExplanation: boolean;
  onSelect: (idx: number) => void;
}

const McqOptionsBlock: React.FC<McqOptionsBlockProps> = ({
  sub,
  picked,
  forceShowExplanation,
  onSelect,
}) => {
  const options = sub.options ?? [];
  const correctIdx = sub.correctIndex ?? 0;
  const isAnswered = picked !== undefined;
  const isCorrect = isAnswered && picked === correctIdx;
  const showFeedback = isAnswered || forceShowExplanation;

  return (
    <div className="space-y-2.5">
      <div className="grid gap-2.5">
        {options.map((opt, idx) => {
          const isSel = picked === idx;
          const isRight = idx === correctIdx;
          let cls =
            'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 text-stone-900 dark:text-stone-100 hover:border-indigo-400';
          if (isAnswered) {
            if (isRight) {
              cls =
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500/40';
            } else if (isSel) {
              cls =
                'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 ring-1 ring-rose-500/40';
            } else {
              cls = 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-stone-500 dark:text-stone-400 opacity-75';
            }
          } else if (forceShowExplanation && isRight) {
            cls =
              'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={isAnswered}
              onClick={() => onSelect(idx)}
              className={`text-left rounded-xl border px-3.5 py-3 flex items-start gap-3 transition-colors ${
                isAnswered ? 'cursor-default' : 'cursor-pointer'
              } ${cls}`}
            >
              <span className="shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-stone-700 dark:text-stone-200">
                {OPTION_LABELS[idx] ?? String(idx + 1)}
              </span>
              <span className="flex-1 text-sm">
                <MathText text={opt} />
              </span>
              {showFeedback && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
              {isAnswered && isSel && !isRight && <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <div className="space-y-2 pt-1">
          <div
            className={`rounded-xl border p-3.5 text-sm ${
              isCorrect
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-100'
                : isAnswered
                ? 'bg-rose-50/80 border-rose-200 text-rose-950 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-100'
                : 'bg-emerald-50/60 border-emerald-200 text-emerald-950 dark:bg-emerald-950/25 dark:border-emerald-800 dark:text-emerald-100'
            }`}
          >
            <div className="font-semibold mb-1">
              {isCorrect
                ? 'Chính xác!'
                : `Đáp án đúng: ${OPTION_LABELS[correctIdx] ?? String(correctIdx + 1)}`}
            </div>
            <MathText text={sub.answer} />
          </div>
          {sub.tip && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-3 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Mẹo nhớ:</strong> <MathText text={sub.tip} />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const PastExamsView: React.FC<PastExamsViewProps> = ({
  initialExamId,
  initialQuestionId,
  onClearInitial,
}) => {
  const {
    directAnswers,
    bookmarkedIds,
    pastExamProgress,
    recordDirectAnswer,
    clearDirectAnswer,
    toggleBookmark,
    togglePastExamSubCheck,
    setPastExamSelfScore,
    setPastExamMcqAnswer,
    clearPastExamMcqAnswer,
    resetPastExamMcqAnswers,
    togglePastExamCompleted,
  } = useStudyStore();

  const [selectedExamId, setSelectedExamId] = useState<string>(() => {
    if (initialExamId && PAST_EXAMS.some((e) => e.id === initialExamId)) return initialExamId;
    return PAST_EXAMS[0]?.id ?? '';
  });

  const selectedExam = useMemo<PastExam>(
    () => PAST_EXAMS.find((e) => e.id === selectedExamId) ?? PAST_EXAMS[0],
    [selectedExamId]
  );

  const [viewMode, setViewMode] = useState<'focus' | 'list'>(() =>
    isPureMcqExam(selectedExam) ? 'focus' : 'list'
  );
  const [focusIdx, setFocusIdx] = useState(0);
  const [openAnswerIds, setOpenAnswerIds] = useState<Record<string, boolean>>({});
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const [secondsLeft, setSecondsLeft] = useState<number>(selectedExam.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(selectedExam.durationMinutes * 60);
    setTimerRunning(false);
    setOpenAnswerIds({});
    setFocusIdx(0);
    setViewMode(isPureMcqExam(selectedExam) ? 'focus' : 'list');
  }, [selectedExam.id, selectedExam.durationMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    if (!initialExamId) return;
    const targetExam = PAST_EXAMS.find((e) => e.id === initialExamId);
    if (!targetExam) return;
    setSelectedExamId(targetExam.id);
    if (initialQuestionId) {
      setHighlightedQuestionId(initialQuestionId);
      setViewMode('list');
      const t = window.setTimeout(() => {
        const el = document.getElementById(`past-q-${initialQuestionId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        onClearInitial?.();
      }, 120);
      return () => window.clearTimeout(t);
    }
    onClearInitial?.();
  }, [initialExamId, initialQuestionId, onClearInitial]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const examProgress = pastExamProgress[selectedExam.id] ?? {
    checkedSubKeys: [],
    selfScores: {},
    mcqAnswers: {},
    completed: false,
    lastVisitedAt: '',
  };
  const checkedSet = new Set(examProgress.checkedSubKeys);

  const flatMcqs = useMemo<FlatMcqItem[]>(() => {
    const items: FlatMcqItem[] = [];
    for (const section of selectedExam.questions) {
      section.subQuestions.forEach((sub, idx) => {
        if (isMcqSub(sub)) {
          items.push({
            section,
            sub,
            subKey: `${section.id}::${idx}`,
            index: items.length,
          });
        }
      });
    }
    return items;
  }, [selectedExam]);

  useEffect(() => {
    if (focusIdx >= flatMcqs.length && flatMcqs.length > 0) {
      setFocusIdx(flatMcqs.length - 1);
    }
  }, [flatMcqs.length, focusIdx]);

  const getPickedOption = (sub: PastExamSubQuestion, subKey: string): number | undefined => {
    if (sub.questionId) return directAnswers[sub.questionId];
    return examProgress.mcqAnswers?.[subKey];
  };

  const handleSelectOption = (sub: PastExamSubQuestion, subKey: string, idx: number) => {
    if (sub.questionId) {
      recordDirectAnswer(sub.questionId, idx, idx === sub.correctIndex);
    } else {
      setPastExamMcqAnswer(selectedExam.id, subKey, idx);
    }
  };

  const handleClearOption = (sub: PastExamSubQuestion, subKey: string) => {
    if (sub.questionId) {
      clearDirectAnswer(sub.questionId);
    } else {
      clearPastExamMcqAnswer(selectedExam.id, subKey);
    }
  };

  const mcqStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let autoScore = 0;
    const linkedIds: string[] = [];
    for (const item of flatMcqs) {
      if (item.sub.questionId) linkedIds.push(item.sub.questionId);
      const picked = item.sub.questionId
        ? directAnswers[item.sub.questionId]
        : examProgress.mcqAnswers?.[item.subKey];
      if (picked !== undefined) {
        answered += 1;
        if (picked === item.sub.correctIndex) {
          correct += 1;
          autoScore += item.sub.points ?? 0;
        }
      }
    }
    return {
      total: flatMcqs.length,
      answered,
      correct,
      autoScore,
      linkedIds,
    };
  }, [flatMcqs, directAnswers, examProgress.mcqAnswers]);

  const totalExamPoints = selectedExam.questions.reduce((s, q) => s + q.points, 0);
  const pureMcq = isPureMcqExam(selectedExam);
  const manualScoreTotal = selectedExam.questions.reduce((s, q) => {
    const sectionIsAllMcq = q.subQuestions.length > 0 && q.subQuestions.every(isMcqSub);
    if (sectionIsAllMcq) return s;
    return s + (examProgress.selfScores[q.id] ?? 0);
  }, 0);
  const displayedTotalScore = pureMcq ? mcqStats.autoScore : mcqStats.autoScore + manualScoreTotal;

  const allOpen =
    selectedExam.questions.length > 0 &&
    selectedExam.questions.every((q) => Boolean(openAnswerIds[q.id]));

  const toggleAllAnswers = () => {
    if (allOpen) {
      setOpenAnswerIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const q of selectedExam.questions) next[q.id] = true;
      setOpenAnswerIds(next);
    }
  };

  const completedCount = PAST_EXAMS.filter((e) => pastExamProgress[e.id]?.completed).length;
  const currentFocusItem = flatMcqs[focusIdx];

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 mb-1.5">
              <FileCheck2 className="w-3.5 h-3.5" />
              Kho Đề thi &amp; Luyện chuẩn ĐHBK TP.HCM (IM1025 / IM2011)
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              {PAST_EXAMS.length} Đề thi thật &amp; Đề luyện tập chuẩn (IM1025)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Các câu trắc nghiệm hỗ trợ chọn đáp án A/B/C/D trực tiếp (chấm ngay, giải thích, mẹo nhớ, làm từng câu như mục Ôn Lý thuyết) và đồng bộ tiến độ tự động.
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-4 py-2.5 text-xs space-y-1">
            <div className="flex items-center justify-between gap-4 text-stone-600 dark:text-stone-300">
              <span>Đã hoàn thành:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">
                {completedCount} / {PAST_EXAMS.length} đề
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 text-stone-600 dark:text-stone-300">
              <span>Đang mở:</span>
              <span className="font-bold text-stone-900 dark:text-stone-100">
                {selectedExam.shortCode} ({selectedExam.courseCode})
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Selector */}
        <aside className="xl:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 sm:p-4 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Danh sách đề thi ({PAST_EXAMS.length})
            </h3>
            <span className="text-[11px] text-stone-500 dark:text-stone-400">Mới → Cũ</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
            {PAST_EXAMS.map((exam) => {
              const isSelected = exam.id === selectedExam.id;
              const prog = pastExamProgress[exam.id];
              const badgeLabel =
                exam.id === 'de-lt1'
                  ? '50 câu MCQ'
                  : exam.hasOfficialKey
                  ? 'ĐA khoa'
                  : 'Kiểm chứng';
              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => setSelectedExamId(exam.id)}
                  className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50 ring-1 ring-indigo-500/40'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-900 dark:text-stone-100">
                      {prog?.completed && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                      {exam.shortCode} · {exam.courseCode}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        exam.hasOfficialKey
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800'
                      }`}
                    >
                      {badgeLabel}
                    </span>
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 truncate">
                    {exam.semester}
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
                    {exam.examDate} · {exam.durationMinutes} phút
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Paper Detail */}
        <div className="xl:col-span-8 space-y-4">
          <section className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
            <div className="bg-[#1e293b] dark:bg-slate-800 text-white px-4 sm:px-6 py-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    ĐH Bách Khoa TP.HCM · Khoa Quản lý Công nghiệp · {selectedExam.courseCode}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {selectedExam.semester}
                  </h3>
                  <div className="text-xs text-slate-200">
                    Ngày thi / Nguồn: {selectedExam.examDate} · Thời gian: {selectedExam.durationMinutes} phút
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => togglePastExamCompleted(selectedExam.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    examProgress.completed
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                  }`}
                >
                  {examProgress.completed ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                  {examProgress.completed ? 'Đã hoàn thành' : 'Đánh dấu xong'}
                </button>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                Ghi chú &amp; Quy chế đề gốc
              </div>
              <ul className="list-disc pl-4 space-y-0.5 text-xs text-stone-700 dark:text-stone-300">
                {selectedExam.headerNotes.map((note, idx) => (
                  <li key={idx}>
                    <MathText text={note} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Timer & Controls */}
            <div className="px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border bg-slate-100 text-stone-900 border-slate-200 dark:bg-slate-800 dark:text-stone-100 dark:border-slate-700">
                  <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>{formatClock(secondsLeft)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {timerRunning ? 'Tạm dừng' : 'Bắt đầu'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(selectedExam.durationMinutes * 60);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
                  aria-label="Đặt lại đồng hồ"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {mcqStats.total > 0 && mcqStats.answered > 0 && (
                  <button
                    type="button"
                    onClick={() => resetPastExamMcqAnswers(selectedExam.id, mcqStats.linkedIds)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-800 dark:text-stone-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Làm lại trắc nghiệm
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleAllAnswers}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-pointer"
                >
                  {allOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {allOpen ? 'Ẩn tất cả đáp án' : 'Hiện tất cả đáp án'}
                </button>
              </div>
            </div>

            {/* Live MCQ Stats & View Mode Switcher */}
            {mcqStats.total > 0 && (
              <div className="px-4 sm:px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-800/60 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-stone-800 dark:text-stone-200 border border-slate-200 dark:border-slate-700">
                    Đã làm: {mcqStats.answered}/{mcqStats.total}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    Đúng: {mcqStats.correct}/{mcqStats.answered || 0}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    Điểm MCQ: {mcqStats.autoScore.toFixed(1)}đ
                  </span>
                </div>

                <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setViewMode('focus')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'focus'
                        ? 'bg-indigo-600 text-white'
                        : 'text-stone-700 dark:text-stone-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    Từng câu
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-indigo-600 text-white'
                        : 'text-stone-700 dark:text-stone-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    Danh sách đầy đủ
                  </button>
                </div>
              </div>
            )}

            <div className="px-4 sm:px-6 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-stone-600 dark:text-stone-400">
                Nguồn: {selectedExam.sourceFiles.join(' + ')}
              </span>
              <span className="font-bold text-stone-900 dark:text-stone-100">
                {pureMcq ? 'Điểm tự động:' : 'Tổng điểm:'}{' '}
                <span className="text-indigo-700 dark:text-indigo-300">
                  {displayedTotalScore.toFixed(1)} / {totalExamPoints.toFixed(1)} đ
                </span>
              </span>
            </div>
          </section>

          {/* ==================== FOCUS VIEW (Matches TheoryPractice.tsx) ==================== */}
          {mcqStats.total > 0 && viewMode === 'focus' && currentFocusItem && (
            <div className="space-y-4">
              {/* Question Palette */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 sm:p-4 shadow-xs space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-stone-800 dark:text-stone-200">
                    Bảng câu hỏi trắc nghiệm ({flatMcqs.length} câu)
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-600 dark:text-stone-400">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" /> Đúng
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-rose-500 inline-block" /> Sai
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-slate-200 dark:bg-slate-700 inline-block" /> Chưa làm
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {flatMcqs.map((item, idx) => {
                    const picked = getPickedOption(item.sub, item.subKey);
                    const answered = picked !== undefined;
                    const right = answered && picked === item.sub.correctIndex;
                    const active = idx === focusIdx;
                    let cls =
                      'bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400';
                    if (answered) {
                      cls = right
                        ? 'bg-emerald-500 text-white border-emerald-600'
                        : 'bg-rose-500 text-white border-rose-600';
                    }
                    return (
                      <button
                        key={item.subKey}
                        type="button"
                        onClick={() => setFocusIdx(idx)}
                        title={`${item.section.numberLabel} · ${item.sub.label}`}
                        className={`w-8 h-8 rounded-lg border text-xs font-bold transition-all cursor-pointer ${cls} ${
                          active ? 'ring-2 ring-indigo-500 ring-offset-1 dark:ring-offset-slate-900' : ''
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Focused Question Card */}
              {(() => {
                const { section, sub, subKey } = currentFocusItem;
                const picked = getPickedOption(sub, subKey);
                const isAnswered = picked !== undefined;
                const isBm = sub.questionId ? bookmarkedIds.includes(sub.questionId) : false;
                const forceShow = Boolean(openAnswerIds[section.id]);

                return (
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200">
                          {focusIdx + 1}/{flatMcqs.length}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white dark:bg-slate-700">
                          {sub.label}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${getTagBadgeClass(section.chapterTag)}`}>
                          {section.chapterTag}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300">
                          {section.numberLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {isAnswered && (
                          <button
                            type="button"
                            onClick={() => handleClearOption(sub, subKey)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Làm lại
                          </button>
                        )}
                        {sub.questionId && (
                          <button
                            type="button"
                            onClick={() => toggleBookmark(sub.questionId!)}
                            aria-label="Đánh dấu câu hỏi"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                              isBm
                                ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-600 dark:text-stone-300'
                            }`}
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isBm ? 'fill-current' : ''}`} />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      {section.topicTag} · {selectedExam.shortCode}
                      {sub.points ? ` · ${sub.points}đ` : ''}
                    </div>

                    {section.figures.length > 0 && (
                      <PastExamFigureGrid
                        examId={selectedExam.id}
                        examTitle={`${selectedExam.shortCode} · ${section.numberLabel}`}
                        figures={section.figures}
                        onZoom={setLightbox}
                        compact
                      />
                    )}

                    <div className="text-base sm:text-lg font-medium text-stone-900 dark:text-stone-100">
                      <MathText text={sub.prompt} />
                    </div>

                    <McqOptionsBlock
                      sub={sub}
                      picked={picked}
                      forceShowExplanation={forceShow}
                      onSelect={(idx) => handleSelectOption(sub, subKey, idx)}
                    />

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                      <button
                        type="button"
                        disabled={focusIdx <= 0}
                        onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
                        className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-800 dark:text-stone-100 text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Câu trước
                      </button>
                      <button
                        type="button"
                        disabled={focusIdx >= flatMcqs.length - 1}
                        onClick={() => setFocusIdx((i) => Math.min(flatMcqs.length - 1, i + 1))}
                        className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        Câu tiếp
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}

              {!pureMcq && (
                <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 px-4 py-3 text-xs sm:text-sm text-sky-900 dark:text-sky-200 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Đề thi này có cả phần <strong>Bài tập tự luận / bảng số liệu</strong>. Chuyển sang Danh sách đầy đủ để xem và tự chấm toàn bộ các phần.
                  </span>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Xem Danh sách đầy đủ →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== FULL LIST VIEW ==================== */}
          {(viewMode === 'list' || mcqStats.total === 0) && (
            <div className="space-y-4">
              {selectedExam.questions.map((q) => {
                const isOpen = Boolean(openAnswerIds[q.id]);
                const qScore = examProgress.selfScores[q.id];
                const isHighlighted = highlightedQuestionId === q.id;
                const sectionHasMcq = q.subQuestions.some(isMcqSub);
                const sectionAllMcq = q.subQuestions.length > 0 && q.subQuestions.every(isMcqSub);
                const sectionMcqScore = q.subQuestions.reduce((acc, sub, idx) => {
                  if (!isMcqSub(sub)) return acc;
                  const picked = getPickedOption(sub, `${q.id}::${idx}`);
                  return picked === sub.correctIndex ? acc + (sub.points ?? 0) : acc;
                }, 0);

                return (
                  <article
                    key={q.id}
                    id={`past-q-${q.id}`}
                    className={`rounded-2xl border bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4 ${
                      isHighlighted
                        ? 'border-indigo-500 ring-2 ring-indigo-500/30'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#1e293b] text-white dark:bg-slate-700">
                          {q.numberLabel} ({q.points}đ)
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${getTagBadgeClass(q.chapterTag)}`}
                        >
                          {q.chapterTag}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300">
                          {q.topicTag}
                        </span>
                      </div>
                      {sectionAllMcq ? (
                        <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                          Điểm tự động: {sectionMcqScore.toFixed(1)} / {q.points}đ
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-xs">
                          <label htmlFor={`score-${q.id}`} className="text-stone-600 dark:text-stone-400">
                            Tự chấm:
                          </label>
                          <input
                            id={`score-${q.id}`}
                            type="number"
                            min={0}
                            max={q.points}
                            step="0.25"
                            value={qScore !== undefined && qScore > 0 ? qScore : ''}
                            placeholder="0"
                            onChange={(e) => {
                              const v =
                                e.target.value === ''
                                  ? 0
                                  : Math.min(q.points, Math.max(0, Number.parseFloat(e.target.value) || 0));
                              setPastExamSelfScore(selectedExam.id, q.id, v);
                            }}
                            className="w-16 px-2 py-1 rounded-md border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 font-mono text-xs text-right"
                          />
                          <span className="text-stone-500 dark:text-stone-400">/ {q.points}đ</span>
                        </div>
                      )}
                    </div>

                    {q.notes && (
                      <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <MathText text={q.notes} />
                      </div>
                    )}

                    <div className="text-sm sm:text-base text-stone-900 dark:text-stone-100">
                      <MathText text={q.prompt} />
                    </div>

                    {q.figures.length > 0 && (
                      <PastExamFigureGrid
                        examId={selectedExam.id}
                        examTitle={`${selectedExam.shortCode} · ${q.numberLabel}`}
                        figures={q.figures}
                        onZoom={setLightbox}
                      />
                    )}

                    <div className="space-y-3">
                      {q.subQuestions.map((sub, idx) => {
                        const subKey = `${q.id}::${idx}`;
                        if (isMcqSub(sub)) {
                          const picked = getPickedOption(sub, subKey);
                          const isAnswered = picked !== undefined;
                          const isBm = sub.questionId ? bookmarkedIds.includes(sub.questionId) : false;
                          return (
                            <div
                              key={subKey}
                              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/30 p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white dark:bg-slate-700">
                                    {sub.label}
                                  </span>
                                  {sub.points !== undefined && (
                                    <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                                      ({sub.points}đ)
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2">
                                  {isAnswered && (
                                    <button
                                      type="button"
                                      onClick={() => handleClearOption(sub, subKey)}
                                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 cursor-pointer"
                                    >
                                      <RotateCcw className="w-3 h-3" />
                                      Làm lại
                                    </button>
                                  )}
                                  {sub.questionId && (
                                    <button
                                      type="button"
                                      onClick={() => toggleBookmark(sub.questionId!)}
                                      aria-label="Đánh dấu câu hỏi"
                                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] border cursor-pointer ${
                                        isBm
                                          ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-600 dark:text-stone-300'
                                      }`}
                                    >
                                      <Bookmark className={`w-3 h-3 ${isBm ? 'fill-current' : ''}`} />
                                    </button>
                                  )}
                                </div>
                              </div>
                              <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
                                <MathText text={sub.prompt} />
                              </div>
                              <McqOptionsBlock
                                sub={sub}
                                picked={picked}
                                forceShowExplanation={isOpen}
                                onSelect={(optIdx) => handleSelectOption(sub, subKey, optIdx)}
                              />
                            </div>
                          );
                        }

                        const checked = checkedSet.has(subKey);
                        return (
                          <div
                            key={subKey}
                            className={`rounded-xl border p-3 ${
                              checked
                                ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/25'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <button
                                type="button"
                                onClick={() => togglePastExamSubCheck(selectedExam.id, subKey)}
                                className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400 cursor-pointer"
                              >
                                {checked ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4 text-slate-400" />}
                              </button>
                              <div className="flex-1 text-sm text-stone-900 dark:text-stone-100">
                                <span className="font-bold text-indigo-700 dark:text-indigo-300 mr-1.5">
                                  {sub.label}
                                </span>
                                <MathText text={sub.prompt} />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {(!sectionAllMcq || !sectionHasMcq) && (
                      <>
                        <button
                          type="button"
                          onClick={() => setOpenAnswerIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                            isOpen
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                          }`}
                        >
                          <BookOpenCheck className="w-4 h-4" />
                          {isOpen ? 'Ẩn Đáp án & Lời giải' : 'Xem Đáp án & Lời giải kiểm chứng'}
                        </button>

                        {isOpen && (
                          <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-3">
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                              <Sparkles className="w-4 h-4" />
                              {selectedExam.hasOfficialKey
                                ? 'Đáp án chính thức khoa QLCN (khớp 100% Python)'
                                : 'Lời giải chi tiết (kiểm chứng bằng Python)'}
                            </div>
                            {q.subQuestions.map((sub, idx) => (
                              <div
                                key={`${q.id}-ans-${idx}`}
                                className="rounded-lg border border-emerald-200/70 dark:border-emerald-800/60 bg-white dark:bg-slate-900 p-3 space-y-1"
                              >
                                <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                                  {sub.label}
                                </div>
                                <div className="text-xs sm:text-sm text-stone-800 dark:text-stone-200">
                                  <MathText text={sub.answer} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">
                  {lightbox.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 truncate">
                  {lightbox.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-900 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-white p-4 flex items-center justify-center">
              <img src={lightbox.src} alt={lightbox.caption} className="max-w-full max-h-[70vh] object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PastExamsView;
