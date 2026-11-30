import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MoveHorizontal,
  Sparkles
} from 'lucide-react';
import { STORY_CARDS } from '../data/storybookData';
import { StorybookImage } from './StorybookImage';

interface StoryDeckProps {
  activeIndex: number;
  visitedChapters: number[];
  onSelectChapter: (index: number) => void;
  onGoToQuiz: () => void;
}

const SWIPE_OFFSET_THRESHOLD = 64;
const SWIPE_VELOCITY_THRESHOLD = 320;

export function StoryDeck({
  activeIndex,
  visitedChapters,
  onSelectChapter,
  onGoToQuiz
}: StoryDeckProps) {
  const [direction, setDirection] = useState<number>(1);
  const currentCard = STORY_CARDS[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === STORY_CARDS.length - 1;
  const allVisited = visitedChapters.length >= STORY_CARDS.length;

  const goPrev = () => {
    if (isFirst) return;
    setDirection(-1);
    onSelectChapter(activeIndex - 1);
  };

  const goNext = () => {
    if (isLast) return;
    setDirection(1);
    onSelectChapter(activeIndex + 1);
  };

  const jumpTo = (targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    setDirection(targetIndex > activeIndex ? 1 : -1);
    onSelectChapter(targetIndex);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipedLeft =
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD;
    const swipedRight =
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD;

    if (swipedLeft && !isLast) {
      goNext();
    } else if (swipedRight && !isFirst) {
      goPrev();
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && activeIndex < STORY_CARDS.length - 1) {
        setDirection(1);
        onSelectChapter(activeIndex + 1);
      } else if (event.key === 'ArrowLeft' && activeIndex > 0) {
        setDirection(-1);
        onSelectChapter(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onSelectChapter]);

  return (
    <section aria-label="Birthday Seaweed Soup Story Cards" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-sm text-[#5a6b58] mb-1">
            Illustrated Storybook · 4 Chapters
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1f2e22]">
            Why Koreans Eat Seaweed Soup on Birthdays
          </h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#5a6b58] shrink-0">
          <MoveHorizontal className="w-4 h-4 text-[#2d5a42]" aria-hidden="true" />
          <span>Swipe card or use arrows</span>
        </div>
      </div>

      {/* Open-book 2-column spread on desktop, swipe-first vertical card on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Swipeable Illustrated Story Card */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] storybook-shadow">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.article
                key={currentCard.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 44 : -44 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -44 : 44 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                className="p-4 sm:p-6 cursor-grab active:cursor-grabbing touch-pan-y"
              >
                <StorybookImage
                  src={currentCard.imageSrc}
                  alt={currentCard.imageAlt}
                  caption={currentCard.title}
                />

                <div className="pt-5 sm:pt-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5a6b58] tabular-nums">
                    <span className="font-medium text-[#2d5a42]">
                      {currentCard.chapterLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentCard.themeTopic}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-[1.75rem] leading-snug font-semibold text-[#1f2e22]">
                    {currentCard.title}
                  </h2>

                  <p className="text-base sm:text-[1.0625rem] font-medium leading-relaxed text-[#2d5a42]">
                    {currentCard.lead}
                  </p>

                  <p className="text-[15px] sm:text-base leading-relaxed text-[#3f4d41]">
                    {currentCard.body}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>

            {/* Bottom swipe & chapter pagination bar */}
            <div className="px-4 sm:px-6 py-4 border-t border-[#e5ecdd] bg-[#faf6ed]/60 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={isFirst}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#d7e0ce] bg-[#fffdf8] text-sm font-medium text-[#1f2e22] hover:bg-[#ebf1e5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Story card chapters"
              >
                {STORY_CARDS.map((card, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Chapter ${card.chapterNumber}: ${card.title}`}
                      onClick={() => jumpTo(index)}
                      className="min-h-[44px] min-w-[28px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42] rounded-lg"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-200 ${
                          isActive
                            ? 'w-7 bg-[#2d5a42]'
                            : visitedChapters.includes(index)
                              ? 'w-2.5 bg-[#8ca892]'
                              : 'w-2.5 bg-[#d7e0ce]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {isLast ? (
                <button
                  type="button"
                  onClick={onGoToQuiz}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#2d5a42] text-sm font-medium text-[#fffdf8] hover:bg-[#224633] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
                >
                  <span>Take Quiz</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#2d5a42] text-sm font-medium text-[#fffdf8] hover:bg-[#224633] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Companion Notes & Chapter Index */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Cultural Note & Key Takeaway */}
          <div className="rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#2d5a42]">
                Cultural Note
              </p>
              <p className="text-[15px] leading-relaxed text-[#3f4d41]">
                {currentCard.culturalNote}
              </p>
            </div>

            <div className="h-px bg-[#e5ecdd]" />

            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#9a6523]">
                Remember This
              </p>
              <p className="text-[15px] leading-relaxed font-medium text-[#1f2e22]">
                {currentCard.keyTakeaway}
              </p>
            </div>
          </div>

          {/* Chapter Guide List */}
          <div className="rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#1f2e22]">
                Storybook Chapters
              </h3>
              <span className="text-xs text-[#5a6b58] tabular-nums">
                {visitedChapters.length} of {STORY_CARDS.length} read
              </span>
            </div>

            <div className="divide-y divide-[#ebf1e5]">
              {STORY_CARDS.map((card, index) => {
                const isActive = index === activeIndex;
                const isVisited = visitedChapters.includes(index);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => jumpTo(index)}
                    className={`w-full min-h-[48px] py-3 px-3 -mx-3 rounded-xl text-left flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42] ${
                      isActive
                        ? 'bg-[#ebf1e5] text-[#1f2e22]'
                        : 'hover:bg-[#faf6ed] text-[#3f4d41]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#5a6b58] tabular-nums">
                        0{card.chapterNumber}. {card.themeTopic}
                      </p>
                      <p
                        className={`text-sm truncate mt-0.5 ${
                          isActive ? 'font-semibold text-[#1f2e22]' : 'font-medium'
                        }`}
                      >
                        {card.title}
                      </p>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs ${
                        isVisited
                          ? 'bg-[#2d5a42] text-[#fffdf8]'
                          : 'border border-[#d7e0ce] text-[#5a6b58]'
                      }`}
                      aria-label={isVisited ? 'Chapter read' : 'Unread chapter'}
                    >
                      {isVisited ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        card.chapterNumber
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {allVisited && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onGoToQuiz}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#ebf1e5] hover:bg-[#dfe9d5] border border-[#c8d8be] text-[#1f2e22] text-sm font-semibold transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
                >
                  <Sparkles className="w-4 h-4 text-[#2d5a42]" aria-hidden="true" />
                  <span>All 4 chapters read — Try the Myth or Fact Quiz</span>
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
