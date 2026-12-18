import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type {
  ChatMessage,
  ComposerMode,
  Conversation,
  QuizAttemptSummary,
  ResponseStyle,
  SafetyTopicId,
} from '../types';

interface PersistedState {
  displayName: string;
  responseStyle: ResponseStyle;
  conversations: Conversation[];
  activeConversationId: string | null;
  checkedPrivacyItems: string[];
  quizAttempts: QuizAttemptSummary[];
}

interface AppContextValue extends PersistedState {
  activeConversation: Conversation | null;
  setDisplayName: (name: string) => void;
  setResponseStyle: (style: ResponseStyle) => void;
  createConversation: (opts?: {
    topic?: SafetyTopicId;
    mode?: ComposerMode;
    title?: string;
  }) => Conversation;
  selectConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  clearActiveConversation: () => void;
  clearAllConversations: () => void;
  setActiveConversationMode: (mode: ComposerMode) => void;
  appendMessageToConversation: (
    conversationId: string,
    message: ChatMessage
  ) => void;
  togglePrivacyChecklist: (itemId: string) => void;
  recordQuizAttempt: (attempt: QuizAttemptSummary) => void;
  resetSessionData: () => void;
}

const STORAGE_KEY = 'safesphere_ai_workspace_v2';

const TOPIC_DEFAULT_TITLES: Record<SafetyTopicId, string> = {
  general: 'New conversation',
  privacy: 'Privacy Protection',
  impersonation: 'Impersonation Awareness',
  cyberbullying: 'Cyberbullying Support',
  'scam-detection': 'Scam Detection',
};

const DEFAULT_STATE: PersistedState = {
  displayName: 'Campus Student',
  responseStyle: 'concise',
  conversations: [],
  activeConversationId: null,
  checkedPrivacyItems: [],
  quizAttempts: [],
};

