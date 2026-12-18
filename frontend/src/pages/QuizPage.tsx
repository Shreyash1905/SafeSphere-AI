import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  Menu,
  PanelLeftOpen,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_CATEGORIES, QUIZ_QUESTIONS } from '../data/quizQuestions';
import { useAppSession } from '../context/AppContext';
import { useShellControls } from '../components/layout/AppShell';
import type { QuizCategory } from '../types';

type SelectedCategory = 'All Categories' | QuizCategory;

export function QuizPage() {
  const { recordQuizAttempt, quizAttempts } = useAppSession();
  const { sidebarCollapsed, expandSidebar, openMobileSidebar } =
    useShellControls();

  const [category, setCategory] = useState<SelectedCategory>('All Categories');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedAnswer, setSubmittedAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeQuestions = useMemo(() => {
    if (category === 'All Categories') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === category);
  }, [category]);

  const currentQuestion = activeQuestions[currentIndex];
  const total = activeQuestions.length;
  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (submittedAnswer ? 1 : 0)) / total) * 100);

  const startCategory = (nextCat: SelectedCategory) => {
    setCategory(nextCat);
    setCurrentIndex(0);
    setSelectedOption(null);
    setSubmittedAnswer(false);
    setScore(0);
    setFinished(false);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || submittedAnswer || !currentQuestion) return;
    setSubmittedAnswer(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setSubmittedAnswer(false);
    } else {
      const percentage = Math.round((score / total) * 100);
      setFinished(true);
      recordQuizAttempt({
        category,
        score,
        total,
        percentage,
        completedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setSubmittedAnswer(false);
    setScore(0);
    setFinished(false);
  };

  const finalPercentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div className="flex h-full flex-col bg-[#0B0F17]">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] px-3 sm:px-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openMobileSidebar}
            aria-label="Open sidebar"
            className="rounded-lg p-2 text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F1F5F9] lg:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>

          {sidebarCollapsed && (
            <button
              type="button"
              onClick={expandSidebar}
              aria-label="Expand sidebar"
              className="hidden lg:inline-flex rounded-lg p-2 text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F1F5F9]"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <span className="text-sm font-medium text-[#F1F5F9]">
            Safety Quiz
          </span>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#131B2B] px-3 py-1.5 text-xs font-medium text-[#F1F5F9] hover:border-white/20"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#42D9E8]" aria-hidden="true" />
          <span>Back to Chat</span>
        </Link>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl space-y-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#F1F5F9]">
              Cyber Safety Quiz
            </h1>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              Practice spotting phishing, cloned profiles, privacy traps, and
              unsafe account habits.
            </p>
          </div>

          {/* Category Filter */}
          <div
            role="group"
            aria-label="Quiz category filter"
            className="flex flex-wrap gap-2"
          >
            {(['All Categories', ...QUIZ_CATEGORIES] as SelectedCategory[]).map(
              (cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => startCategory(cat)}
                    className={[
                      'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                      active
                        ? 'border-[#8B7CFF]/60 bg-[#8B7CFF]/15 text-[#F1F5F9]'
                        : 'border-white/10 bg-[#131B2B] text-[#94A3B8] hover:border-white/20 hover:text-[#F1F5F9]',
                    ].join(' ')}
                  >
                    {cat}
                  </button>
                );
              }
            )}
          </div>

          {/* Quiz Surface */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#131B2B] p-5 sm:p-6">
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>
                  {finished
                    ? 'Quiz Complete'
                    : `Question ${currentIndex + 1} of ${total}`}
                </span>
                <span className="font-mono text-[#42D9E8]">
                  {progressPercent}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Quiz progress"
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0B0F17]"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B7CFF] to-[#42D9E8] transition-[width] duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {finished ? (
              <div className="py-2">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#42D9E8]/30 bg-[#42D9E8]/10 text-[#42D9E8]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-[#F1F5F9]">
                  Awareness Score: {finalPercentage}%
                </h2>
                <p className="mt-1.5 text-sm text-[#94A3B8]">
                  You answered{' '}
                  <strong className="font-semibold text-[#F1F5F9]">
                    {score} out of {total}
                  </strong>{' '}
                  correctly in{' '}
                  <strong className="font-semibold text-[#F1F5F9]">
                    {category}
                  </strong>
                  .
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="btn-accent inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Restart Quiz</span>
                  </button>
                  <Link
                    to="/"
                    className="rounded-lg border border-white/12 bg-[#0E1420] px-4 py-2 text-xs font-medium text-[#F1F5F9] hover:border-white/20"
                  >
                    Ask SafeSphere AI about a scenario
                  </Link>
                </div>
              </div>
            ) : currentQuestion ? (
              <div>
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0E1420] px-2.5 py-1 text-[11px] font-medium text-[#42D9E8]">
                  <HelpCircle className="h-3 w-3" aria-hidden="true" />
                  <span>{currentQuestion.category}</span>
                </div>

                <h2 className="text-base font-medium leading-snug text-[#F1F5F9] sm:text-lg">
                  {currentQuestion.question}
                </h2>

                <fieldset className="mt-5 space-y-2.5">
                  <legend className="visually-hidden">Answer choices</legend>
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrectOption =
                      idx === currentQuestion.correctIndex;

                    let stateStyle =
                      'border-white/10 bg-[#0E1420] text-[#F1F5F9] hover:border-white/20 hover:bg-[#182235]';

                    if (submittedAnswer) {
                      if (isCorrectOption) {
                        stateStyle =
                          'border-emerald-400/50 bg-emerald-400/10 text-[#F1F5F9]';
                      } else if (isSelected && !isCorrectOption) {
                        stateStyle =
                          'border-red-400/50 bg-red-400/10 text-[#F1F5F9]';
                      } else {
                        stateStyle =
                          'border-white/[0.06] bg-[#0E1420]/60 text-[#64748B]';
                      }
                    } else if (isSelected) {
                      stateStyle =
                        'border-[#8B7CFF]/70 bg-[#8B7CFF]/15 text-[#F1F5F9]';
                    }

                    return (
                      <label
                        key={idx}
                        className={[
                          'flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-xs leading-relaxed transition-colors sm:text-sm',
                          submittedAnswer ? 'cursor-default' : '',
                          stateStyle,
                        ].join(' ')}
                      >
                        <input
                          type="radio"
                          name={`question-${currentQuestion.id}`}
                          checked={isSelected}
                          disabled={submittedAnswer}
                          onChange={() => setSelectedOption(idx)}
                          className="mt-1 h-4 w-4 shrink-0"
                        />
                        <span className="flex-1">{option}</span>
                        {submittedAnswer && isCorrectOption && (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-label="Correct option"
                          />
                        )}
                        {submittedAnswer && isSelected && !isCorrectOption && (
                          <XCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                            aria-label="Incorrect selection"
                          />
                        )}
                      </label>
                    );
                  })}
                </fieldset>

                {submittedAnswer && (
                  <div
                    role="status"
                    className={[
                      'mt-5 rounded-xl border p-4 text-xs leading-relaxed',
                      selectedOption === currentQuestion.correctIndex
                        ? 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-100'
                        : 'border-amber-400/30 bg-amber-400/[0.08] text-amber-100',
                    ].join(' ')}
                  >
                    <p className="font-semibold">
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Correct'
                        : 'Explanation'}
                    </p>
                    <p className="mt-1 text-[#F1F5F9]">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs text-[#94A3B8]">
                    Score: <strong className="text-[#F1F5F9]">{score}</strong>
                  </span>

                  {!submittedAnswer ? (
                    <button
                      type="button"
                      disabled={selectedOption === null}
                      onClick={handleCheckAnswer}
                      className="btn-accent rounded-lg px-4 py-2 text-xs"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-accent inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs"
                    >
                      <span>
                        {currentIndex + 1 < total
                          ? 'Next Question'
                          : 'Finish Quiz'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </section>

          {quizAttempts.length > 0 && (
            <section className="space-y-2 border-t border-white/[0.08] pt-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Recent Quiz Attempts
              </h2>
              <ul className="space-y-2">
                {quizAttempts.slice(0, 5).map((attempt, idx) => (
                  <li
                    key={`${attempt.completedAt}-${idx}`}
                    className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#131B2B] px-3.5 py-2 text-xs"
                  >
                    <span className="text-[#E2E8F0]">
                      {attempt.category} ({attempt.score}/{attempt.total})
                    </span>
                    <span className="font-mono text-[#42D9E8]">
                      {attempt.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
