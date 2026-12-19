import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  Image as ImageIcon,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { PAST_EXAMS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import {
  CHAPTER_META,
  type PastExam,
  type PastExamChapterTag,
  type PastExamFigure,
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
}> = ({ examId, examTitle, figures, onZoom }) => {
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
                  className="mx-auto max-h-72 w-auto object-contain"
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

export const PastExamsView: React.FC<PastExamsViewProps> = ({
  initialExamId,
  initialQuestionId,
  onClearInitial,
}) => {
  const {
    pastExamProgress,
    togglePastExamSubCheck,
    setPastExamSelfScore,
    togglePastExamCompleted,
  } = useStudyStore();

  const [selectedExamId, setSelectedExamId] = useState<string>(() => {
    if (initialExamId && PAST_EXAMS.some((e) => e.id === initialExamId)) return initialExamId;
    return PAST_EXAMS[0]?.id ?? '';
  });

  const [openAnswerIds, setOpenAnswerIds] = useState<Record<string, boolean>>({});
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const selectedExam = useMemo<PastExam>(
    () => PAST_EXAMS.find((e) => e.id === selectedExamId) ?? PAST_EXAMS[0],
    [selectedExamId]
  );

  const [secondsLeft, setSecondsLeft] = useState<number>(selectedExam.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(selectedExam.durationMinutes * 60);
    setTimerRunning(false);
    setOpenAnswerIds({});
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
    completed: false,
    lastVisitedAt: '',
  };
  const checkedSet = new Set(examProgress.checkedSubKeys);
  const totalExamPoints = selectedExam.questions.reduce((s, q) => s + q.points, 0);
  const selfScoreTotal = selectedExam.questions.reduce(
    (s, q) => s + (examProgress.selfScores[q.id] ?? 0),
    0
  );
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

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 mb-1.5">
              <FileCheck2 className="w-3.5 h-3.5" />
              Kho Đề thi cuối kỳ chính thức ĐHBK TP.HCM (IM1025 / IM2011)
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              {PAST_EXAMS.length} Đề thi thật (HK202 – HK211) &amp; Đáp án kiểm chứng Python
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Giữ nguyên đề gốc, kèm ảnh cắt trực tiếp sơ đồ mạng/bảng số liệu từ PDF và đáp án đối chiếu với key khoa (HK202).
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
          <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-2">
            {PAST_EXAMS.map((exam) => {
              const isSelected = exam.id === selectedExam.id;
              const prog = pastExamProgress[exam.id];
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
                      {exam.hasOfficialKey ? 'ĐA khoa' : 'Kiểm chứng'}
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
                    Ngày thi: {selectedExam.examDate} · Thời gian: {selectedExam.durationMinutes} phút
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
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={toggleAllAnswers}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-pointer"
              >
                {allOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {allOpen ? 'Ẩn tất cả đáp án' : 'Hiện tất cả đáp án'}
              </button>
            </div>

            <div className="px-4 sm:px-6 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-stone-600 dark:text-stone-400">
                Nguồn: {selectedExam.sourceFiles.join(' + ')}
              </span>
              <span className="font-bold text-stone-900 dark:text-stone-100">
                Tự chấm:{' '}
                <span className="text-indigo-700 dark:text-indigo-300">
                  {selfScoreTotal.toFixed(1)} / {totalExamPoints.toFixed(1)} đ
                </span>
              </span>
            </div>
          </section>

          <div className="space-y-4">
            {selectedExam.questions.map((q) => {
              const isOpen = Boolean(openAnswerIds[q.id]);
              const qScore = examProgress.selfScores[q.id];
              const isHighlighted = highlightedQuestionId === q.id;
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
                          const v = e.target.value === '' ? 0 : Math.min(q.points, Math.max(0, Number.parseFloat(e.target.value) || 0));
                          setPastExamSelfScore(selectedExam.id, q.id, v);
                        }}
                        className="w-16 px-2 py-1 rounded-md border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 font-mono text-xs text-right"
                      />
                      <span className="text-stone-500 dark:text-stone-400">/ {q.points}đ</span>
                    </div>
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

                  <div className="space-y-2">
                    {q.subQuestions.map((sub, idx) => {
                      const subKey = `${q.id}::${idx}`;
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
                </article>
              );
            })}
          </div>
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
