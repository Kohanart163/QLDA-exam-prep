import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  LayoutGrid,
  Lightbulb,
  Play,
  RotateCcw,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import { CHAPTER_IDS, CHAPTER_META, type ChapterId, type FrequencyLevel, type Question } from '../types';
import { FigureViewer } from './FigureViewer';
import { MathText } from './MathText';

export interface TheoryPracticeProps {
  initialMode?: 'all' | 'top20' | 'speed30' | 'wrong';
  onClearInitialMode?: () => void;
}

type PracticeMode = 'all' | 'top20' | 'speed30' | 'wrong';
const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const SPEED_SECONDS = 15 * 60;

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function TheoryPractice({ initialMode, onClearInitialMode }: TheoryPracticeProps) {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    recordDirectAnswer,
    clearDirectAnswer,
    recordExamResult,
    toggleBookmark,
  } = useStudyStore();

  const [mode, setMode] = useState<PracticeMode>(initialMode ?? 'all');
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [freqFilter, setFreqFilter] = useState<'all' | FrequencyLevel>('all');
  const [focusIdx, setFocusIdx] = useState(0);
  const [wrongSnapshot, setWrongSnapshot] = useState<string[]>([]);

  // Speed 30 (15 min — exact HCMUT LMS theory timer)
  const [speedPhase, setSpeedPhase] = useState<'ready' | 'running' | 'finished'>('ready');
  const [speedQs, setSpeedQs] = useState<Question[]>([]);
  const [speedAns, setSpeedAns] = useState<Record<string, number>>({});
  const [speedIdx, setSpeedIdx] = useState(0);
  const [speedLeft, setSpeedLeft] = useState(SPEED_SECONDS);
  const [speedScore, setSpeedScore] = useState<{ correct: number; total: number; score10: number } | null>(null);

  const theoryQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.kind === 'theory'),
    []
  );

  useEffect(() => {
    if (!initialMode) return;
    setMode(initialMode);
    setFocusIdx(0);
    if (initialMode === 'wrong') {
      setWrongSnapshot(theoryQuestions.filter((q) => wrongIds.includes(q.id)).map((q) => q.id));
    }
    onClearInitialMode?.();
  }, [initialMode, onClearInitialMode, wrongIds, theoryQuestions]);

  const top20 = useMemo(() => {
    const rank = (f: FrequencyLevel) => (f === 'Rất hay ra' ? 0 : f === 'Hay ra' ? 1 : 2);
    return [...theoryQuestions].sort((a, b) => rank(a.frequency) - rank(b.frequency)).slice(0, 20);
  }, [theoryQuestions]);

  const list = useMemo(() => {
    if (mode === 'top20') return top20;
    if (mode === 'wrong') {
      const ids = new Set(
        wrongSnapshot.length > 0
          ? wrongSnapshot
          : theoryQuestions.filter((q) => wrongIds.includes(q.id)).map((q) => q.id)
      );
      return theoryQuestions.filter((q) => ids.has(q.id));
    }
    return theoryQuestions.filter((q) => {
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (freqFilter !== 'all' && q.frequency !== freqFilter) return false;
      return true;
    });
  }, [mode, top20, wrongSnapshot, wrongIds, chapterFilter, freqFilter, theoryQuestions]);

  useEffect(() => {
    if (focusIdx >= list.length && list.length > 0) setFocusIdx(list.length - 1);
  }, [list.length, focusIdx]);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of theoryQuestions) {
      if (wrongIds.includes(q.id)) wrong++;
      const a = directAnswers[q.id];
      if (a !== undefined) {
        answered++;
        if (a === q.correctIndex) correct++;
      }
    }
    return { total: theoryQuestions.length, answered, correct, wrong };
  }, [directAnswers, wrongIds, theoryQuestions]);

  const finishSpeed = () => {
    const elapsed = SPEED_SECONDS - speedLeft;
    let correctCount = 0;
    const chapterStats: Record<ChapterId, { correct: number; total: number }> = {
      CH4: { correct: 0, total: 0 },
      CH5: { correct: 0, total: 0 },
      CH6: { correct: 0, total: 0 },
      CH7: { correct: 0, total: 0 },
      CH8: { correct: 0, total: 0 },
    };
    const results: Array<{ questionId: string; isCorrect: boolean }> = [];
    for (const q of speedQs) {
      const ok = speedAns[q.id] === q.correctIndex;
      if (ok) correctCount++;
      chapterStats[q.chapter].total++;
      if (ok) chapterStats[q.chapter].correct++;
      results.push({ questionId: q.id, isCorrect: ok });
    }
    const total = speedQs.length || 30;
    const score10 = Number(((correctCount / total) * 10).toFixed(2));
    setSpeedScore({ correct: correctCount, total, score10 });
    setSpeedPhase('finished');
    recordExamResult(
      {
        id: `speed30-${Date.now()}`,
        examId: 'theory-speed-30',
        examTitle: 'Thi tốc độ Lý thuyết 30 câu (15 phút)',
        mode: 'exam',
        completedAt: new Date().toISOString(),
        durationSeconds: elapsed,
        score10,
        correctCount,
        totalCount: total,
        chapterStats,
        answers: { ...speedAns },
      },
      results
    );
  };

  useEffect(() => {
    if (mode !== 'speed30' || speedPhase !== 'running') return;
    const t = window.setInterval(() => {
      setSpeedLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, speedPhase]);

  useEffect(() => {
    if (mode === 'speed30' && speedPhase === 'running' && speedLeft === 0) finishSpeed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speedLeft, mode, speedPhase]);

  const startSpeed = () => {
    const pool = [...theoryQuestions].sort(() => Math.random() - 0.5).slice(0, 30);
    setSpeedQs(pool);
    setSpeedAns({});
    setSpeedIdx(0);
    setSpeedLeft(SPEED_SECONDS);
    setSpeedScore(null);
    setSpeedPhase('running');
  };

  const currentQ = list[focusIdx];

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              Ôn Lý thuyết Active Recall ({stats.total} câu chuẩn L.O.1)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              Chọn đáp án trực tiếp để chấm điểm, xem giải thích &amp; mẹo nhớ nhanh. Đã bao gồm câu Đúng/Sai và trắc nghiệm BKU.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-stone-800 dark:text-stone-200 border border-slate-200 dark:border-slate-700">
              Đã làm: {stats.answered}/{stats.total}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              Đúng: {stats.correct}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
              Sai: {stats.wrong}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            { id: 'all' as const, icon: LayoutGrid, title: `Tất cả ${stats.total} câu`, sub: 'Lọc theo chương, tần suất' },
            { id: 'top20' as const, icon: Flame, title: 'Top 20 hay ra nhất', sub: 'Ưu tiên câu lặp lại 3/3 đề' },
            { id: 'speed30' as const, icon: Zap, title: 'Thi tốc độ 30 câu (15p)', sub: 'Đúng áp lực phần LT đề thi' },
            { id: 'wrong' as const, icon: AlertCircle, title: `Ôn câu sai (${stats.wrong})`, sub: 'Làm đúng tự gỡ khỏi kho' },
          ].map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  setFocusIdx(0);
                  if (m.id === 'wrong') {
                    setWrongSnapshot(theoryQuestions.filter((q) => wrongIds.includes(q.id)).map((q) => q.id));
                  }
                }}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer ${
                  active
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-800 dark:text-stone-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <div>
                  <div className="text-sm font-semibold">{m.title}</div>
                  <div className={`text-xs ${active ? 'text-indigo-100' : 'text-stone-500 dark:text-stone-400'}`}>
                    {m.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {mode === 'speed30' ? (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
          {speedPhase === 'ready' && (
            <div className="text-center space-y-4 py-4">
              <Clock className="w-12 h-12 mx-auto text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                Thi tốc độ Lý thuyết: 30 câu / 15 phút
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 max-w-lg mx-auto">
                Mô phỏng đúng áp lực phần trắc nghiệm lý thuyết 15 phút đầu giờ của môn IM1025 HCMUT.
              </p>
              <button
                type="button"
                onClick={startSpeed}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Bắt đầu (15:00)
              </button>
            </div>
          )}

          {speedPhase === 'running' && speedQs[speedIdx] && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold bg-slate-100 dark:bg-slate-800 text-stone-900 dark:text-stone-100">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  {formatClock(speedLeft)}
                </span>
                <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                  Đã chọn {Object.keys(speedAns).length}/{speedQs.length}
                </span>
                <button
                  type="button"
                  onClick={finishSpeed}
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Nộp bài
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {speedQs.map((q, i) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setSpeedIdx(i)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold border cursor-pointer ${
                      i === speedIdx
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : speedAns[q.id] !== undefined
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              {(() => {
                const q = speedQs[speedIdx];
                return (
                  <div className="space-y-3 pt-2">
                    <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
                      <span className="font-bold mr-2">Câu {speedIdx + 1}:</span>
                      <MathText text={q.prompt} />
                    </div>
                    <div className="grid gap-2">
                      {q.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSpeedAns((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`text-left rounded-lg border px-3.5 py-2.5 flex items-start gap-2.5 cursor-pointer ${
                            speedAns[q.id] === idx
                              ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-950 dark:text-indigo-100'
                              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-800 dark:text-stone-100'
                          }`}
                        >
                          <span className="font-bold text-xs mt-0.5">{OPTION_LABELS[idx]}.</span>
                          <span className="text-sm">
                            <MathText text={opt} />
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        disabled={speedIdx <= 0}
                        onClick={() => setSpeedIdx((i) => Math.max(0, i - 1))}
                        className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        ← Trước
                      </button>
                      <button
                        type="button"
                        disabled={speedIdx >= speedQs.length - 1}
                        onClick={() => setSpeedIdx((i) => Math.min(speedQs.length - 1, i + 1))}
                        className="px-3.5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        Tiếp →
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {speedPhase === 'finished' && speedScore && (
            <div className="text-center space-y-4 py-4">
              <Trophy className="w-12 h-12 mx-auto text-amber-500" />
              <div className="text-3xl font-extrabold text-stone-900 dark:text-stone-100">
                {speedScore.score10.toFixed(2)} / 10
              </div>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                Đúng {speedScore.correct}/{speedScore.total} câu. Các câu làm sai đã được tự động thêm vào Kho câu sai.
              </p>
              <button
                type="button"
                onClick={startSpeed}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
              >
                Thi lượt mới
              </button>
            </div>
          )}
        </section>
      ) : (
        <div className="space-y-4">
          {mode === 'all' && (
            <div className="flex flex-wrap gap-2">
              <select
                value={chapterFilter}
                onChange={(e) => {
                  setChapterFilter(e.target.value as 'all' | ChapterId);
                  setFocusIdx(0);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-stone-900 dark:text-stone-100 border border-slate-200 dark:border-slate-700"
              >
                <option value="all">Mọi chương</option>
                {CHAPTER_IDS.map((ch) => (
                  <option key={ch} value={ch}>
                    {CHAPTER_META[ch].label}
                  </option>
                ))}
              </select>
              <select
                value={freqFilter}
                onChange={(e) => {
                  setFreqFilter(e.target.value as 'all' | FrequencyLevel);
                  setFocusIdx(0);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-stone-900 dark:text-stone-100 border border-slate-200 dark:border-slate-700"
              >
                <option value="all">Mọi tần suất</option>
                <option value="Rất hay ra">Rất hay ra</option>
                <option value="Hay ra">Hay ra</option>
                <option value="Đã ra">Đã ra</option>
              </select>
            </div>
          )}

          {!currentQ ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center text-sm text-stone-600 dark:text-stone-400">
              Không có câu hỏi nào trong danh sách hiện tại.
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
              {(() => {
                const picked = directAnswers[currentQ.id];
                const isAnswered = picked !== undefined;
                const isCorrect = isAnswered && picked === currentQ.correctIndex;
                const isBm = bookmarkedIds.includes(currentQ.id);
                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200">
                          {focusIdx + 1}/{list.length}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white dark:bg-slate-700">
                          {currentQ.syllabusCode}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${CHAPTER_META[currentQ.chapter].badgeClass}`}>
                          {CHAPTER_META[currentQ.chapter].shortLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                          {currentQ.frequency}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {isAnswered && (
                          <button
                            type="button"
                            onClick={() => clearDirectAnswer(currentQ.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Làm lại
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleBookmark(currentQ.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                            isBm
                              ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-600 dark:text-stone-300'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBm ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      {currentQ.subtopic} · {currentQ.source}
                    </div>
                    <div className="text-base sm:text-lg font-medium text-stone-900 dark:text-stone-100">
                      <MathText text={currentQ.prompt} />
                    </div>
                    {currentQ.figureId && <FigureViewer figureId={currentQ.figureId} compact />}

                    <div className="grid gap-2.5">
                      {currentQ.options.map((opt, idx) => {
                        const isSel = picked === idx;
                        const isRight = idx === currentQ.correctIndex;
                        let cls =
                          'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 text-stone-900 dark:text-stone-100 hover:border-indigo-400';
                        if (isAnswered) {
                          if (isRight) {
                            cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500/40';
                          } else if (isSel) {
                            cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 ring-1 ring-rose-500/40';
                          } else {
                            cls = 'border-slate-200 dark:border-slate-800 text-stone-500 dark:text-stone-400 opacity-75';
                          }
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => recordDirectAnswer(currentQ.id, idx, isRight)}
                            className={`text-left rounded-xl border px-3.5 py-3 flex items-start gap-3 ${isAnswered ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
                          >
                            <span className="shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-stone-700 dark:text-stone-200">
                              {OPTION_LABELS[idx]}
                            </span>
                            <span className="flex-1 text-sm">
                              <MathText text={opt} />
                            </span>
                            {isAnswered && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                            {isAnswered && isSel && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="space-y-2.5 pt-2">
                        <div
                          className={`rounded-xl border p-3.5 text-sm ${
                            isCorrect
                              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-100'
                              : 'bg-rose-50/80 border-rose-200 text-rose-950 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-100'
                          }`}
                        >
                          <div className="font-semibold mb-1">
                            {isCorrect ? 'Chính xác!' : `Đáp án đúng: ${OPTION_LABELS[currentQ.correctIndex]}`}
                          </div>
                          <MathText text={currentQ.explanation} />
                        </div>
                        {currentQ.tip && (
                          <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-3 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <span>
                              <strong>Mẹo nhớ:</strong> <MathText text={currentQ.tip} />
                            </span>
                          </div>
                        )}
                      </div>
                    )}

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
                        disabled={focusIdx >= list.length - 1}
                        onClick={() => setFocusIdx((i) => Math.min(list.length - 1, i + 1))}
                        className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        Câu tiếp
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TheoryPractice;
