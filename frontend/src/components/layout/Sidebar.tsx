import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Shield,
  SquarePen,
  Search,
  Lock,
  UserCheck,
  HeartHandshake,
  ShieldAlert,
  BookOpen,
  HelpCircle,
  Settings,
  PanelLeftClose,
  Trash2,
  MessageSquare,
  User,
  X,
} from 'lucide-react';
import { useAppSession } from '../../context/AppContext';
import { SAFETY_TOPIC_NAV } from '../../data/navigation';
import type { SafetyTopicId } from '../../types';

const TOPIC_ICONS: Record<
  SafetyTopicId,
  React.ComponentType<{ className?: string }>
> = {
  general: MessageSquare,
  privacy: Lock,
  impersonation: UserCheck,
  cyberbullying: HeartHandshake,
  'scam-detection': ShieldAlert,
};

interface SidebarProps {
  collapsed: boolean;
  onCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  onCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    conversations,
    activeConversationId,
    activeConversation,
    createConversation,
    selectConversation,
    deleteConversation,
    displayName,
  } = useAppSession();

  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
    );
  }, [conversations, searchQuery]);

  const handleNewChat = () => {
    createConversation({ topic: 'general', mode: 'chat' });
    if (location.pathname !== '/') navigate('/');
    onCloseMobile();
  };

  const handleSelectTopic = (topicId: SafetyTopicId) => {
    createConversation({
      topic: topicId,
      mode: topicId === 'scam-detection' ? 'scam-check' : 'chat',
    });
    if (location.pathname !== '/') navigate('/');
    onCloseMobile();
  };

  const handleSelectConversation = (id: string) => {
    selectConversation(id);
    if (location.pathname !== '/') navigate('/');
    onCloseMobile();
  };

  const handleNavigateRoute = (path: string) => {
    navigate(path);
    onCloseMobile();
  };

  const renderSidebarBody = (isMobile: boolean) => (
    <div className="flex h-full w-[260px] flex-col bg-[#0E1420] text-[#F1F5F9]">
      {/* Brand + Collapse */}
      <div className="flex h-14 items-center justify-between px-3.5">
        <button
          type="button"
          onClick={handleNewChat}
          className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-left hover:bg-white/[0.04]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B7CFF] to-[#42D9E8] text-[#080D18]">
            <Shield className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#F1F5F9]">
            SafeSphere AI
          </span>
        </button>

        <button
          type="button"
          onClick={isMobile ? onCloseMobile : onCollapse}
          aria-label={isMobile ? 'Close sidebar' : 'Collapse sidebar'}
          className="rounded-lg p-1.5 text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F1F5F9]"
        >
          {isMobile ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* New Chat + Search Conversations */}
      <div className="space-y-2 px-3 pb-3">
        <button
          type="button"
          onClick={handleNewChat}
          className="flex w-full items-center gap-2.5 rounded-lg border border-white/10 bg-[#131B2B] px-3 py-2 text-xs font-medium text-[#F1F5F9] transition-colors hover:border-white/20 hover:bg-[#182235]"
        >
          <SquarePen className="h-3.5 w-3.5 text-[#42D9E8]" aria-hidden="true" />
          <span>New Chat</span>
        </button>

        <search>
          <form onSubmit={(e) => e.preventDefault()} className="relative">
            <label htmlFor={isMobile ? 'search-conv-m' : 'search-conv-d'} className="visually-hidden">
              Search conversations
            </label>
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              id={isMobile ? 'search-conv-m' : 'search-conv-d'}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations"
              className="w-full rounded-lg border border-white/[0.08] bg-[#0B0F17] py-1.5 pl-8 pr-2.5 text-xs text-[#F1F5F9] placeholder-[#64748B] focus:border-white/20"
            />
          </form>
        </search>
      </div>

      {/* Scrollable Navigation + Recent Conversations */}
      <div className="flex-1 overflow-y-auto px-2.5 pb-3">
        {/* Explore Safety Topics */}
        <nav aria-label="Explore Safety Topics" className="mb-4">
          <p className="px-2 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
            Explore Safety Topics
          </p>
          <ul className="space-y-0.5">
            {SAFETY_TOPIC_NAV.map((topic) => {
              const Icon = TOPIC_ICONS[topic.id];
              const isTopicActive =
                location.pathname === '/' &&
                activeConversation?.topic === topic.id;
              return (
                <li key={topic.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectTopic(topic.id)}
                    className={[
                      'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors',
                      isTopicActive
                        ? 'bg-[#182235] text-[#F1F5F9]'
                        : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]',
                    ].join(' ')}
                  >
                    <Icon
                      className={[
                        'h-3.5 w-3.5 shrink-0',
                        isTopicActive ? 'text-[#42D9E8]' : 'text-[#94A3B8]',
                      ].join(' ')}
                      aria-hidden="true"
                    />
                    <span className="truncate">{topic.label}</span>
                  </button>
                </li>
              );
            })}

            <li>
              <button
                type="button"
                onClick={() => handleNavigateRoute('/learning-hub')}
                className={[
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors',
                  location.pathname === '/learning-hub'
                    ? 'bg-[#182235] text-[#F1F5F9]'
                    : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]',
                ].join(' ')}
              >
                <BookOpen
                  className={[
                    'h-3.5 w-3.5 shrink-0',
                    location.pathname === '/learning-hub'
                      ? 'text-[#42D9E8]'
                      : 'text-[#94A3B8]',
                  ].join(' ')}
                  aria-hidden="true"
                />
                <span className="truncate">Learning Hub</span>
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => handleNavigateRoute('/quiz')}
                className={[
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors',
                  location.pathname === '/quiz'
                    ? 'bg-[#182235] text-[#F1F5F9]'
                    : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]',
                ].join(' ')}
              >
                <HelpCircle
                  className={[
                    'h-3.5 w-3.5 shrink-0',
                    location.pathname === '/quiz'
                      ? 'text-[#42D9E8]'
                      : 'text-[#94A3B8]',
                  ].join(' ')}
                  aria-hidden="true"
                />
                <span className="truncate">Safety Quiz</span>
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => handleNavigateRoute('/settings')}
                className={[
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors',
                  location.pathname === '/settings'
                    ? 'bg-[#182235] text-[#F1F5F9]'
                    : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]',
                ].join(' ')}
              >
                <Settings
                  className={[
                    'h-3.5 w-3.5 shrink-0',
                    location.pathname === '/settings'
                      ? 'text-[#42D9E8]'
                      : 'text-[#94A3B8]',
                  ].join(' ')}
                  aria-hidden="true"
                />
                <span className="truncate">Settings</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Recent Conversations below navigation */}
        <section aria-label="Recent conversations">
          <p className="px-2 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
            Recent Conversations
          </p>
          {filteredConversations.length === 0 ? (
            <p className="px-2.5 py-2 text-xs text-[#64748B]">
              {searchQuery.trim()
                ? 'No matching conversations.'
                : 'No conversations yet.'}
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filteredConversations.map((conv) => {
                const isActive =
                  location.pathname === '/' && activeConversationId === conv.id;
                return (
                  <li key={conv.id} className="group relative flex items-center">
                    <button
                      type="button"
                      onClick={() => handleSelectConversation(conv.id)}
                      className={[
                        'flex flex-1 min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 pr-8 text-left text-xs transition-colors',
                        isActive
                          ? 'bg-[#182235] text-[#F1F5F9]'
                          : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]',
                      ].join(' ')}
                    >
                      <MessageSquare
                        className="h-3 w-3 shrink-0 text-[#64748B]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{conv.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteConversation(conv.id)}
                      aria-label={`Delete conversation ${conv.title}`}
                      className="absolute right-1.5 rounded p-1 text-[#64748B] opacity-0 transition-opacity hover:text-red-300 focus:opacity-100 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* User Profile at Bottom */}
      <div className="border-t border-white/[0.08] p-2.5">
        <button
          type="button"
          onClick={() => handleNavigateRoute('/settings')}
          className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/[0.05]"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8B7CFF]/20 text-[#8B7CFF]">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-[#F1F5F9]">
              {displayName}
            </p>
            <p className="truncate text-[11px] text-[#64748B]">
              Student safety session
            </p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        aria-label="Sidebar"
        className={[
          'hidden lg:block shrink-0 border-r border-white/[0.08] bg-[#0E1420] transition-[width] duration-200 overflow-hidden',
          collapsed ? 'w-0 border-r-0' : 'w-[260px]',
        ].join(' ')}
      >
        {!collapsed && renderSidebarBody(false)}
      </aside>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/70"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full border-r border-white/10">
            {renderSidebarBody(true)}
          </div>
        </div>
      )}
    </>
  );
}
