export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export type ResponseStyle = 'concise' | 'detailed';

export type MessageSourceType =
  | 'dm'
  | 'email'
  | 'sms'
  | 'comment'
  | 'url'
  | 'other';

export type SafetyTopicId =
  | 'general'
  | 'privacy'
  | 'impersonation'
  | 'cyberbullying'
  | 'scam-detection';

export type ComposerMode = 'chat' | 'scam-check';

export interface ScamAnalysisResult {
  riskLevel: RiskLevel;
  riskExplanation: string;
  warningSigns: string[];
  recommendedActions: string[];
  safetyPrecautions: string[];
  disclaimer: string;
  model: string;
  analyzedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  kind?: 'text' | 'scam-analysis' | 'error';
  scamAnalysis?: ScamAnalysisResult;
  isError?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  topic: SafetyTopicId;
  mode: ComposerMode;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface HealthStatus {
  ok: boolean;
  service: string;
  status: string;
  geminiConfigured: boolean;
  model: string;
  timestamp: string;
}

export type QuizCategory =
  | 'Online Privacy'
  | 'Phishing Awareness'
  | 'Impersonation'
  | 'Cyberbullying'
  | 'Account Security';

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttemptSummary {
  category: string;
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
}

export interface LearningArticle {
  id: string;
  title: string;
  category:
    | 'Digital Citizenship'
    | 'Online Privacy'
    | 'Social Media Safety'
    | 'Cyberbullying Prevention'
    | 'Phishing Awareness'
    | 'Responsible Content Sharing';
  readTime: string;
  summary: string;
  scenario: string;
  recommendations: string[];
  keyTakeaway: string;
}
