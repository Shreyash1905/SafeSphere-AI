import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Fingerprint,
  Globe,
  HeartHandshake,
  Lightbulb,
  Lock,
  Menu,
  PanelLeftOpen,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {
  LEARNING_HUB_CATEGORIES,
  LEARNING_HUB_TOPICS,
  type LearningHubCategory,
  type LearningHubTopic,
} from '../data/learningHub';
import { useShellControls } from '../components/layout/AppShell';

type CategoryFilter = 'All Topics' | LearningHubCategory;

const CATEGORY_ICONS: Record<
  LearningHubCategory,
  React.ComponentType<{ className?: string }>
> = {
  'Digital Citizenship': Globe,
  'Online Privacy': Lock,
  'Cyberbullying Awareness': HeartHandshake,
  'Phishing and Scam Awareness': ShieldAlert,
  'Responsible Social Media Usage': Sparkles,
  'Digital Footprint': Fingerprint,
};

export function LearningHubPage() {
  const { sidebarCollapsed, expandSidebar, openMobileSidebar } =
    useShellControls();

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All Topics');
  const [activeTopic, setActiveTopic] = useState<LearningHubTopic | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const visibleTopics = useMemo(() => {
    if (selectedCategory === 'All Topics') return LEARNING_HUB_TOPICS;
    return LEARNING_HUB_TOPICS.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  // Open native modal dialog when an educational topic is selected.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeTopic && !dialog.open) {
      dialog.showModal();
    } else if (!activeTopic && dialog.open) {
      dialog.close();
    }
  }, [activeTopic]);

  // Fallback light-dismiss for browsers without native `closedby="any"` (e.g. Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !activeTopic) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [activeTopic]);

  const handleCloseDialog = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setActiveTopic(null);
  };

  const ActiveCategoryIcon = activeTopic
    ? CATEGORY_ICONS[activeTopic.category]
    : BookOpen;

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
            Learning Hub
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
        <div className="mx-auto max-w-5xl space-y-7">
          {/* Page Intro */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#42D9E8]/25 bg-[#42D9E8]/10 px-2.5 py-1 text-[11px] font-medium text-[#42D9E8]">
                <BookOpen className="h-3 w-3" aria-hidden="true" />
                <span>Responsible Social Media Guide</span>
              </div>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#F1F5F9]">
                Responsible Social Media Learning Hub
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
                Practical, student-focused guides on digital citizenship, online
                privacy, harassment response, scam defense, intentional habits,
                and managing your digital footprint.
              </p>
            </div>

            <p className="shrink-0 text-xs text-[#64748B]">
              Showing{' '}
              <span className="font-medium text-[#E2E8F0]">
                {visibleTopics.length}
              </span>{' '}
              {visibleTopics.length === 1 ? 'guide' : 'guides'}
            </p>
          </div>

          {/* Section Filter Pills */}
          <div
            role="group"
            aria-label="Filter learning topics by section"
            className="flex flex-wrap gap-2"
          >
            {(['All Topics', ...LEARNING_HUB_CATEGORIES] as CategoryFilter[]).map(
              (category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={[
                      'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                      active
                        ? 'border-[#8B7CFF]/60 bg-[#8B7CFF]/15 text-[#F1F5F9]'
                        : 'border-white/10 bg-[#131B2B] text-[#94A3B8] hover:border-white/20 hover:text-[#F1F5F9]',
                    ].join(' ')}
                  >
                    {category}
                  </button>
                );
              }
            )}
          </div>

          {/* Learning Cards Grid */}
          <section aria-label="Educational topics">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleTopics.map((topic) => {
                const CategoryIcon = CATEGORY_ICONS[topic.category];
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTopic(topic)}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#131B2B] p-5 text-left transition-colors hover:border-white/20 hover:bg-[#182235]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0E1420] px-2.5 py-1 text-[11px] font-medium text-[#42D9E8]">
                          <CategoryIcon
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic.category}</span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-[#64748B]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>{topic.readTime}</span>
                        </span>
                      </div>

                      <h2 className="mt-4 text-base font-semibold leading-snug text-[#F1F5F9] group-hover:text-white">
                        {topic.title}
                      </h2>

                      <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                        {topic.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs font-medium text-[#8B7CFF] group-hover:text-[#42D9E8]">
                      <span>Read More</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Native Top-Layer Modal Reader for Full Educational Content */}
      <dialog
        ref={dialogRef}
        aria-labelledby="learning-dialog-title"
        onClose={() => {
          if (dialogRef.current) {
            dialogRef.current.returnValue = '';
          }
          setActiveTopic(null);
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto max-h-[88vh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-white/12 bg-[#0E1420] p-0 text-[#F1F5F9] shadow-2xl"
      >
        {activeTopic && (
          <div className="flex max-h-[88vh] flex-col">
            {/* Dialog Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#42D9E8]/30 bg-[#42D9E8]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#42D9E8]">
                    <ActiveCategoryIcon
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                    <span>{activeTopic.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#94A3B8]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span>{activeTopic.readTime}</span>
                  </span>
                </div>
                <h1
                  id="learning-dialog-title"
                  className="mt-2.5 text-lg font-semibold leading-snug text-[#F1F5F9] sm:text-xl"
                >
                  {activeTopic.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={handleCloseDialog}
                aria-label="Close educational guide"
                className="shrink-0 rounded-lg p-2 text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F1F5F9]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Educational Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              <p className="text-sm leading-relaxed text-[#E2E8F0]">
                {activeTopic.overview}
              </p>

              <section className="space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Why It Matters
                </h2>
                <ul className="space-y-2">
                  {activeTopic.whyItMatters.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-[13px]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#42D9E8]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-white/[0.08] bg-[#131B2B] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B7CFF]">
                  Campus Scenario
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0] sm:text-[13px]">
                  {activeTopic.realWorldScenario.situation}
                </p>
                <p className="mt-2.5 border-t border-white/[0.06] pt-2.5 text-xs leading-relaxed text-[#94A3B8]">
                  <strong className="font-medium text-[#F1F5F9]">
                    What to keep in mind:{' '}
                  </strong>
                  {activeTopic.realWorldScenario.lesson}
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Actionable Best Practices
                </h2>
                <ul className="space-y-2">
                  {activeTopic.actionableSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-[#131B2B]/60 px-3 py-2.5 text-xs leading-relaxed text-[#E2E8F0] sm:text-[13px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Common Mistakes to Avoid
                </h2>
                <ul className="space-y-1.5">
                  {activeTopic.mistakesToAvoid.map((mistake, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="flex items-start gap-2.5 rounded-xl border border-[#42D9E8]/25 bg-[#42D9E8]/[0.07] p-4">
                <Lightbulb
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#42D9E8]"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-[#E2E8F0]">
                  <span className="font-semibold text-[#F1F5F9]">
                    Key Takeaway:{' '}
                  </span>
                  {activeTopic.keyTakeaway}
                </div>
              </div>
            </div>

            {/* Dialog Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B0F17]/70 px-5 py-3.5 sm:px-6">
              <Link
                to="/quiz"
                onClick={handleCloseDialog}
                className="text-xs font-medium text-[#42D9E8] hover:underline"
              >
                Practice with the Safety Quiz →
              </Link>

              <button
                type="button"
                onClick={handleCloseDialog}
                className="rounded-lg border border-white/12 bg-[#131B2B] px-4 py-1.5 text-xs font-medium text-[#F1F5F9] hover:border-white/25 hover:bg-[#182235]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
