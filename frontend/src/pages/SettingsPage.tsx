import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Menu,
  PanelLeftOpen,
  RefreshCw,
  Save,
  Trash2,
} from 'lucide-react';
import { useAppSession } from '../context/AppContext';
import { useShellControls } from '../components/layout/AppShell';
import { checkHealth } from '../services/api';
import type { HealthStatus, ResponseStyle } from '../types';

export function SettingsPage() {
  const {
    displayName,
    setDisplayName,
    responseStyle,
    setResponseStyle,
    clearAllConversations,
    resetSessionData,
    conversations,
  } = useAppSession();

  const { sidebarCollapsed, expandSidebar, openMobileSidebar } =
    useShellControls();

  const [nameInput, setNameInput] = useState(displayName);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  const [confirmClearChats, setConfirmClearChats] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const runHealthCheck = async () => {
    setCheckingHealth(true);
    setHealthError(null);
    try {
      const status = await checkHealth();
      setHealth(status);
    } catch (err: any) {
      setHealth(null);
      setHealthError(
        err?.message || 'Unable to reach the SafeSphere backend server.'
      );
    } finally {
      setCheckingHealth(false);
    }
  };

  useEffect(() => {
    runHealthCheck();
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setDisplayName(nameInput);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2400);
  };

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

          <span className="text-sm font-medium text-[#F1F5F9]">Settings</span>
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
        <div className="mx-auto max-w-2xl space-y-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#F1F5F9]">
              Settings
            </h1>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              Customize SafeSphere AI preferences, check Gemini connectivity, or
              clear local conversation history.
            </p>
          </div>

          {/* Preferences */}
          <section className="space-y-4 border-t border-white/[0.08] pt-6">
            <h2 className="text-sm font-semibold text-[#F1F5F9]">
              Assistant Preferences
            </h2>
            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div>
                <label
                  htmlFor="student-display-name"
                  className="block text-xs font-medium text-[#94A3B8]"
                >
                  Display Name
                </label>
                <input
                  id="student-display-name"
                  name="displayName"
                  type="text"
                  maxLength={40}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="mt-1.5 w-full max-w-sm rounded-lg border border-white/12 bg-[#131B2B] px-3 py-2 text-sm text-[#F1F5F9]"
                />
              </div>

              <fieldset>
                <legend className="text-xs font-medium text-[#94A3B8]">
                  Response Style
                </legend>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {(
                    [
                      {
                        value: 'concise',
                        title: 'Concise',
                        desc: 'Focused, scannable guidance.',
                      },
                      {
                        value: 'detailed',
                        title: 'Detailed',
                        desc: 'Step-by-step explanations with examples.',
                      },
                    ] as Array<{
                      value: ResponseStyle;
                      title: string;
                      desc: string;
                    }>
                  ).map((opt) => (
                    <label
                      key={opt.value}
                      className={[
                        'flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors',
                        responseStyle === opt.value
                          ? 'border-[#8B7CFF]/60 bg-[#8B7CFF]/10'
                          : 'border-white/10 bg-[#131B2B] hover:border-white/20',
                      ].join(' ')}
                    >
                      <input
                        type="radio"
                        name="responseStyle"
                        value={opt.value}
                        checked={responseStyle === opt.value}
                        onChange={() => setResponseStyle(opt.value)}
                        className="mt-0.5 h-4 w-4"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#F1F5F9]">
                          {opt.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                          {opt.desc}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="btn-accent inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save</span>
                </button>
                {savedFeedback && (
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 text-xs text-emerald-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Saved</span>
                  </span>
                )}
              </div>
            </form>
          </section>

          {/* Backend & Gemini API Status */}
          <section className="space-y-3 border-t border-white/[0.08] pt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#F1F5F9]">
                Backend & Gemini Status
              </h2>
              <button
                type="button"
                onClick={runHealthCheck}
                disabled={checkingHealth}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#131B2B] px-2.5 py-1 text-xs text-[#F1F5F9] hover:border-white/20"
              >
                <RefreshCw
                  className={[
                    'h-3 w-3',
                    checkingHealth ? 'animate-spin' : '',
                  ].join(' ')}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </button>
            </div>

            {health ? (
              <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-[#131B2B] text-xs">
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#94A3B8]">Express Server</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#94A3B8]">Gemini API Key</span>
                  {health.geminiConfigured ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Configured
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-medium text-amber-300">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Not configured in backend/.env
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#94A3B8]">Model</span>
                  <span className="font-mono text-[#F1F5F9]">
                    {health.model}
                  </span>
                </div>
              </div>
            ) : healthError ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-xs text-red-200"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                  aria-hidden="true"
                />
                <span>{healthError}</span>
              </div>
            ) : (
              <p className="text-xs text-[#94A3B8]">Checking status…</p>
            )}
          </section>

          {/* Data Controls */}
          <section className="space-y-3 border-t border-white/[0.08] pt-6">
            <h2 className="text-sm font-semibold text-[#F1F5F9]">
              Conversation & Local Data
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Your conversations are stored locally in your browser. Nothing is
              logged on the server.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              {!confirmClearChats ? (
                <button
                  type="button"
                  disabled={conversations.length === 0}
                  onClick={() => setConfirmClearChats(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#131B2B] px-3.5 py-2 text-xs font-medium text-[#F1F5F9] hover:border-white/20 disabled:opacity-40"
                >
                  <Trash2 className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  <span>Clear Conversations ({conversations.length})</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      clearAllConversations();
                      setConfirmClearChats(false);
                    }}
                    className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                  >
                    Confirm Clear Chats
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearChats(false)}
                    className="rounded-lg border border-white/12 px-3 py-1.5 text-xs text-[#F1F5F9]"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {!confirmResetAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetAll(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-400/30 bg-red-400/10 px-3.5 py-2 text-xs font-medium text-red-200 hover:bg-red-400/20"
                >
                  <span>Reset All Local Data</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetSessionData();
                      setNameInput('Campus Student');
                      setConfirmResetAll(false);
                    }}
                    className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                  >
                    Confirm Reset All
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetAll(false)}
                    className="rounded-lg border border-white/12 px-3 py-1.5 text-xs text-[#F1F5F9]"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
