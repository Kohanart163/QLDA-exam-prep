import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Flag,
  History,
  Lightbulb,
  Play,
  Shuffle,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  MOCK_EXAMS,
  QUESTION_MAP,
  generateRandomMockExam,
} from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import {
  CHAPTER_IDS,
  CHAPTER_META,
  type ChapterId,
  type ChapterStatEntry,
  type ExamAttempt,
  type MockExam,
  type Question,
} from '../types';
import { FigureViewer } from './FigureViewer';
import { MathText } from './MathText';

export interface ExamRoomProps {
  initialSubTab?: 'exams' | 'wrong' | 'bookmarks' | 'history';
  initialExamId?: string;
}

type SubTab = 'exams' | 'wrong' | 'bookmarks' | 'history';
type ExamMode = 'exam' | 'practice';
const LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];

function formatTimer(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function emptyChapterStats(): Record<ChapterId, ChapterStatEntry> {
  return {
    CH4: { correct: 0, total: 0 },
    CH5: { correct: 0, total: 0 },
    CH6: { correct: 0, total: 0 },
    CH7: { correct: 0, total: 0 },
    CH8: { correct: 0, total: 0 },
  };
}

export function ExamRoom({ initialSubTab, initialExamId }: ExamRoomProps) {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    examHistory,
    recordDirectAnswer,
    clearDirectAnswer,
    recordExamResult,
    toggleBookmark,
  } = useStudyStore();

  const [subTab, setSubTab] = useState<SubTab>(initialSubTab ?? 'exams');
  const [selectedMode, setSelectedMode] = useState<ExamMode>('exam');
  const [highlightedExamId, setHighlightedExamId] = useState<string | undefined>(initialExamId);
  const [randomSeed, setRandomSeed] = useState(1);
  const [customExam, setCustomExam] = useState<MockExam | null>(null);

  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [activeMode, setActiveMode] = useState<ExamMode>('exam');
  const [phase, setPhase] = useState<'lobby' | 'running' | 'result'>('lobby');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(70 * 60);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [inspectAttempt, setInspectAttempt] = useState<ExamAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct' | 'unanswered'>('all');
  const [wrongSnapshot, setWrongSnapshot] = useState<string[]>(wrongIds);

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
      if (initialSubTab === 'wrong') setWrongSnapshot(wrongIds);
    }
  }, [initialSubTab, wrongIds]);

  useEffect(() => {
    if (initialExamId) {
      setHighlightedExamId(initialExamId);
      setSubTab('exams');
    }
  }, [initialExamId]);

  const activeQs = useMemo<Question[]>(() => {
    if (!activeExam) return [];
    return activeExam.questionIds.map((id) => QUESTION_MAP[id]).filter((q): q is Question => Boolean(q));
  }, [activeExam]);

  const startExam = (exam: MockExam, mode: ExamMode) => {
    setActiveExam(exam);
    setActiveMode(mode);
    setAnswers({});
    setFlagged([]);
    setIdx(0);
    setSecondsLeft(exam.durationMinutes * 60);
    setConfirmSubmit(false);
    setLastAttempt(null);
    setReviewFilter('all');
    setPhase('running');
  };

  const submitExam = () => {
    if (!activeExam || phase !== 'running') return;
    const spent = Math.max(0, activeExam.durationMinutes * 60 - secondsLeft);
    const chapterStats = emptyChapterStats();
    let correctCount = 0;
    const results: Array<{ questionId: string; isCorrect: boolean }> = [];
    for (const q of activeQs) {
      const ok = answers[q.id] === q.correctIndex;
      if (ok) correctCount++;
      chapterStats[q.chapter].total++;
      if (ok) chapterStats[q.chapter].correct++;
      results.push({ questionId: q.id, isCorrect: ok });
    }
    const totalCount = activeQs.length || 30;
    const attempt: ExamAttempt = {
      id: `attempt-${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.title,
      mode: activeMode,
      completedAt: new Date().toISOString(),
      durationSeconds: spent,
      score10: Number(((correctCount / totalCount) * 10).toFixed(2)),
      correctCount,
      totalCount,
      chapterStats,
      answers: { ...answers },
    };
    setLastAttempt(attempt);
    setConfirmSubmit(false);
    setPhase('result');
    recordExamResult(attempt, results);
  };

  useEffect(() => {
    if (subTab !== 'exams' || phase !== 'running') return;
    const t = window.setInterval(() => setSecondsLeft((p) => (p <= 1 ? 0 : p - 1)), 1000);
    return () => window.clearInterval(t);
  }, [subTab, phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) submitExam();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  const wrongQs = useMemo(() => {
    const ids = Array.from(new Set([...wrongSnapshot, ...wrongIds]));
    return ids.map((id) => QUESTION_MAP[id]).filter((q): q is Question => Boolean(q));
  }, [wrongSnapshot, wrongIds]);

  const bookmarkedQs = useMemo(
    () => bookmarkedIds.map((id) => QUESTION_MAP[id]).filter((q): q is Question => Boolean(q)),
    [bookmarkedIds]
  );

  const renderAttemptReview = (attempt: ExamAttempt, onBack?: () => void) => {
    const qs = Object.keys(attempt.answers).length > 0 && attempt.examId.startsWith('random-')
      ? (activeExam && activeExam.id === attempt.examId ? activeQs : Object.keys(attempt.answers).map((id) => QUESTION_MAP[id]).filter((q): q is Question => Boolean(q)))
      : (MOCK_EXAMS.find((e) => e.id === attempt.examId)?.questionIds ?? Object.keys(attempt.answers))
          .map((id) => QUESTION_MAP[id])
          .filter((q): q is Question => Boolean(q));

    const filtered = qs.filter((q) => {
      const p = attempt.answers[q.id];
      const ok = p === q.correctIndex;
      if (reviewFilter === 'wrong') return p !== undefined && !ok;
      if (reviewFilter === 'correct') return ok;
      if (reviewFilter === 'unanswered') return p === undefined;
      return true;
    });

    const passed = attempt.score10 >= 6;
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${passed ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'}`}>
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">{attempt.examTitle}</h3>
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  {attempt.mode === 'exam' ? 'Thi thật' : 'Luyện tập'} · Thời gian: {formatTimer(attempt.durationSeconds)} · Đúng {attempt.correctCount}/{attempt.totalCount}
                </p>
              </div>
            </div>
            <div className={`text-3xl font-extrabold ${passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {attempt.score10.toFixed(2)} <span className="text-base">/ 10</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
            {CHAPTER_IDS.map((ch) => {
              const st = attempt.chapterStats?.[ch] ?? { correct: 0, total: 0 };
              const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
              return (
                <div key={ch} className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-2.5 space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-800 dark:text-stone-200">
                    <span>{CHAPTER_META[ch].shortLabel}</span>
                    <span>{st.correct}/{st.total}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className={`h-full ${CHAPTER_META[ch].barClass}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {([['all', 'Tất cả'], ['wrong', 'Sai'], ['correct', 'Đúng'], ['unanswered', 'Bỏ trống']] as const).map(([k, l]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setReviewFilter(k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${reviewFilter === k ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Quay lại
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.map((q) => {
            const p = attempt.answers[q.id];
            const ok = p === q.correctIndex;
            return (
              <div key={q.id} className={`rounded-xl border bg-white dark:bg-slate-900 p-4 space-y-2.5 ${ok ? 'border-emerald-200 dark:border-emerald-800' : 'border-rose-200 dark:border-rose-800'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white">{q.syllabusCode}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${CHAPTER_META[q.chapter].badgeClass}`}>{CHAPTER_META[q.chapter].shortLabel}</span>
                  </div>
                  <span className={`text-xs font-bold ${ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {ok ? 'Đúng' : p === undefined ? `Bỏ trống (ĐA: ${LABELS[q.correctIndex]})` : `Chọn ${LABELS[p]} (ĐA: ${LABELS[q.correctIndex]})`}
                  </span>
                </div>
                <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  <MathText text={q.prompt} />
                </div>
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
                  <MathText text={q.explanation} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDirectList = (qs: Question[], emptyText: string) =>
    qs.length === 0 ? (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center text-sm text-stone-600 dark:text-stone-400">
        {emptyText}
      </div>
    ) : (
      <div className="space-y-3">
        {qs.map((q) => {
          const picked = directAnswers[q.id];
          const answered = picked !== undefined;
          const ok = answered && picked === q.correctIndex;
          return (
            <div key={q.id} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white">{q.syllabusCode}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${CHAPTER_META[q.chapter].badgeClass}`}>{CHAPTER_META[q.chapter].shortLabel}</span>
                </div>
                <div className="flex gap-1.5">
                  {answered && (
                    <button
                      type="button"
                      onClick={() => clearDirectAnswer(q.id)}
                      className="px-2.5 py-1 rounded-lg text-xs border border-slate-200 dark:border-slate-700 cursor-pointer"
                    >
                      Làm lại
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleBookmark(q.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${bookmarkedIds.includes(q.id) ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' : 'border-slate-200 dark:border-slate-700'}`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${bookmarkedIds.includes(q.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
              <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                <MathText text={q.prompt} />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => recordDirectAnswer(q.id, oIdx, oIdx === q.correctIndex)}
                    className={`text-left rounded-lg border px-3 py-2 text-xs sm:text-sm cursor-pointer ${
                      answered && oIdx === q.correctIndex
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100'
                        : answered && oIdx === picked
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-800 dark:text-stone-100'
                    }`}
                  >
                    <strong>{LABELS[oIdx]}.</strong> <MathText text={opt} />
                  </button>
                ))}
              </div>
              {answered && (
                <div className={`rounded-lg p-3 text-xs sm:text-sm border ${ok ? 'bg-emerald-50 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-100' : 'bg-rose-50 border-rose-200 text-rose-950 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-100'}`}>
                  <MathText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-xs">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {([
            ['exams', FileText, 'Đề thi thử (70p)'],
            ['wrong', AlertTriangle, `Kho câu sai (${wrongIds.length})`],
            ['bookmarks', Bookmark, `Đã đánh dấu (${bookmarkedIds.length})`],
            ['history', History, `Lịch sử (${examHistory.length})`],
          ] as const).map(([id, Icon, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSubTab(id);
                if (id === 'wrong') setWrongSnapshot(wrongIds);
              }}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                subTab === id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {subTab === 'exams' && phase === 'lobby' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
                  Phòng Thi thử IM1025 — Đề 30 câu / 70 phút
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                  Cấu trúc chuẩn: 18 bài tập định lượng (60%) + 12 câu lý thuyết (40%), phủ đủ Ch.4–Ch.8.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = randomSeed + 1;
                  setRandomSeed(next);
                  const e = generateRandomMockExam(ALL_QUESTIONS, next);
                  setCustomExam(e);
                  setHighlightedExamId(e.id);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1e293b] hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer shrink-0"
              >
                <Shuffle className="w-4 h-4" />
                Sinh đề ngẫu nhiên 30 câu
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              {([
                ['exam', 'Thi thật (70 phút, nộp mới chấm)', 'Mô phỏng đúng áp lực phòng thi.'],
                ['practice', 'Luyện tập (chấm ngay từng câu)', 'Xem đáp án & giải thích tức thì khi chọn.'],
              ] as const).map(([m, title, desc]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMode(m)}
                  className={`p-3 rounded-xl border text-left cursor-pointer ${
                    selectedMode === m
                      ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/40 ring-1 ring-indigo-500/30'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="text-sm font-bold text-stone-900 dark:text-stone-100">{title}</div>
                  <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">{desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[...(customExam ? [customExam] : []), ...MOCK_EXAMS].map((exam) => {
              const attempts = examHistory.filter((a) => a.examId === exam.id);
              const best = attempts.length > 0 ? Math.max(...attempts.map((a) => a.score10)) : null;
              return (
                <div
                  key={exam.id}
                  className={`rounded-2xl border p-5 bg-white dark:bg-slate-900 shadow-xs flex flex-col justify-between gap-4 ${
                    highlightedExamId === exam.id ? 'border-indigo-500 ring-2 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {exam.durationMinutes} phút · {exam.questionIds.length} câu
                      </span>
                      {best !== null && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Cao nhất: {best.toFixed(2)}đ
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">{exam.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">{exam.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(exam, selectedMode)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    Bắt đầu ({selectedMode === 'exam' ? 'Thi thật 70p' : 'Luyện tập'})
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'exams' && phase === 'running' && activeExam && activeQs[idx] && (() => {
        const q = activeQs[idx];
        const picked = answers[q.id];
        const showFeedback = activeMode === 'practice' && picked !== undefined;
        return (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 flex flex-wrap items-center justify-between gap-2 sticky top-2 z-10 shadow-xs">
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${secondsLeft <= 300 ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300' : 'bg-slate-100 text-stone-900 border-slate-200 dark:bg-slate-800 dark:text-stone-100 dark:border-slate-700'}`}>
                  <Clock className="w-4 h-4" />
                  {formatTimer(secondsLeft)}
                </span>
                <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                  {Object.keys(answers).length}/{activeQs.length} câu
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPhase('lobby')}
                  className="px-3 py-1.5 rounded-lg text-xs border border-slate-300 dark:border-slate-600 text-stone-700 dark:text-stone-200 cursor-pointer"
                >
                  Thoát
                </button>
                {!confirmSubmit ? (
                  <button
                    type="button"
                    onClick={() => setConfirmSubmit(true)}
                    className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Nộp bài
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submitExam}
                    className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Xác nhận nộp ngay
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 flex flex-wrap gap-1.5">
              {activeQs.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`relative w-8 h-8 rounded-lg text-xs font-bold border cursor-pointer ${
                    i === idx
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : answers[item.id] !== undefined
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {i + 1}
                  {flagged.includes(item.id) && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500" />
                  )}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-sm font-bold text-stone-900 dark:text-stone-100">Câu {idx + 1}/{activeQs.length}</span>
                  <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white">{q.syllabusCode}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${CHAPTER_META[q.chapter].badgeClass}`}>{CHAPTER_META[q.chapter].shortLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFlagged((p) => (p.includes(q.id) ? p.filter((x) => x !== q.id) : [...p, q.id]))}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${flagged.includes(q.id) ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300' : 'border-slate-200 dark:border-slate-700'}`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  Đặt cờ
                </button>
              </div>
              <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
                <MathText text={q.prompt} />
              </div>
              {q.figureId && <FigureViewer figureId={q.figureId} compact />}
              <div className="grid gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const isSel = picked === oIdx;
                  const isRight = oIdx === q.correctIndex;
                  let cls = isSel
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-950 dark:text-indigo-100'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100';
                  if (showFeedback) {
                    if (isRight) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100';
                    else if (isSel) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100';
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`text-left rounded-xl border px-3.5 py-3 flex items-start gap-2.5 cursor-pointer ${cls}`}
                    >
                      <span className="font-bold text-xs mt-0.5">{LABELS[oIdx]}.</span>
                      <span className="text-sm flex-1"><MathText text={opt} /></span>
                    </button>
                  );
                })}
              </div>

              {showFeedback && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3.5 text-xs sm:text-sm space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5 text-stone-900 dark:text-stone-100">
                    {picked === q.correctIndex ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-rose-600" />}
                    {picked === q.correctIndex ? 'Chính xác!' : `Đáp án đúng: ${LABELS[q.correctIndex]}`}
                  </div>
                  <MathText text={q.explanation} />
                  {q.tip && (
                    <div className="flex items-start gap-1.5 text-amber-800 dark:text-amber-300 pt-1">
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                      <MathText text={q.tip} />
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  disabled={idx <= 0}
                  onClick={() => setIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Trước
                </button>
                <button
                  type="button"
                  disabled={idx >= activeQs.length - 1}
                  onClick={() => setIdx((i) => Math.min(activeQs.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Tiếp
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {subTab === 'exams' && phase === 'result' && lastAttempt && renderAttemptReview(lastAttempt, () => setPhase('lobby'))}

      {subTab === 'wrong' && renderDirectList(wrongQs, 'Kho câu sai đang trống — làm rất tốt!')}
      {subTab === 'bookmarks' && renderDirectList(bookmarkedQs, 'Chưa có câu hỏi nào được đánh dấu.')}

      {subTab === 'history' && (
        inspectAttempt ? renderAttemptReview(inspectAttempt, () => setInspectAttempt(null)) : (
          examHistory.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center text-sm text-stone-600 dark:text-stone-400">
              Chưa có lịch sử làm đề.
            </div>
          ) : (
            <div className="space-y-2.5">
              {examHistory.map((a) => (
                <div key={a.id} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-stone-900 dark:text-stone-100">{a.examTitle}</div>
                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      {a.correctCount}/{a.totalCount} câu · {formatTimer(a.durationSeconds)} · {new Date(a.completedAt).toLocaleString('vi-VN')}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-lg font-extrabold ${a.score10 >= 6 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                      {a.score10.toFixed(2)}đ
                    </span>
                    <button
                      type="button"
                      onClick={() => setInspectAttempt(a)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Xem lại
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        )
      )}
    </div>
  );
}

export default ExamRoom;
