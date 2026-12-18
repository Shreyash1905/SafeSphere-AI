import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  BookOpen,
  Check,
  Copy,
  Menu,
  PanelLeftOpen,
  RotateCcw,
  Shield,
  ShieldAlert,
  Square,
  SquarePen,
  Trash2,
} from 'lucide-react';
import { useAppSession } from '../context/AppContext';
import { useShellControls } from '../components/layout/AppShell';
import {
  SAFETY_TOPIC_NAV,
  WELCOME_SUGGESTED_PROMPTS,
} from '../data/navigation';
import { SCAM_EXAMPLES } from '../data/modules';
import { analyzeSuspiciousMessage, sendChatMessage } from '../services/api';
import { MarkdownContent } from '../components/chat/MarkdownContent';
import { ScamAnalysisCard } from '../components/chat/ScamAnalysisCard';
import { TopicReferenceDrawer } from '../components/chat/TopicReferenceDrawer';
import type { ChatMessage, MessageSourceType } from '../types';

const SOURCE_OPTIONS: { value: MessageSourceType; label: string }[] = [
  { value: 'dm', label: 'DM' },
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'url', label: 'URL' },
  { value: 'other', label: 'Other' },
];

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export function ChatPage() {
  const {
    activeConversation,
    createConversation,
    clearActiveConversation,
    setActiveConversationMode,
    appendMessageToConversation,
    responseStyle,
  } = useAppSession();

  const { sidebarCollapsed, expandSidebar, openMobileSidebar } =
    useShellControls();

  const [input, setInput] = useState('');
  const [sourceType, setSourceType] = useState<MessageSourceType>('dm');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const currentTopic = activeConversation?.topic || 'general';
  const currentMode = activeConversation?.mode || 'chat';
  const messages = activeConversation?.messages || [];
  const isScamMode = currentMode === 'scam-check';

  const topicInfo = SAFETY_TOPIC_NAV.find((t) => t.id === currentTopic);
  const suggestedPrompts =
    currentTopic !== 'general' && topicInfo
      ? topicInfo.welcomePrompts
      : WELCOME_SUGGESTED_PROMPTS;

  // Auto-grow textarea smoothly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [input]);

  // Auto-scroll to latest message
  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, loading]);

  const handleStop = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
      setLoading(false);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const submitText = async (
    rawText: string,
    overrideMode?: 'chat' | 'scam-check'
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const conv =
      activeConversation ||
      createConversation({
        topic: 'general',
        mode: overrideMode || 'chat',
      });

    const effectiveMode = overrideMode || conv.mode || 'chat';

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const historySnapshot = conv.messages
      .filter((m) => !m.isError && m.kind !== 'scam-analysis')
      .slice(-16)
      .map((m) => ({ role: m.role, content: m.content }));

    appendMessageToConversation(conv.id, userMessage);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      if (effectiveMode === 'scam-check') {
        const analysis = await analyzeSuspiciousMessage(
          {
            content: trimmed,
            sourceType,
          },
          controller.signal
        );

        const summaryText = `Risk Level: ${analysis.riskLevel}\n\n${analysis.riskExplanation}`;
        const aiMessage: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: summaryText,
          kind: 'scam-analysis',
          scamAnalysis: analysis,
          timestamp: analysis.analyzedAt || new Date().toISOString(),
        };
        appendMessageToConversation(conv.id, aiMessage);
      } else {
        const result = await sendChatMessage(
          {
            message: trimmed,
            history: historySnapshot,
            responseStyle,
          },
          controller.signal
        );

        const aiMessage: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: result.reply,
          kind: 'text',
          timestamp: result.timestamp || new Date().toISOString(),
        };
        appendMessageToConversation(conv.id, aiMessage);
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        return;
      }
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content:
          err?.message ||
          'Unable to get a response from SafeSphere AI right now.',
        kind: 'error',
        isError: true,
        timestamp: new Date().toISOString(),
      };
      appendMessageToConversation(conv.id, errMsg);
    } finally {
      abortRef.current = null;
      setLoading(false);
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    submitText(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !loading) {
        submitText(input);
      }
    }
  };

  const handleRetryLast = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (lastUser) {
      submitText(lastUser.content);
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#0B0F17]">
      {/* Minimal Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] px-3 sm:px-5">
        <div className="flex items-center gap-2 min-w-0">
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

          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate text-sm font-medium text-[#F1F5F9]">
              {activeConversation?.messages.length
                ? activeConversation.title
                : topicInfo
                ? topicInfo.label
                : 'SafeSphere AI'}
            </span>
            {isScamMode && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#42D9E8]/30 bg-[#42D9E8]/10 px-2 py-0.5 text-[11px] font-medium text-[#42D9E8]">
                Scam Check
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setGuideOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#131B2B] px-2.5 py-1.5 text-xs font-medium text-[#94A3B8] hover:border-white/20 hover:text-[#F1F5F9]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#42D9E8]" aria-hidden="true" />
            <span className="hidden sm:inline">Safety Guide</span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearActiveConversation}
              aria-label="Clear conversation"
              className="inline-flex items-center gap-1.5 rounded-lg p-2 text-xs text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F1F5F9]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              createConversation({ topic: 'general', mode: 'chat' })
            }
            aria-label="New chat"
            className="inline-flex items-center gap-1.5 rounded-lg p-2 text-xs text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F1F5F9]"
          >
            <SquarePen className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Main Scrollable Conversation Area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center px-4 py-10 text-center"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B7CFF]/20 to-[#42D9E8]/20 border border-white/10 text-[#42D9E8]">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-[#F1F5F9] sm:text-3xl">
              Your safety starts with a conversation.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
              {isScamMode
                ? 'Paste any suspicious DM, email, SMS, or unverified URL below. SafeSphere AI inspects scam and phishing indicators without opening links.'
                : 'I’m SafeSphere AI, your personal digital safety companion. Ask me anything about protecting yourself online.'}
            </p>

            {/* Four Minimal Suggested Prompt Buttons */}
            <div className="mt-8 grid w-full gap-2.5 sm:grid-cols-2">
              {suggestedPrompts.slice(0, 4).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => submitText(prompt, 'chat')}
                  className="rounded-xl border border-white/[0.08] bg-[#131B2B]/80 px-4 py-3 text-left text-[13px] leading-snug text-[#E2E8F0] transition-colors hover:border-white/20 hover:bg-[#182235] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {isScamMode && (
              <div className="mt-6 w-full">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                  Or test with an example message
                </p>
                <div className="mt-2.5 flex flex-wrap justify-center gap-2">
                  {SCAM_EXAMPLES.slice(0, 3).map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      disabled={loading}
                      onClick={() => submitText(ex.text, 'scam-check')}
                      className="rounded-full border border-white/10 bg-[#0E1420] px-3 py-1.5 text-xs text-[#94A3B8] hover:border-[#42D9E8]/40 hover:text-[#F1F5F9]"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <div
            className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 sm:px-6"
            aria-live="polite"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              if (isUser) {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl border border-white/[0.08] bg-[#162033] px-4 py-3 text-[14.5px] leading-relaxed text-[#F1F5F9] whitespace-pre-wrap break-words">
                      {msg.content}
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B7CFF] to-[#42D9E8] text-[#080D18]">
                    <Shield className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-2">
                    {msg.kind === 'scam-analysis' && msg.scamAnalysis ? (
                      <ScamAnalysisCard analysis={msg.scamAnalysis} />
                    ) : msg.kind === 'error' || msg.isError ? (
                      <div
                        role="alert"
                        className="flex flex-col gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-xs text-red-200 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <p className="leading-relaxed">{msg.content}</p>
                        <button
                          type="button"
                          onClick={handleRetryLast}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-300/30 bg-red-950/60 px-3 py-1.5 text-xs font-medium text-red-100 hover:bg-red-900/60"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Retry</span>
                        </button>
                      </div>
                    ) : (
                      <MarkdownContent content={msg.content} />
                    )}

                    {/* Message Footer Actions */}
                    {!msg.isError && (
                      <div className="flex flex-wrap items-center gap-3 pt-0.5 text-[11px] text-[#64748B]">
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.content)}
                          className="inline-flex items-center gap-1 rounded py-0.5 hover:text-[#F1F5F9]"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check
                                className="h-3 w-3 text-emerald-400"
                                aria-hidden="true"
                              />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <span className="font-mono">
                          {formatTime(msg.timestamp)}
                        </span>
                        {!isScamMode &&
                          msg.kind !== 'scam-analysis' &&
                          /phishing|scam|suspicious/i.test(msg.content) && (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveConversationMode('scam-check')
                              }
                              className="inline-flex items-center gap-1 text-[#42D9E8] hover:underline"
                            >
                              <ShieldAlert
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Scan a suspicious message</span>
                            </button>
                          )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B7CFF] to-[#42D9E8] text-[#080D18]">
                  <Shield className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                </div>
                <div className="flex items-center gap-2 pt-1.5 text-xs text-[#94A3B8]">
                  <span>
                    {isScamMode
                      ? 'Scanning message for threat indicators…'
                      : 'SafeSphere AI is thinking…'}
                  </span>
                  <span className="inline-flex gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#42D9E8]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8B7CFF] [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#42D9E8] [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>
        )}
      </div>

      {/* Fixed Bottom-Center Chat Composer */}
      <div className="shrink-0 px-3 pb-4 pt-2 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <form
            onSubmit={handleSubmitForm}
            className="rounded-2xl border border-white/12 bg-[#131B2B] px-3.5 pb-2.5 pt-3 shadow-lg focus-within:border-white/25"
          >
            <label htmlFor="safesphere-composer" className="visually-hidden">
              {isScamMode
                ? 'Paste suspicious message or URL to scan'
                : 'Message SafeSphere AI'}
            </label>
            <textarea
              ref={textareaRef}
              id="safesphere-composer"
              name="message"
              rows={1}
              maxLength={isScamMode ? 4000 : 2000}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isScamMode
                  ? 'Paste a suspicious message, DM, email, or URL to analyze...'
                  : 'Message SafeSphere AI...'
              }
              className="max-h-[200px] w-full resize-none bg-transparent text-[14.5px] leading-relaxed text-[#F1F5F9] placeholder-[#64748B] focus:outline-none"
            />

            <div className="mt-2 flex items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={isScamMode}
                  onClick={() =>
                    setActiveConversationMode(
                      isScamMode ? 'chat' : 'scam-check'
                    )
                  }
                  className={[
                    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                    isScamMode
                      ? 'border-[#42D9E8]/50 bg-[#42D9E8]/15 text-[#42D9E8]'
                      : 'border-white/10 bg-[#0E1420] text-[#94A3B8] hover:border-white/20 hover:text-[#F1F5F9]',
                  ].join(' ')}
                >
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Scam Check</span>
                </button>

                {isScamMode && (
                  <div className="flex items-center gap-1">
                    <label htmlFor="scam-channel" className="visually-hidden">
                      Message channel
                    </label>
                    <select
                      id="scam-channel"
                      value={sourceType}
                      onChange={(e) =>
                        setSourceType(e.target.value as MessageSourceType)
                      }
                      className="rounded-full border border-white/10 bg-[#0E1420] px-2.5 py-1 text-xs text-[#94A3B8]"
                    >
                      {SOURCE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {input.length > 1400 && (
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {input.length}/{isScamMode ? 4000 : 2000}
                  </span>
                )}

                {loading ? (
                  <button
                    type="button"
                    onClick={handleStop}
                    aria-label="Stop generating"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#F1F5F9] hover:bg-white/20"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label={isScamMode ? 'Analyze message' : 'Send message'}
                    className="btn-accent inline-flex h-8 w-8 items-center justify-center rounded-full"
                  >
                    <ArrowUp className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </form>

          <p className="mt-2 text-center text-[11px] text-[#64748B]">
            SafeSphere AI can make mistakes. Never share passwords, OTPs or
            sensitive personal information.
          </p>
        </div>
      </div>

      {/* Reference Guide Slide-over Drawer */}
      <TopicReferenceDrawer
        open={guideOpen}
        topic={currentTopic}
        onClose={() => setGuideOpen(false)}
        onAskQuestion={(prompt) => submitText(prompt, 'chat')}
        onUseScamExample={(text) => {
          setActiveConversationMode('scam-check');
          setInput(text);
          textareaRef.current?.focus();
        }}
      />
    </div>
  );
}
