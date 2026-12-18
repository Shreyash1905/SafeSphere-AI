# SafeSphere AI

**AI-Powered Social Media Safety Assistant for College Students**

SafeSphere AI is a conversational AI web application modeled after modern AI assistants (ChatGPT, Claude, Google Gemini) to help college students navigate social media privacy, impersonation, cyberbullying support, phishing, online scams, and account security.

---

## Project Structure

```text
SafeSphere-AI/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── chat/
│   │   │   │   ├── MarkdownContent.tsx
│   │   │   │   ├── ScamAnalysisCard.tsx
│   │   │   │   └── TopicReferenceDrawer.tsx
│   │   │   ├── layout/
│   │   │   │   ├── AppShell.tsx
│   │   │   │   └── Sidebar.tsx
│   │   │   └── ui/
│   │   │       └── RiskBadge.tsx
│   │   ├── context/
│   │   │   └── AppContext.tsx
│   │   ├── data/
│   │   │   ├── modules.ts
│   │   │   ├── navigation.ts
│   │   │   └── quizQuestions.ts
│   │   ├── pages/
│   │   │   ├── ChatPage.tsx
│   │   │   ├── QuizPage.tsx
│   │   │   └── SettingsPage.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js
│   │   ├── middleware/
│   │   │   ├── rateLimiter.js
│   │   │   └── validate.js
│   │   ├── routes/
│   │   │   ├── analyze.js
│   │   │   ├── chat.js
│   │   │   └── health.js
│   │   ├── services/
│   │   │   └── gemini.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Key Features

- **Conversation-First AI Interface:** Opens directly to a centered welcome screen and full-height conversational workspace with multi-conversation history, search, auto-growing composer, stop-generation support, copy actions, and Markdown rendering.
- **Integrated Scam Check Mode:** Toggle **Scam Check** directly inside the composer (or select **Scam Detection** in the sidebar) to scan suspicious DMs, emails, SMS messages, or unverified URLs via `POST /api/analyze-message` and render structured Risk Level, Warning Signs, Explanation, and Recommended Actions inline.
- **Safety Topic Reference Guides:** Access structured Privacy Protection checklists, Impersonation 5-step response workflows, Cyberbullying evidence/reporting guides, and Learning Hub topics from the sidebar or Safety Guide drawer without leaving the conversation.
- **Safety Quiz & Settings:** Dedicated, minimal Safety Quiz across 5 categories and Settings page for response preferences and live `/api/health` checks.

---

## Setup & Running Locally

### 1. Configure Backend Environment

```bash
cd ~/Desktop/SafeSphere-AI/backend
cp .env.example .env
```

Add your Google Gemini API key to `backend/.env`:

```env
PORT=3001
GEMINI_API_KEY=your_actual_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
CORS_ORIGIN=http://localhost:5173
```

### 2. Install & Run

Backend (`http://localhost:3001`):

```bash
cd ~/Desktop/SafeSphere-AI/backend
npm install
npm run dev
```

Frontend (`http://localhost:5173`):

```bash
cd ~/Desktop/SafeSphere-AI/frontend
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.