function makeConversation(opts?: {
  topic?: SafetyTopicId;
  mode?: ComposerMode;
  title?: string;
}): Conversation {
  const topic = opts?.topic || 'general';
  const mode = opts?.mode || (topic === 'scam-detection' ? 'scam-check' : 'chat');
  const now = new Date().toISOString();
  return {
    id: `conv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: opts?.title || TOPIC_DEFAULT_TITLES[topic],
    topic,
    mode,
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
}

function summarizeTitle(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return 'New conversation';
  return normalized.length > 46
    ? `${normalized.slice(0, 46).trimEnd()}…`
    : normalized;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      conversations: Array.isArray(parsed.conversations)
        ? parsed.conversations
        : [],
      checkedPrivacyItems: Array.isArray(parsed.checkedPrivacyItems)
        ? parsed.checkedPrivacyItems
        : [],
      quizAttempts: Array.isArray(parsed.quizAttempts)
        ? parsed.quizAttempts
        : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors safely.
    }
  }, [state]);

  const activeConversation = useMemo(
    () =>
      state.conversations.find((c) => c.id === state.activeConversationId) ||
      null,
    [state.conversations, state.activeConversationId]
  );

  const setDisplayName = useCallback((name: string) => {
    const clean = name.trim().slice(0, 40) || 'Campus Student';
    setState((prev) => ({ ...prev, displayName: clean }));
  }, []);

  const setResponseStyle = useCallback((responseStyle: ResponseStyle) => {
    setState((prev) => ({ ...prev, responseStyle }));
  }, []);

  const createConversation = useCallback(
    (opts?: {
      topic?: SafetyTopicId;
      mode?: ComposerMode;
      title?: string;
    }) => {
      const targetTopic = opts?.topic || 'general';
      const targetMode =
        opts?.mode || (targetTopic === 'scam-detection' ? 'scam-check' : 'chat');

      const created = makeConversation({
        topic: targetTopic,
        mode: targetMode,
        title: opts?.title,
      });

      setState((prev) => {
        const existingEmpty = prev.conversations.find(
          (c) =>
            c.messages.length === 0 &&
            c.topic === targetTopic &&
            c.mode === targetMode
        );
        if (existingEmpty) {
          return {
            ...prev,
            activeConversationId: existingEmpty.id,
          };
        }
        return {
          ...prev,
          conversations: [created, ...prev.conversations].slice(0, 30),
          activeConversationId: created.id,
        };
      });

      return created;
    },
    []
  );

  const selectConversation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      activeConversationId: id,
    }));
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setState((prev) => {
      const remaining = prev.conversations.filter((c) => c.id !== id);
      const nextActive =
        prev.activeConversationId === id
          ? remaining[0]?.id || null
          : prev.activeConversationId;
      return {
        ...prev,
        conversations: remaining,
        activeConversationId: nextActive,
      };
    });
  }, []);

  const clearActiveConversation = useCallback(() => {
    setState((prev) => {
      if (!prev.activeConversationId) return prev;
      return {
        ...prev,
        conversations: prev.conversations.map((c) =>
          c.id === prev.activeConversationId
            ? {
                ...c,
                messages: [],
                title: TOPIC_DEFAULT_TITLES[c.topic],
                updatedAt: new Date().toISOString(),
              }
            : c
        ),
      };
    });
  }, []);

  const clearAllConversations = useCallback(() => {
    setState((prev) => ({
      ...prev,
      conversations: [],
      activeConversationId: null,
    }));
  }, []);

  const setActiveConversationMode = useCallback((mode: ComposerMode) => {
    setState((prev) => {
      if (!prev.activeConversationId) {
        const created = makeConversation({
          topic: mode === 'scam-check' ? 'scam-detection' : 'general',
          mode,
        });
        return {
          ...prev,
          conversations: [created, ...prev.conversations].slice(0, 30),
          activeConversationId: created.id,
        };
      }
      return {
        ...prev,
        conversations: prev.conversations.map((c) =>
          c.id === prev.activeConversationId ? { ...c, mode } : c
        ),
      };
    });
  }, []);

  const appendMessageToConversation = useCallback(
    (conversationId: string, message: ChatMessage) => {
      setState((prev) => {
        const exists = prev.conversations.some((c) => c.id === conversationId);
        const now = new Date().toISOString();

        if (!exists) {
          const fresh: Conversation = {
            id: conversationId,
            title:
              message.role === 'user'
                ? summarizeTitle(message.content)
                : 'New conversation',
            topic:
              message.kind === 'scam-analysis' ? 'scam-detection' : 'general',
            mode: message.kind === 'scam-analysis' ? 'scam-check' : 'chat',
            createdAt: now,
            updatedAt: now,
            messages: [message],
          };
          return {
            ...prev,
            conversations: [fresh, ...prev.conversations].slice(0, 30),
            activeConversationId: fresh.id,
          };
        }

        const updated = prev.conversations.map((c) => {
          if (c.id !== conversationId) return c;
          const isFirstUserMsg =
            message.role === 'user' &&
            !c.messages.some((m) => m.role === 'user');
          return {
            ...c,
            title: isFirstUserMsg ? summarizeTitle(message.content) : c.title,
            updatedAt: now,
            messages: [...c.messages, message],
          };
        });

        // Move updated conversation to top of recent list
        const target = updated.find((c) => c.id === conversationId);
        const others = updated.filter((c) => c.id !== conversationId);

        return {
          ...prev,
          conversations: target ? [target, ...others] : updated,
        };
      });
    },
    []
  );

  const togglePrivacyChecklist = useCallback((itemId: string) => {
    setState((prev) => {
      const exists = prev.checkedPrivacyItems.includes(itemId);
      return {
        ...prev,
        checkedPrivacyItems: exists
          ? prev.checkedPrivacyItems.filter((id) => id !== itemId)
          : [...prev.checkedPrivacyItems, itemId],
      };
    });
  }, []);

  const recordQuizAttempt = useCallback((attempt: QuizAttemptSummary) => {
    setState((prev) => ({
      ...prev,
      quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 10),
    }));
  }, []);

  const resetSessionData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setState(DEFAULT_STATE);
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        activeConversation,
        setDisplayName,
        setResponseStyle,
        createConversation,
        selectConversation,
        deleteConversation,
        clearActiveConversation,
        clearAllConversations,
        setActiveConversationMode,
        appendMessageToConversation,
        togglePrivacyChecklist,
        recordQuizAttempt,
        resetSessionData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppSession() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppSession must be used inside AppProvider');
  }
  return ctx;
}
