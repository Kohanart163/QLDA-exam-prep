import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lightbulb,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { FLASHCARDS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import { CHAPTER_IDS, CHAPTER_META, type ChapterId } from '../types';
import MathText from './MathText';

export const FlashcardsView: React.FC = () => {
  const { masteredFlashcardIds, toggleMasteredFlashcard } = useStudyStore();
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [shuffleOrder, setShuffleOrder] = useState<string[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const masteredSet = useMemo(() => new Set(masteredFlashcardIds), [masteredFlashcardIds]);

  const deck = useMemo(() => {
    let base = FLASHCARDS.filter((c) => {
      if (chapterFilter !== 'all' && c.chapter !== chapterFilter) return false;
      if (onlyUnmastered && masteredSet.has(c.id)) return false;
      return true;
    });
    if (shuffleOrder) {
      const rank = new Map(shuffleOrder.map((id, i) => [id, i]));
      base = [...base].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
    }
    return base;
  }, [chapterFilter, onlyUnmastered, masteredSet, shuffleOrder]);

  useEffect(() => {
    setCurrentIdx(0);
    setFlipped(false);
  }, [chapterFilter, onlyUnmastered, shuffleOrder]);

  useEffect(() => {
    if (currentIdx >= deck.length && deck.length > 0) {
      setCurrentIdx(deck.length - 1);
    }
  }, [deck.length, currentIdx]);

  const card = deck[currentIdx];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        if (currentIdx < deck.length - 1) {
          setCurrentIdx((i) => i + 1);
          setFlipped(false);
        }
      } else if (e.code === 'ArrowLeft') {
        if (currentIdx > 0) {
          setCurrentIdx((i) => i - 1);
          setFlipped(false);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIdx, deck.length]);

  const handleShuffle = () => {
    const ids = FLASHCARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffleOrder(ids);
  };

  const masteredPct =
    FLASHCARDS.length > 0 ? Math.round((masteredFlashcardIds.length / FLASHCARDS.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Flashcards Ghi nhớ nhanh ({FLASHCARDS.length} thẻ trọng tâm)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Nhấn vào thẻ hoặc phím <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[11px]">Space</code> để lật mặt sau · Dùng <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[11px]">← / →</code> để chuyển thẻ.
            </p>
          </div>
          <div className="shrink-0 min-w-[200px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              <span>Đã thuộc</span>
              <span className="text-emerald-700 dark:text-emerald-300">
                {masteredFlashcardIds.length}/{FLASHCARDS.length} ({masteredPct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${masteredPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setChapterFilter('all')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                chapterFilter === 'all'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              Tất cả ({FLASHCARDS.length})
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

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyUnmastered((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                onlyUnmastered
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              Chỉ thẻ chưa thuộc
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-800 dark:text-stone-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Trộn thẻ
            </button>
          </div>
        </div>
      </section>

      {!card ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500" />
          <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">
            Bạn đã thuộc hết các thẻ trong bộ lọc này!
          </p>
          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered(false);
              setChapterFilter('all');
            }}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
          >
            Xem lại toàn bộ {FLASHCARDS.length} thẻ
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Card */}
          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative w-full min-h-[290px] sm:min-h-[320px] transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-md flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${CHAPTER_META[card.chapter].badgeClass}`}
                    >
                      {CHAPTER_META[card.chapter].shortLabel}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-stone-600 dark:text-stone-300">
                      {card.category}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                    Mặt trước · {currentIdx + 1}/{deck.length}
                  </span>
                </div>

                <div className="text-center py-6">
                  <div className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 leading-relaxed">
                    <MathText text={card.front} />
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Nhấn để xem đáp án &amp; công thức</span>
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50/80 dark:bg-slate-900 p-6 sm:p-8 shadow-md flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                    Đáp án · {card.category}
                  </span>
                  <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                    Mặt sau · {currentIdx + 1}/{deck.length}
                  </span>
                </div>

                <div className="space-y-3 py-3">
                  <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100 leading-relaxed">
                    <MathText text={card.back} />
                  </div>
                  {card.formula && (
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-800 px-3 py-2 text-center text-stone-900 dark:text-stone-100">
                      <MathText text={`$$${card.formula}$$`} />
                    </div>
                  )}
                  {card.tip && (
                    <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/40 px-3 py-2 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <MathText text={card.tip} />
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Nhấn để lật lại câu hỏi</span>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx <= 0}
              onClick={() => {
                setCurrentIdx((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-800 dark:text-stone-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Trước
            </button>

            <button
              type="button"
              onClick={() => toggleMasteredFlashcard(card.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                masteredSet.has(card.id)
                  ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                  : 'bg-white dark:bg-slate-800 text-stone-800 dark:text-stone-100 border-emerald-300 dark:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {masteredSet.has(card.id) ? 'Đã thuộc thẻ này' : 'Đánh dấu đã thuộc'}
            </button>

            <button
              type="button"
              disabled={currentIdx >= deck.length - 1}
              onClick={() => {
                setCurrentIdx((i) => Math.min(deck.length - 1, i + 1));
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Tiếp
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashcardsView;
