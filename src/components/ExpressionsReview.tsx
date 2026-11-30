import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  MessageSquare,
  Volume2,
  XCircle
} from 'lucide-react';
import { ENGLISH_EXPRESSIONS } from '../data/storybookData';

interface ExpressionsReviewProps {
  practicedIds: string[];
  onTogglePracticed: (expressionId: string) => void;
}

export function ExpressionsReview({
  practicedIds,
  onTogglePracticed
}: ExpressionsReviewProps) {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [openDialogueIds, setOpenDialogueIds] = useState<Record<string, boolean>>({
    'pay-tribute-to': true
  });
  const [selectedPractice, setSelectedPractice] = useState<
    Record<string, number>
  >({});

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speakPhrase = (id: string, text: string) => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    utterance.onstart = () => setSpeakingId(id);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    window.speechSynthesis.speak(utterance);
  };

  const toggleDialogue = (id: string) => {
    setOpenDialogueIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePracticeChoice = (
    expressionId: string,
    optionIndex: number,
    correctIndex: number
  ) => {
    setSelectedPractice((prev) => ({ ...prev, [expressionId]: optionIndex }));
    if (optionIndex === correctIndex && !practicedIds.includes(expressionId)) {
      onTogglePracticed(expressionId);
    }
  };

  return (
    <section aria-label="English Expressions Review" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-sm text-[#5a6b58] mb-1 tabular-nums">
            English Phrasebook · {practicedIds.length} of{' '}
            {ENGLISH_EXPRESSIONS.length} Practiced
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1f2e22]">
            3 Everyday English Expressions
          </h1>
        </div>
        <p className="text-sm text-[#5a6b58] max-w-md">
          Natural phrases exchange students can use to talk about family traditions,
          food memories, and campus life.
        </p>
      </div>

      <div className="space-y-6">
        {ENGLISH_EXPRESSIONS.map((item) => {
          const isPracticed = practicedIds.includes(item.id);
          const isDialogueOpen = !!openDialogueIds[item.id];
          const chosenOption = selectedPractice[item.id];
          const hasChosen = chosenOption !== undefined;
          const isChoiceCorrect = chosenOption === item.correctOptionIndex;

          return (
            <article
              key={item.id}
              className="rounded-2xl bg-[#fffdf8] border border-[#d7e0ce] storybook-shadow overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e5ecdd]">
                {/* Left Column: Expression, Pronunciation & Meaning */}
                <div className="lg:col-span-6 p-6 sm:p-7 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-[#5a6b58] tabular-nums">
                        0{item.number} · {item.category} · Stress: {item.stressGuide}
                      </p>
                      <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#1f2e22]">
                        “{item.phrase}”
                      </h2>
                    </div>

                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() =>
                          speakPhrase(
                            item.id,
                            `${item.phrase}. ${item.exampleSentence}`
                          )
                        }
                        aria-label={`Listen to ${item.phrase}`}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42] ${
                          speakingId === item.id
                            ? 'bg-[#2d5a42] border-[#2d5a42] text-[#fffdf8]'
                            : 'bg-[#faf6ed] border-[#d7e0ce] text-[#1f2e22] hover:bg-[#ebf1e5]'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                        <span>{speakingId === item.id ? 'Playing' : 'Listen'}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-[15px] sm:text-base leading-relaxed text-[#1f2e22]">
                    {item.meaning}
                  </p>

                  <div className="rounded-xl bg-[#faf6ed] border border-[#e5ecdd] p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-[#2d5a42]">
                      Example Sentence
                    </p>
                    <p className="font-serif italic text-base text-[#1f2e22] leading-relaxed">
                      “{item.exampleSentence}”
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#5a6b58]">
                    {item.storyConnection}
                  </p>
                </div>

                {/* Right Column: Campus Dialogue & Quick Check */}
                <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-[#fcfaf4]">
                  <div className="space-y-4">
                    {/* Campus Dialogue Toggle */}
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => toggleDialogue(item.id)}
                        aria-expanded={isDialogueOpen}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#d7e0ce] bg-[#fffdf8] hover:bg-[#ebf1e5] text-sm font-medium text-[#1f2e22] transition-colors flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageSquare
                            className="w-4 h-4 text-[#2d5a42]"
                            aria-hidden="true"
                          />
                          <span>Campus Conversation</span>
                        </span>
                        <span className="text-xs text-[#5a6b58]">
                          {isDialogueOpen ? 'Hide' : 'Show'}
                        </span>
                      </button>

                      {isDialogueOpen && (
                        <div className="rounded-xl bg-[#fffdf8] border border-[#e5ecdd] p-4 space-y-3">
                          {item.dialogue.map((turn, idx) => (
                            <div key={idx} className="space-y-0.5">
                              <p className="text-xs font-semibold text-[#2d5a42]">
                                {turn.speaker}
                              </p>
                              <p className="text-sm leading-relaxed text-[#3f4d41]">
                                “{turn.line}”
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Quick Practice Check */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-[#9a6523]">
                        Quick Practice
                      </p>
                      <p className="text-sm font-medium text-[#1f2e22]">
                        {item.practicePrompt}
                      </p>

                      <div className="space-y-2">
                        {item.practiceOptions.map((optionText, optIdx) => {
                          const isSelected = chosenOption === optIdx;
                          const isCorrectOpt = optIdx === item.correctOptionIndex;

                          let optionStyle =
                            'bg-[#fffdf8] border-[#d7e0ce] hover:bg-[#ebf1e5] text-[#3f4d41]';
                          if (hasChosen) {
                            if (isCorrectOpt) {
                              optionStyle =
                                'bg-[#ebf1e5] border-[#2d5a42] text-[#1f2e22]';
                            } else if (isSelected) {
                              optionStyle =
                                'bg-[#fbf0eb] border-[#b85d3b] text-[#1f2e22]';
                            } else {
                              optionStyle =
                                'bg-[#fffdf8] border-[#e5ecdd] text-[#6e7d6c] opacity-70';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() =>
                                handlePracticeChoice(
                                  item.id,
                                  optIdx,
                                  item.correctOptionIndex
                                )
                              }
                              className={`w-full min-h-[44px] px-4 py-3 rounded-xl border text-left text-sm leading-snug transition-colors flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42] ${optionStyle}`}
                            >
                              <span>{optionText}</span>
                              {hasChosen && isCorrectOpt && (
                                <CheckCircle2
                                  className="w-4 h-4 text-[#2d5a42] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              {hasChosen && isSelected && !isCorrectOpt && (
                                <XCircle
                                  className="w-4 h-4 text-[#b85d3b] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {hasChosen && (
                        <p
                          className={`text-xs leading-relaxed pt-1 ${
                            isChoiceCorrect ? 'text-[#2d5a42]' : 'text-[#9a4623]'
                          }`}
                        >
                          {isChoiceCorrect
                            ? item.practiceFeedback
                            : 'Not quite — try the other option to see how the expression fits naturally.'}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Practiced toggle footer */}
                  <div className="pt-3 border-t border-[#e5ecdd] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#5a6b58]">
                      {isPracticed ? 'Marked as practiced' : 'Not yet reviewed'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onTogglePracticed(item.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a42] ${
                        isPracticed
                          ? 'bg-[#2d5a42] text-[#fffdf8] hover:bg-[#224633]'
                          : 'border border-[#d7e0ce] bg-[#fffdf8] text-[#1f2e22] hover:bg-[#ebf1e5]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isPracticed ? 'Practiced' : 'Mark as Practiced'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
