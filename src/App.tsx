/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BookOpen, HelpCircle, Languages, RotateCcw } from 'lucide-react';
import {
  ENGLISH_EXPRESSIONS,
  QUIZ_QUESTIONS,
  STORY_CARDS
} from './data/storybookData';
import { StoryDeck } from './components/StoryDeck';
import { MythOrFactQuiz } from './components/MythOrFactQuiz';
import { ExpressionsReview } from './components/ExpressionsReview';

type SectionId = 'story' | 'quiz' | 'expressions';

interface SavedProgress {
  visitedChapters: number[];
  quizAnswers: Record<string, boolean>;
  quizCompleted: boolean;
  practicedExpressions: string[];
}

const STORAGE_KEY = 'seaweed-soup-secrets-progress-v1';

const DEFAULT_PROGRESS: SavedProgress = {
  visitedChapters: [0],
  quizAnswers: {},
  quizCompleted: false,
  practicedExpressions: []
};

function loadProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      visitedChapters:
        Array.isArray(parsed.visitedChapters) && parsed.visitedChapters.length > 0
          ? parsed.visitedChapters
          : [0],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object'
          ? parsed.quizAnswers
          : {},
      quizCompleted: Boolean(parsed.quizCompleted),
      practicedExpressions: Array.isArray(parsed.practicedExpressions)
        ? parsed.practicedExpressions
        : []
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('story');
  const [storyIndex, setStoryIndex] = useState<number>(0);
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [progress]);

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (index: number) => {
    setStoryIndex(index);
    setProgress((prev) => ({
      ...prev,
      visitedChapters: prev.visitedChapters.includes(index)
        ? prev.visitedChapters
        : [...prev.visitedChapters, index]
    }));
  };

  const handleGoToChapterFromQuiz = (chapterIndex: number) => {
    handleSelectChapter(chapterIndex);
    navigateTo('story');
  };

  const handleAnswerQuiz = (questionId: string, chosenIsFact: boolean) => {
    setProgress((prev) => {
      if (prev.quizAnswers[questionId] !== undefined) return prev;
      return {
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [questionId]: chosenIsFact
        }
      };
    });
  };

  const handleNextQuizQuestion = () => {
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      setQuizIndex((prev) => prev + 1);
    } else {
      setProgress((prev) => ({ ...prev, quizCompleted: true }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRetakeQuiz = () => {
    setQuizIndex(0);
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {},
      quizCompleted: false
    }));
  };

  const handleTogglePracticed = (expressionId: string) => {
    setProgress((prev) => {
      const exists = prev.practicedExpressions.includes(expressionId);
      return {
        ...prev,
        practicedExpressions: exists
          ? prev.practicedExpressions.filter((id) => id !== expressionId)
          : [...prev.practicedExpressions, expressionId]
      };
    });
  };

  const handleResetAll = () => {
    setStoryIndex(0);
    setQuizIndex(0);
    setProgress(DEFAULT_PROGRESS);
    setActiveSection('story');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quizCorrectCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    const answer = progress.quizAnswers[q.id];
    return answer !== undefined && answer === q.isFact ? acc + 1 : acc;
  }, 0);

  const primaryCta =
    activeSection === 'story'
      ? { label: 'Take Quiz', action: () => navigateTo('quiz') }
      : activeSection === 'quiz'
        ? { label: 'Expressions', action: () => navigateTo('expressions') }
        : { label: 'Read Story', action: () => navigateTo('story') };

  const navItems: { id: SectionId; label: string; mobileLabel: string; icon: typeof BookOpen }[] = [
    { id: 'story', label: 'Story Cards', mobileLabel: 'Story', icon: BookOpen },
    { id: 'quiz', label: 'Myth or Fact', mobileLabel: 'Quiz', icon: HelpCircle },
    { id: 'expressions', label: 'Expressions', mobileLabel: 'Phrases', icon: Languages }
  ];

  return (
    <div className="min-h-dvh flex flex-col text-[#1f2e22]">
      {/* Top Bar: Clean 3-zone contract; static on mobile to stay well under 15% sticky cap */}
      <header className="md:sticky md:top-0 z-30 bg-[#faf6ed]/95 md:backdrop-blur-md border-b border-[#dde5d5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('story')}
            className="font-serif text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#1f2e22] hover:text-[#2d5a42] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42] rounded-md"
          >
            Seaweed Soup Secrets
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2d5a42] ${
                    isActive
                      ? 'text-[#1f2e22] border-[#2d5a42] font-semibold'
                      : 'text-[#5a6b58] border-transparent hover:text-[#1f2e22] hover:border-[#c8d6be]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single contextual primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={primaryCta.action}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#2d5a42] hover:bg-[#224633] text-xs sm:text-sm font-semibold text-[#fffdf8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
            >
              {primaryCta.label}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 md:pb-14">
        {/* Quiet unboxed progress summary */}
        <div
          aria-label="Learning progress"
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5a6b58] pb-5 mb-6 border-b border-[#e4ecdc] tabular-nums"
        >
          <span>
            Stories read:{' '}
            <strong className="font-semibold text-[#1f2e22]">
              {progress.visitedChapters.length}/{STORY_CARDS.length}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Quiz score:{' '}
            <strong className="font-semibold text-[#1f2e22]">
              {quizCorrectCount}/{QUIZ_QUESTIONS.length}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Expressions practiced:{' '}
            <strong className="font-semibold text-[#1f2e22]">
              {progress.practicedExpressions.length}/{ENGLISH_EXPRESSIONS.length}
            </strong>
          </span>
        </div>

        {activeSection === 'story' && (
          <StoryDeck
            activeIndex={storyIndex}
            visitedChapters={progress.visitedChapters}
            onSelectChapter={handleSelectChapter}
            onGoToQuiz={() => navigateTo('quiz')}
          />
        )}

        {activeSection === 'quiz' && (
          <MythOrFactQuiz
            currentIndex={quizIndex}
            answers={progress.quizAnswers}
            isCompleted={progress.quizCompleted}
            onAnswer={handleAnswerQuiz}
            onNext={handleNextQuizQuestion}
            onRetake={handleRetakeQuiz}
            onGoToChapter={handleGoToChapterFromQuiz}
            onGoToExpressions={() => navigateTo('expressions')}
          />
        )}

        {activeSection === 'expressions' && (
          <ExpressionsReview
            practicedIds={progress.practicedExpressions}
            onTogglePracticed={handleTogglePracticed}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#dde5d5] bg-[#f4efe3]/60 mb-16 md:mb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5a6b58]">
          <p>
            Seaweed Soup Secrets · A Cultural Storybook for Exchange Students in Korea
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="min-h-[40px] px-3 py-1.5 rounded-lg hover:bg-[#ebf1e5] text-[#3f4d41] font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Progress</span>
          </button>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (Ergonomic thumb zone, compact height) */}
      <nav
        aria-label="Mobile section navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#fffdf8]/95 backdrop-blur-md border-t border-[#d7e0ce] pb-safe"
      >
        <div className="grid grid-cols-3 items-center h-15">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[52px] flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2d5a42] ${
                  isActive ? 'text-[#2d5a42]' : 'text-[#5a6b58]'
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  strokeWidth={isActive ? 2.25 : 1.75}
                  aria-hidden="true"
                />
                <span
                  className={`text-[11px] tracking-tight whitespace-nowrap ${
                    isActive ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
