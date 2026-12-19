# Cashnivo — Personal Finance Tracker

> Stay on top of your income, daily expenses, budgets, and savings goals in one place—with built-in voice entry and an AI financial advisor.

<div align="center">

<img src="public/logo.png" alt="Cashnivo Logo" width="200" />

**A practical, responsive personal finance app built with React, Firebase, Tailwind CSS, and Groq AI**

[![React](https://img.shields.io/badge/React-19.2.5-61DAFB?style=flat&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0.10-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-12.13.0-FFCA28?style=flat&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.3.0-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-5.5.19-5A0EF8?style=flat&logo=daisyui&logoColor=white)](https://daisyui.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](#-license--contributions)

<div align="center">
<a href="https://expensetracker-2ab95.web.app/" target="_blank">

![Live Demo](https://img.shields.io/badge/CASHNIVO-LIVE%20DEMO-6366F1?style=for-the-badge&logo=firefox-browser&logoColor=white&labelColor=111827)

</a>
</div>

</div>

---

## 📋 Table of Contents

- [About Cashnivo](#-about-cashnivo)
- [Problem & Solution](#-problem--solution)
- [Key Features](#-key-features)
- [Tech Stack](#️-tech-stack)
- [System Architecture](#️-system-architecture)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Documentation](#-api-documentation)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [License & Contributions](#-license--contributions)

---

## 🎯 About Cashnivo

**Cashnivo** is a personal finance web application built for people who want a clear picture of their money without fighting complicated spreadsheets. From logging a quick expense by voice to checking your monthly savings rate or asking an AI advisor where your budget is slipping, everything lives in a clean, mobile-friendly dashboard.

### What Sets It Apart

- **Clarity Over Clutter**: Filter your dashboard by `This Month`, `Last 2 Months`, `Last 4 Months` (default), `Last 6 Months`, `Last 1 Year`, or `All Time`.
- **Voice-First Quick Entry**: Speak naturally to log an expense or income—Cashnivo transcribes your voice and fills in the form automatically.
- **Actionable Health Metrics**: A live Financial Health Score (`0–100`) summarizes your savings rate, cash flow, and month-over-month spending trend.
- **Built for Every Screen**: Adaptive layouts and mobile-specific charts work comfortably from `320px` phones up to desktop monitors, with full Light and Dark mode support.

---

## 🧠 Problem & Solution

### Everyday Challenges
1. **Manual Entry Fatigue** — Typing out every coffee, grocery run, or bill gets tedious fast, so people stop tracking.
2. **No Big-Picture Feedback** — Raw lists of numbers don't tell you whether your financial habits are actually improving.
3. **Rigid Tools** — Fixed categories and desktop-only tables rarely match how people spend in real life.

### How Cashnivo Helps
- **Speak or Type**: Use Voice Quick Fill powered by Groq Whisper + LLM parsing, or use the standard transaction form.
- **Visual Breakdown**: Responsive Recharts visualizations compare income vs. expenses and highlight top spending categories.
- **Custom Structure**: Create your own income/expense categories, set monthly category budgets, and track dedicated savings goals.

---

## ✨ Key Features

### 🏠 Intelligent Dashboard
- **Time-Range Filter**: Switch seamlessly between `This Month`, `Last 2 Months`, `Last 4 Months`, `Last 6 Months`, `Last 1 Year`, and `All Time`.
- **Financial Health Score**: Calculates a `0–100` score based on savings rate, net cash flow, and monthly spending trends.
- **Summary & Insights**: At-a-glance cards for total balance, income, expenses, savings rate, recent transactions, and quick actions.
- **Responsive Charts**: Income vs. Expense bar charts and Expense Breakdown views (progress bars on compact mobile screens, donut chart on larger screens).

### 🎙️ Voice-Powered Quick Fill
- **Record & Transcribe**: Captures microphone audio via the browser `MediaRecorder` API and transcribes it using Groq's `whisper-large-v3-turbo`.
- **Smart Field Extraction**: Parses the transcript with `openai/gpt-oss-120b` to auto-fill transaction type, amount, matching category, date, and a clean description.

### 🤖 AI Financial Advisor
- **Context-Aware Guidance**: Chat with an AI advisor (`openai/gpt-oss-120b`) that reads your actual transaction context to give plain-language, practical advice.
- **Cloud-Synced History**: Conversations persist across sessions via the backend `/chats` API, with one-click chat clearing.

### 💳 Transactions & Exports
- **Full CRUD**: Add, edit, and delete income or expense records with theme-matched SweetAlert2 confirmations.
- **Search, Filter & Pagination**: Filter by record type (`All`, `Income`, `Expense`), filter by month, or search by description/category.
- **PDF & Excel Export**: Download formatted transaction reports as `.pdf` (`jsPDF`) or `.xlsx` (`SheetJS`).

### 📊 Budgets & Savings Goals
- **Category Budgets**: Set spending limits per category and track progress before overspending.
- **Savings Goals**: Create targets (e.g., Emergency Fund), record deposits, monitor progress bars, and track deadlines.

### 📁 Categories & Security
- **Custom Categories**: Manage separate income and expense categories alongside defaults.
- **Auth & Profiles**: Firebase Email/Password and Google OAuth 2.0 authentication, protected dashboard routes, and ImgBB-hosted profile avatars.
- **Light & Dark Themes**: Consistent blue-to-cyan palette with semantic status colors and a dedicated theme toggle.

---

## 🛠️ Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.2.5 | Component-based UI and state management |
| **Vite** | 8.0.10 | Fast development server and production bundler |
| **React Router** | 7.15.0 | Client-side routing and protected route guards |
| **Tailwind CSS** | 4.3.0 | Utility-first styling via `@tailwindcss/vite` |
| **DaisyUI** | 5.5.19 | Accessible UI components and Light/Dark themes |
| **Recharts** | 3.8.1 | Interactive bar and donut/pie data visualizations |
| **jsPDF & AutoTable** | 4.2.1 / 5.0.8 | Formatted PDF transaction report generation |
| **SheetJS (`xlsx`)** | 0.18.5 | Excel spreadsheet export |
| **React Markdown** | 10.1.0 | Renders formatted AI advisor responses |
| **SweetAlert2** | 11.26.24 | Theme-matched confirmation dialogs |
| **React Toastify** | 11.1.0 | Non-blocking toast notifications |
| **Lucide / React Icons** | 1.14.0 / 5.6.0 | Consistent UI iconography |

### Backend & External Services

| Service | Model / Version | Purpose |
|---|---|---|
| **Firebase** | 12.13.0 | User authentication (Email & Google OAuth) and hosting |
| **Axios** | 1.16.0 | HTTP client with centralized API configuration |
| **Groq AI (Chat)** | `openai/gpt-oss-120b` | AI Financial Advisor & voice text structuring |
| **Groq AI (Audio)** | `whisper-large-v3-turbo` | Speech-to-text transcription for Voice Quick Fill |
| **Custom REST API** | Express / MongoDB | Data persistence for transactions, budgets, goals, categories, and chats |
| **ImgBB API** | REST | Cloud hosting for user profile pictures |

---

## 🏗️ System Architecture

Cashnivo uses a modular **Component-Based Frontend Architecture** backed by Firebase Auth, a custom REST API, and Groq AI endpoints. Feature modules are kept small and focused for readability and maintainability.

### High-Level System Architecture

```mermaid
graph TD
    subgraph PresentationLayer [Presentation Layer]
        UI[React Pages & Dashboard Modules]
        Styles[Tailwind CSS v4 & DaisyUI v5]
        Charts[Recharts Visualizations]
        Export[jsPDF & SheetJS Exports]
    end

    subgraph StateLayer [State & Routing]
        Router[React Router & PrivateRoute]
        Context[AuthProvider Context]
        Local[Component State & Custom Logic]
    end

    subgraph DomainLayer [Domain & Utility Layer]
        Compute[computeDashboardData & Health Score]
        Voice[parseVoiceTransaction & MediaRecorder]
        Helpers[formatCurrency & confirmDelete]
    end

    subgraph IntegrationLayer [API & SDK Layer]
        Axios[axiosInstance HTTP Client]
        AuthSDK[Firebase Auth SDK]
        GroqSDK[Groq REST Client]
    end

    subgraph ExternalServices [External Services]
        Firebase[(Firebase Auth)]
        Backend[(Custom REST API & MongoDB)]
        Groq[(Groq Whisper & gpt-oss-120b)]
        ImgBB[(ImgBB Image Storage)]
    end

    UI --> Router
    UI --> Context
    UI --> Local
    Styles -.-> UI
    Charts -.-> UI
    Export -.-> UI

    UI --> Compute
    UI --> Voice
    UI --> Helpers

    Context --> AuthSDK
    Voice --> GroqSDK
    UI --> Axios

    AuthSDK --> Firebase
    Axios --> Backend
    GroqSDK --> Groq
    UI --> ImgBB
```

### Component Hierarchy

```mermaid
graph TD
    App[RootLayout / App] --> Router[React Router]
    Router --> Public[Public Routes]
    Router --> Private[PrivateRoute Guard]

    Public --> Home[Home Landing Page]
    Public --> Info[About / Contact / Terms]
    Public --> Auth[Login / Register / Reset Password]

    Private --> DashboardLayout[Dashboard Layout]
    DashboardLayout --> Sidebar[Aside & Mobile Drawer]
    DashboardLayout --> Modules[Dashboard Modules]

    Modules --> DashHome[DashboardHome]
    Modules --> AddTrans[AddTransaction & VoiceQuickFill]
    Modules --> TransList[Transactions, Filters & Export]
    Modules --> Budgets[Budgets]
    Modules --> Goals[SavingsGoals]
    Modules --> Categories[Categories]
    Modules --> Profile[Profile]
    Modules --> Chatbot[AiChatbot & ChatbotWindow]

    DashHome --> Summary[FinancialSummary & HealthCard]
    DashHome --> Charts[IncomeExpenseChart & ExpenseBreakdownCard]
    DashHome --> Recent[InsightsActions & RecentTransactions]
```

### Core Data Flows

#### 1. Authentication Lifecycle
```mermaid
sequenceDiagram
    participant User
    participant Client
    participant AuthProvider
    participant Firebase

    User->>Client: Enter credentials or click Google Sign-In
    Client->>Firebase: Authenticate via Firebase Auth SDK
    Firebase-->>Client: User session & token
    Client->>AuthProvider: Sync global user state & currency formatter
    AuthProvider->>Client: Unlock PrivateRoute dashboard pages
```

#### 2. Voice-to-Transaction AI Flow
```mermaid
sequenceDiagram
    participant User
    participant VoiceQuickFill
    participant GroqWhisper as Groq Whisper API
    participant GroqLLM as Groq LLM API
    participant Form as AddTransactionForm

    User->>VoiceQuickFill: Record spoken expense/income
    VoiceQuickFill->>GroqWhisper: POST audio blob (whisper-large-v3-turbo)
    GroqWhisper-->>VoiceQuickFill: Transcribed text
    VoiceQuickFill->>GroqLLM: POST text + user categories (gpt-oss-120b)
    GroqLLM-->>VoiceQuickFill: Structured JSON (type, amount, category, date, note)
    VoiceQuickFill->>Form: Auto-fill form fields for user review
```

#### 3. Transaction Management Flow
```mermaid
sequenceDiagram
    participant User
    participant Component
    participant API as axiosInstance
    participant Database as REST API / MongoDB

    User->>Component: Submit or edit transaction
    Component->>Component: Validate inputs
    Component->>API: POST / PUT / DELETE /transactions
    API->>Database: Persist record
    Database-->>API: JSON response
    API-->>Component: Update UI & trigger toast notification
```

### Design Patterns Used

| Pattern | Implementation | Benefit |
|---|---|---|
| **Context Provider** | `AuthProvider` manages auth state, user profile, and currency formatting | Eliminates prop drilling across routes |
| **Route Guard Wrapper** | `PrivateRoute` protects all dashboard and profile pages | Centralizes access control and redirects |
| **Modular Composition** | Small, single-purpose components (`< 100` lines per file) | Easy to read, debug, and maintain |
| **Pure Domain Helpers** | `computeDashboardData`, `budgetUtils`, and `parseVoiceTransaction` | Separates calculations and AI parsing from JSX |

---

## 📁 Project Structure

```text
c:\ExpenseTracker/
├── public/                              # Static assets (logo, favicon, etc.)
├── src/
│   ├── api/
│   │   └── axiosInstance.js             # Pre-configured Axios client
│   ├── assets/                          # Local images and brand assets
│   ├── Components/
│   │   ├── Footer/                      # Footer & link columns
│   │   ├── Navbar/                      # Navbar, mobile menu, user menu, ThemeToggle
│   │   └── PageLoader/                  # Shared loading indicator
│   ├── Dashboard/
│   │   ├── AiChatbot/                   # AiChatbot, ChatbotWindow, chatbotPrompt
│   │   ├── Aside/                       # Sidebar, mobile drawer, navigation links
│   │   ├── Budgets/                     # Budgets, BudgetCard, BudgetModal, budgetUtils
│   │   ├── DashboardHome/
│   │   │   ├── DashboardHome.jsx
│   │   │   └── components/              # Summary cards, HealthCard, Charts, Insights, Recent
│   │   ├── DashboardLayout/             # Protected dashboard shell
│   │   ├── Goals/                       # SavingsGoals, GoalCard, GoalModals, GoalSummaryCards
│   │   └── Transactions/                # Add/Edit/List/Filter/Export & VoiceQuickFill
│   ├── firebase/
│   │   └── firebase.config.js           # Firebase initialization
│   ├── Pages/                           # Public, Auth, Categories & Profile pages
│   │   ├── Home/                        # Hero, Features, HowItWorks, DashboardPreview, CTA
│   │   └── components/                  # Forms & page subcomponents
│   ├── Provider/
│   │   └── AuthProvider.jsx             # Global authentication & formatting context
│   ├── RootLayout/
│   │   └── RootLayout.jsx               # Public shell wrapper
│   ├── routes/
│   │   ├── dashboardRoutes.jsx          # Dashboard child route definitions
│   │   ├── PrivateRoute.jsx             # Auth route guard
│   │   └── routes.jsx                   # Main router setup
│   ├── utils/
│   │   ├── confirmDelete.js             # Theme-matched SweetAlert2 confirmation helper
│   │   └── formatCurrency.js            # Currency formatting utility
│   ├── App.css
│   ├── App.jsx
│   ├── index.css                        # Tailwind v4 & DaisyUI theme styles
│   └── main.jsx                         # Application entry point
├── .env.local                           # Local environment secrets (not committed)
├── eslint.config.js                     # ESLint configuration
├── firebase.json                        # Firebase Hosting config
├── index.html                           # HTML entry template
├── package.json                         # Dependencies and scripts
├── vercel.json                          # Vercel SPA rewrite rules
├── vite.config.js                       # Vite + Tailwind plugin config
└── README.md
```

---

## 💾 Database Schema

### Transactions Collection
```json
{
  "_id": "ObjectId",
  "type": "expense",
  "amount": 50.00,
  "category": "Groceries",
  "date": "2026-05-16",
  "description": "Weekly grocery shopping",
  "email": "user@example.com",
  "createdAt": "2026-05-16T10:30:00.000Z"
}
```

### Categories Collection
```json
{
  "_id": "ObjectId",
  "name": "Groceries",
  "type": "expense",
  "email": "user@example.com",
  "isDefault": false,
  "createdAt": "2026-05-16T10:30:00.000Z"
}
```

### Savings Goals Collection
```json
{
  "_id": "ObjectId",
  "email": "user@example.com",
  "title": "Emergency Fund",
  "category": "Emergency",
  "targetAmount": 1000.00,
  "savedAmount": 250.00,
  "deadline": "2026-12-31",
  "createdAt": "2026-05-16T10:30:00.000Z"
}
```

---

## ⚡ API Documentation

Cashnivo communicates with a custom REST backend returning JSON responses.

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/transactions?email={email}` | Fetch all transactions for a user | Yes |
| `POST` | `/transactions` | Create a new transaction | Yes |
| `PUT` | `/transactions/{id}` | Update an existing transaction | Yes |
| `DELETE` | `/transactions/{id}` | Delete a transaction | Yes |
| `GET` | `/categories?email={email}` | Fetch default + custom user categories | Yes |
| `POST` | `/categories` | Create a new custom category | Yes |
| `GET` | `/budgets?email={email}` | Fetch all budgets for a user | Yes |
| `POST` | `/budgets` | Create or update a budget | Yes |
| `DELETE` | `/budgets/{id}` | Delete a budget | Yes |
| `GET` | `/goals?email={email}` | Fetch all savings goals for a user | Yes |
| `POST` | `/goals` | Create a new savings goal | Yes |
| `PUT` | `/goals/{id}` | Update goal details or add a deposit | Yes |
| `DELETE` | `/goals/{id}` | Delete a savings goal | Yes |
| `GET` | `/chats?email={email}` | Fetch AI chat history for a user | Yes |
| `POST` | `/chats` | Save or update AI chat history | Yes |
| `DELETE` | `/chats?email={email}` | Clear AI chat history | Yes |
| `GET` | `/stats` | Fetch platform summary statistics | No |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v18+` and **npm** `v9+`
- A **Firebase** project with Email/Password and Google Auth enabled
- A **Groq API Key** (for the AI Financial Advisor and Voice Quick Fill)
- An **ImgBB API Key** (for profile image uploads)

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/SiratimMChy/cashnivo.git
   cd cashnivo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file in the project root:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   VITE_GROQ_API_KEY=your_groq_api_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Lint and build for production**
   ```bash
   npm run lint
   npm run build
   ```

---

## 🌐 Deployment

Cashnivo is ready to deploy on both **Firebase Hosting** and **Vercel**.

### Vercel
`vercel.json` is already configured for client-side React Router rewrites. Connect your GitHub repository in the Vercel dashboard and add your `.env.local` keys in Project Settings.

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
npm run build
firebase deploy
```

---

## 📄 License & Contributions

Contributions, bug reports, and feature ideas are welcome.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to your branch (`git push origin feature/your-feature`)
5. Open a Pull Request

Distributed under the **MIT License**.

*Copyright © 2026 Cashnivo. All rights reserved.*

---

<div align="center">

**Built by Siratim Mustakim Chowdhury**

[![GitHub](https://img.shields.io/badge/GitHub-SiratimMChy-181717?style=flat&logo=github)](https://github.com/SiratimMChy)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Siratim%20Mustakim-0077B5?style=flat&logo=linkedin)](https://www.linkedin.com/in/siratim-mustakim-chowdhury/)
[![Email](https://img.shields.io/badge/Email-chowdhurysiratimmustakim@gmail.com-D14836?style=flat&logo=gmail&logoColor=white)](mailto:chowdhurysiratimmustakim@gmail.com)

</div>
