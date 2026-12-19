import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { ESSAY_MODELS } from '../data';
import { CHAPTER_IDS, CHAPTER_META, type ChapterId } from '../types';
import { FigureViewer } from './FigureViewer';
import { MathText } from './MathText';

export function EssayGuide() {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [selectedId, setSelectedId] = useState<string>(ESSAY_MODELS[0]?.id ?? '');
  const [selfTest, setSelfTest] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);

  const filtered = useMemo(
    () => (chapterFilter === 'all' ? ESSAY_MODELS : ESSAY_MODELS.filter((m) => m.chapter === chapterFilter)),
    [chapterFilter]
  );

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((m) => m.id === selectedId)) {
      setSelectedId(filtered[0].id);
    }
  }, [filtered, selectedId]);

  useEffect(() => {
    setRevealed([]);
  }, [selectedId, selfTest]);

  const idx = filtered.findIndex((m) => m.id === selectedId);
  const essay = filtered[idx >= 0 ? idx : 0];
  const totalPts = essay ? Math.round(essay.steps.reduce((s, st) => s + st.points, 0) * 100) / 100 : 0;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            {ESSAY_MODELS.length} Bài Tự luận Mẫu &amp; Rubric Chấm điểm (10đ)
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
            Trình bày từng bước chuẩn phòng thi (AON, PERT, Crashing, Nguồn lực, EVM, FMEA, Kết thúc DA) kèm lỗi hay mất điểm.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setChapterFilter('all')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            Tất cả ({ESSAY_MODELS.length})
          </button>
          {CHAPTER_IDS.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setChapterFilter(ch)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                chapterFilter === ch
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              {CHAPTER_META[ch].shortLabel}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-xs space-y-2">
          <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Danh sách ({filtered.length})
          </div>
          <div className="space-y-2 max-h-[65vh] overflow-y-auto pr-0.5">
            {filtered.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left rounded-xl border p-3 cursor-pointer ${
                  essay?.id === item.id
                    ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50 ring-1 ring-indigo-500/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60'
                }`}
              >
                <div className="flex flex-wrap gap-1.5 mb-1">
                  <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#1e293b] text-white dark:bg-slate-700">
                    {item.syllabusCode}
                  </span>
                  <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded border ${CHAPTER_META[item.chapter].badgeClass}`}>
                    {CHAPTER_META[item.chapter].shortLabel}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-2">
                  {i + 1}. {item.title}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {essay && (
            <>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-1.5">
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white">
                        {essay.syllabusCode}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${CHAPTER_META[essay.chapter].badgeClass}`}>
                        {CHAPTER_META[essay.chapter].label}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200">
                        {totalPts} điểm
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
                      {essay.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelfTest((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      selfTest
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {selfTest ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {selfTest ? 'Hiện toàn bộ' : 'Tự giải (ẩn bước)'}
                  </button>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 p-4 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    Đề bài
                  </div>
                  <div className="text-sm sm:text-base text-stone-900 dark:text-stone-100">
                    <MathText text={essay.problemStatement} />
                  </div>
                </div>

                {essay.figureIds && essay.figureIds.length > 0 && (
                  <div className={`grid gap-3 ${essay.figureIds.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                    {essay.figureIds.map((fid) => (
                      <FigureViewer key={fid} figureId={fid} compact />
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-3">
                {essay.steps.map((st, sIdx) => {
                  const show = !selfTest || revealed.includes(sIdx);
                  return (
                    <div
                      key={sIdx}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 overflow-hidden"
                    >
                      <div className="px-4 py-2.5 bg-slate-100/80 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100">
                          Bước {sIdx + 1}: {st.stepTitle}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">
                            +{st.points}đ
                          </span>
                          {selfTest && (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealed((p) => (p.includes(sIdx) ? p.filter((x) => x !== sIdx) : [...p, sIdx]))
                              }
                              className="text-xs font-semibold px-2 py-0.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-stone-700 dark:text-stone-200 cursor-pointer"
                            >
                              {show ? 'Ẩn' : 'Xem'}
                            </button>
                          )}
                        </div>
                      </div>
                      {show ? (
                        <div className="p-4 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
                          <MathText text={st.content} />
                        </div>
                      ) : (
                        <div className="p-4 text-xs italic text-stone-500 dark:text-stone-400">
                          Đang ẩn để bạn tự giải nháp…
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="rounded-xl border-2 border-emerald-400 dark:border-emerald-600 bg-emerald-50/90 dark:bg-emerald-950/40 p-4 space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Đáp số chuẩn
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-emerald-950 dark:text-emerald-100">
                    <MathText text={essay.finalAnswer} />
                  </div>
                </div>

                <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 space-y-1.5">
                  <div className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    Lỗi hay bị trừ điểm
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
                    {essay.commonMistakes.map((m, mi) => (
                      <li key={mi}>
                        <MathText text={m} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={idx <= 0}
                    onClick={() => idx > 0 && setSelectedId(filtered[idx - 1].id)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Bài trước
                  </button>
                  <button
                    type="button"
                    disabled={idx < 0 || idx >= filtered.length - 1}
                    onClick={() => idx < filtered.length - 1 && setSelectedId(filtered[idx + 1].id)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    Bài tiếp
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default EssayGuide;
