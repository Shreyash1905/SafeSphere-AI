import { useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Circle,
  MessageSquare,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import type { SafetyTopicId } from '../../types';
import {
  CYBERBULLYING_TYPES,
  IMPERSONATION_STEPS,
  IMPERSONATION_TOPICS,
  LEARNING_ARTICLES,
  PRIVACY_CHECKLIST_ITEMS,
  PRIVACY_TOPICS,
  SCAM_EXAMPLES,
} from '../../data/modules';
import { useAppSession } from '../../context/AppContext';

interface TopicReferenceDrawerProps {
  open: boolean;
  topic: SafetyTopicId;
  onClose: () => void;
  onAskQuestion: (prompt: string) => void;
  onUseScamExample?: (text: string) => void;
}

const TOPIC_HEADINGS: Record<SafetyTopicId, string> = {
  general: 'Digital Safety Guides',
  privacy: 'Privacy Protection Guide',
  impersonation: 'Impersonation Response Guide',
  cyberbullying: 'Cyberbullying Support Guide',
  'scam-detection': 'Scam & Phishing Reference',
};

export function TopicReferenceDrawer({
  open,
  topic,
  onClose,
  onAskQuestion,
  onUseScamExample,
}: TopicReferenceDrawerProps) {
  const { checkedPrivacyItems, togglePrivacyChecklist } = useAppSession();

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={TOPIC_HEADINGS[topic]}
    >
      <div
        className="fixed inset-0 bg-black/65"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#0E1420]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#42D9E8]">
              Reference Guide
            </p>
            <h2 className="text-base font-semibold text-[#F1F5F9]">
              {TOPIC_HEADINGS[topic]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reference guide"
            className="rounded-lg p-2 text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F1F5F9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {topic === 'privacy' && (
            <>
              <div>
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                    <ShieldCheck
                      className="h-4 w-4 text-[#42D9E8]"
                      aria-hidden="true"
                    />
                    <span>Privacy Hygiene Checklist</span>
                  </p>
                  <span className="font-mono text-xs text-[#42D9E8]">
                    {checkedPrivacyItems.length}/{PRIVACY_CHECKLIST_ITEMS.length}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {PRIVACY_CHECKLIST_ITEMS.map((item) => {
                    const checked = checkedPrivacyItems.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => togglePrivacyChecklist(item.id)}
                        className="flex w-full items-start gap-2.5 rounded-lg border border-white/[0.08] bg-[#131B2B] px-3 py-2.5 text-left text-xs text-[#E2E8F0] hover:border-white/15"
                      >
                        {checked ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]"
                            aria-hidden="true"
                          />
                        )}
                        <span className={checked ? 'line-through opacity-75' : ''}>
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                {PRIVACY_TOPICS.map((t) => (
                  <div
                    key={t.id}
                    className="border-t border-white/[0.08] pt-4 first:border-t-0 first:pt-0"
                  >
                    <h3 className="text-sm font-semibold text-[#F1F5F9]">
                      {t.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      {t.summary}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {t.tips.map((tip, i) => (
                        <li
                          key={i}
                          className="text-xs leading-relaxed text-[#E2E8F0]"
                        >
                          • {tip}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onAskQuestion(`Explain more about ${t.title.toLowerCase()} for students.`);
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#42D9E8] hover:underline"
                    >
                      <MessageSquare className="h-3 w-3" aria-hidden="true" />
                      <span>Ask SafeSphere AI</span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {topic === 'impersonation' && (
            <>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  5-Step Impersonation Response Plan
                </h3>
                <ol className="mt-3 space-y-3">
                  {IMPERSONATION_STEPS.map((s) => (
                    <li
                      key={s.step}
                      className="rounded-lg border border-white/[0.08] bg-[#131B2B] p-3.5"
                    >
                      <p className="text-xs font-semibold text-[#F1F5F9]">
                        {s.step}. {s.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {s.action}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Common Patterns
                </h3>
                {IMPERSONATION_TOPICS.map((item) => (
                  <div
                    key={item.id}
                    className="border-t border-white/[0.08] pt-3"
                  >
                    <p className="text-sm font-semibold text-[#F1F5F9]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {topic === 'cyberbullying' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Forms of Online Harassment
                </h3>
                <div className="mt-2.5 space-y-2.5">
                  {CYBERBULLYING_TYPES.map((t) => (
                    <div
                      key={t.title}
                      className="rounded-lg border border-white/[0.08] bg-[#131B2B] p-3"
                    >
                      <p className="text-xs font-semibold text-[#F1F5F9]">
                        {t.title}
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        {t.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#E2E8F0]">
                <p className="font-semibold text-[#F1F5F9]">
                  Calm Next Steps
                </p>
                <p>
                  1. Save uncropped screenshots showing handles, timestamps, and
                  URLs before blocking.
                </p>
                <p>
                  2. Do not retaliate; use platform blocking, comment filters,
                  and harassment reporting tools.
                </p>
                <p>
                  3. Share what happened with a trusted friend, campus
                  counselor, or Dean of Students. Contact campus security if you
                  receive physical threats or extortion.
                </p>
              </div>
            </div>
          )}

          {topic === 'scam-detection' && (
            <div className="space-y-5">
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-400/25 bg-amber-400/[0.06] p-3 text-xs text-[#E2E8F0]">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <p>
                  Submitted messages and URLs are analyzed strictly as untrusted
                  text and are never opened. AI risk levels are indicative only.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Load Example into Scam Check
                </h3>
                <div className="mt-2.5 space-y-2">
                  {SCAM_EXAMPLES.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => {
                        onUseScamExample?.(ex.text);
                        onClose();
                      }}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#131B2B] p-3 text-left hover:border-[#42D9E8]/50"
                    >
                      <p className="text-xs font-semibold text-[#F1F5F9]">
                        {ex.label}
                      </p>
                      <p className="mt-1 line-clamp-2 font-mono text-[11px] text-[#94A3B8]">
                        {ex.text}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {topic === 'general' && (
            <div className="space-y-4">
              {LEARNING_ARTICLES.map((article) => (
                <div
                  key={article.id}
                  className="rounded-lg border border-white/[0.08] bg-[#131B2B] p-4"
                >
                  <p className="text-[11px] font-medium text-[#42D9E8]">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-[#F1F5F9]">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {article.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onAskQuestion(
                        `Walk me through "${article.title}" with practical tips for college students.`
                      );
                    }}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#8B7CFF] hover:text-[#42D9E8]"
                  >
                    <MessageSquare className="h-3 w-3" aria-hidden="true" />
                    <span>Discuss with SafeSphere AI</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
