import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/storybookData';

interface MythOrFactQuizProps {
  currentIndex: number;
  answers: Record<string, boolean>;
  isCompleted: boolean;
  onAnswer: (questionId: string, chosenIsFact: boolean) => void;
  onNext: () => void;
  onRetake: () => void;
  onGoToChapter: (chapterIndex: number) => void;
  onGoToExpressions: () => void;
}

export function MythOrFactQuiz({
  currentIndex,
  answers,
  isCompleted,
  onAnswer,
  onNext,
  onRetake,
  onGoToChapter,
  onGoToExpressions
}: MythOrFactQuizProps) {
  const totalQuestions = QUIZ_QUESTIONS.length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    const userAnswer = answers[q.id];
    if (userAnswer !== undefined && userAnswer === q.isFact) {
      return acc + 1;
    }
    return acc;
  }, 0);

  if (isCompleted) {
    const scoreMessage =
      correctCount === totalQuestions
        ? 'A perfect score! You know every warm detail behind Korea’s birthday seaweed soup.'
        : correctCount >= 3
          ? 'Wonderful work! You have a strong grasp of the story, meaning, and campus customs.'
          : 'Great start! Revisit the illustrated story cards anytime and try another round.';

    return (
      <section aria-label="Myth or Fact Quiz Results" className="space-y-6">
        <div className="space-y-1">
          <p className="text-sm text-[#5a6b58]">
            Quiz Complete · 5 Questions Reviewed
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1f2e22]">
            Your Seaweed Soup Quiz Results
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Score summary card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] storybook-shadow p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#2d5a42]">Final Score</p>
              <p className="font-serif text-5xl font-semibold text-[#1f2e22] tabular-nums">
                {correctCount}
                <span className="text-2xl text-[#5a6b58] font-normal">
                  {' '}
                  / {totalQuestions}
                </span>
              </p>
              <p className="text-[15px] leading-relaxed text-[#3f4d41] pt-1">
                {scoreMessage}
              </p>
            </div>

            <div className="h-px bg-[#e5ecdd]" />

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={onGoToExpressions}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#2d5a42] hover:bg-[#224633] text-sm font-semibold text-[#fffdf8] transition-colors flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
              >
                <span>Review 3 English Expressions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onRetake}
                className="min-h-[48px] px-5 py-3 rounded-xl border border-[#d7e0ce] bg-[#faf6ed] hover:bg-[#ebf1e5] text-sm font-semibold text-[#1f2e22] transition-colors flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </div>

          {/* Full answer recap */}
          <div className="lg:col-span-7 rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#1f2e22]">
              Answer Breakdown
            </h2>
            <div className="divide-y divide-[#ebf1e5]">
              {QUIZ_QUESTIONS.map((q) => {
                const userAnswer = answers[q.id];
                const isCorrect = userAnswer === q.isFact;
                return (
                  <div key={q.id} className="py-4 first:pt-1 last:pb-1 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-[#1f2e22] leading-relaxed">
                        {q.number}. {q.statement}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 pt-0.5 ${
                          isCorrect ? 'text-[#2d5a42]' : 'text-[#9a4623]'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{isCorrect ? 'Correct' : 'Missed'}</span>
                      </span>
                    </div>
                    <p className="text-xs text-[#5a6b58]">
                      Answer: <strong className="text-[#1f2e22]">{q.isFact ? 'Fact' : 'Myth'}</strong> ·{' '}
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const question = QUIZ_QUESTIONS[currentIndex];
  const selectedAnswer = answers[question.id];
  const hasAnswered = selectedAnswer !== undefined;
  const isCorrect = hasAnswered && selectedAnswer === question.isFact;
  const progressPercent = ((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100;

  return (
    <section aria-label="Myth or Fact Quiz" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-sm text-[#5a6b58] mb-1 tabular-nums">
            Myth or Fact Quiz · Question {question.number} of {totalQuestions}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1f2e22]">
            Test Your Cultural Intuition
          </h1>
        </div>
        <p className="text-sm text-[#5a6b58] tabular-nums">
          Score so far: <strong className="text-[#1f2e22]">{correctCount}</strong> /{' '}
          {totalQuestions}
        </p>
      </div>

      {/* Subtle storybook progress bar */}
      <div
        className="h-2 w-full rounded-full bg-[#e6eddf] overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(progressPercent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Quiz progress"
      >
        <div
          className="h-full bg-[#2d5a42] transition-all duration-300 ease-out rounded-full"
          style={{ width: `${Math.max(8, progressPercent)}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Main Question Stage */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] storybook-shadow p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#2d5a42] tabular-nums">
                  Statement 0{question.number}
                </p>
                <h2 className="font-serif text-2xl sm:text-[1.7rem] leading-snug font-medium text-[#1f2e22]">
                  “{question.statement}”
                </h2>
              </div>

              {/* Choice Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {[
                  { label: 'Fact', subtitle: 'True Korean tradition', value: true },
                  { label: 'Myth', subtitle: 'Common misconception', value: false }
                ].map((choice) => {
                  const isChosen = selectedAnswer === choice.value;
                  const isRightChoice = question.isFact === choice.value;

                  let buttonClasses =
                    'border-[#d7e0ce] bg-[#faf6ed] hover:bg-[#ebf1e5] hover:border-[#b7cab0] text-[#1f2e22]';
                  if (hasAnswered) {
                    if (isRightChoice) {
                      buttonClasses =
                        'border-[#2d5a42] bg-[#ebf1e5] text-[#1f2e22] ring-1 ring-[#2d5a42]';
                    } else if (isChosen && !isRightChoice) {
                      buttonClasses =
                        'border-[#b85d3b] bg-[#fbf0eb] text-[#1f2e22] ring-1 ring-[#b85d3b]';
                    } else {
                      buttonClasses =
                        'border-[#e5ecdd] bg-[#faf6ed]/60 text-[#6e7d6c] opacity-70';
                    }
                  }

                  return (
                    <button
                      key={choice.label}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => onAnswer(question.id, choice.value)}
                      className={`min-h-[68px] p-4 sm:p-5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42] ${buttonClasses}`}
                    >
                      <div>
                        <span className="block font-serif text-xl font-semibold">
                          {choice.label}
                        </span>
                        <span className="block text-xs text-[#5a6b58] mt-0.5">
                          {choice.subtitle}
                        </span>
                      </div>
                      {hasAnswered && isRightChoice && (
                        <CheckCircle2
                          className="w-5 h-5 text-[#2d5a42] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {hasAnswered && isChosen && !isRightChoice && (
                        <XCircle
                          className="w-5 h-5 text-[#b85d3b] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Dual-Coded Feedback */}
              {hasAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className={`rounded-xl border p-5 space-y-4 ${
                    isCorrect
                      ? 'bg-[#ebf1e5] border-[#c4d6bd]'
                      : 'bg-[#f9f0df] border-[#e5d1ac]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2
                        className="w-5 h-5 text-[#2d5a42] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-[#9a4623] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-[#1f2e22]">
                        {isCorrect ? 'Correct' : 'Not quite'} — {question.answerHeading}
                      </p>
                      <p className="text-[15px] leading-relaxed text-[#3f4d41]">
                        {question.explanation}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onGoToChapter(question.relatedChapter - 1)}
                      className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium text-[#2d5a42] hover:bg-[#fffdf8]/70 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Read Chapter {question.relatedChapter}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onNext}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#2d5a42] hover:bg-[#224633] text-sm font-semibold text-[#fffdf8] transition-colors inline-flex items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
                    >
                      <span>
                        {currentIndex === totalQuestions - 1
                          ? 'View Results'
                          : 'Next Question'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Question Tracker */}
        <aside className="lg:col-span-4 rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] p-5 sm:p-6 space-y-4">
          <h3 className="font-serif text-lg font-semibold text-[#1f2e22]">
            Question Checklist
          </h3>
          <p className="text-sm text-[#5a6b58] leading-relaxed">
            Decide whether each statement is a real Korean custom or a common birthday myth.
          </p>
          <ol className="divide-y divide-[#ebf1e5]">
            {QUIZ_QUESTIONS.map((item, idx) => {
              const userAns = answers[item.id];
              const answered = userAns !== undefined;
              const right = answered && userAns === item.isFact;
              const isCurrent = idx === currentIndex;

              return (
                <li
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <span
                    className={`truncate ${
                      isCurrent
                        ? 'font-semibold text-[#1f2e22]'
                        : 'text-[#5a6b58]'
                    }`}
                  >
                    0{item.number}. {item.isFact && answered ? 'Fact' : !item.isFact && answered ? 'Myth' : 'Statement ' + item.number}
                  </span>
                  <span className="text-xs font-medium shrink-0 tabular-nums">
                    {answered ? (
                      right ? (
                        <span className="text-[#2d5a42] inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Correct
                        </span>
                      ) : (
                        <span className="text-[#9a4623] inline-flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Missed
                        </span>
                      )
                    ) : isCurrent ? (
                      <span className="text-[#2d5a42]">Current</span>
                    ) : (
                      <span className="text-[#8a9887]">Upcoming</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </section>
  );
}
