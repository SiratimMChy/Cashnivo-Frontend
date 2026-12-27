# Cashnivo - Personal Finance Tracker

> Keep track of your income, daily expenses, budgets, and savings goals in one place, with voice entry and a built-in AI money guide.

<div align="center">

<img src="public/logo.png" alt="Cashnivo Logo" width="200" />

**A simple, responsive personal finance app built with React, Firebase, Tailwind CSS, and Groq AI**

[![React](https://img.shields.io/badge/React-19.2.5-61DAFB?style=flat&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0.10-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-12.13.0-FFCA28?style=flat&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.3.0-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-5.5.19-5A0EF8?style=flat&logo=daisyui&logoColor=white)](https://daisyui.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](#license-and-contributions)

<div align="center">
<a href="https://expensetracker-2ab95.web.app/" target="_blank">

![Live Demo](https://img.shields.io/badge/CASHNIVO-LIVE%20DEMO-6366F1?style=for-the-badge&logo=firefox-browser&logoColor=white&labelColor=111827)

</a>
</div>

</div>

---

## Table of Contents

- [About Cashnivo](#about-cashnivo)
- [Why I Built This](#why-i-built-this)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [API Documentation](#api-documentation)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [License and Contributions](#license-and-contributions)

---

## About Cashnivo

**Cashnivo** is a personal finance web app made for people who want a clear view of their money without dealing with messy spreadsheets. Whether you want to log a quick expense by voice, check how much you saved this month, or ask an AI assistant where your money is going, everything sits in one clean dashboard.

### What Makes It Useful

- **Flexible Time Filters**: View your numbers for This Month, Last 2 Months, Last 4 Months (default), Last 6 Months, Last 1 Year, or All Time.
- **Voice Quick Entry**: Speak naturally to add an expense or income, and let the app fill in the form for you.
- **Financial Health Score**: Get a live score from 0 to 100 based on your savings rate, cash flow, and monthly spending trend.
- **Works on Any Screen**: Designed to feel comfortable on small phones (`320px`), tablets, and desktops, with both Light and Dark mode.

---

## Why I Built This

### Common Money Tracking Problems
1. **Manual entry gets tiring**: Typing out every small purchase takes too much time, so most people give up after a week.
2. **Raw lists do not tell a story**: Looking at rows of numbers does not show whether your habits are getting better or worse.
3. **Most tools feel rigid**: Fixed categories and desktop-only tables rarely fit how people actually spend day to day.

### How Cashnivo Solves Them
- **Speak or type**: Record a short voice note with Groq Whisper and AI parsing, or use the quick form.
- **Clear charts**: Simple bar and donut charts show how your income compares to your spending and which categories take the most money.
- **Your own rules**: Add custom categories, set monthly spending limits for each category, and track savings goals step by step.

---

## Key Features

### Dashboard Overview
- **Time-Range Filter**: Switch between This Month, Last 2 Months, Last 4 Months, Last 6 Months, Last 1 Year, and All Time.
- **Financial Health Score**: Shows a 0 to 100 score using your savings rate, net cash flow, and monthly spending trend.
- **Summary Cards and Insights**: See your total balance, income, expenses, recent transactions, and quick actions in one view.
- **Responsive Charts**: Income vs. Expense bar charts and Expense Breakdown views (progress bars on small mobile screens and a donut chart on larger screens).

### Voice Quick Fill
- **Record and Transcribe**: Uses your browser microphone (`MediaRecorder` API) and Groq's `whisper-large-v3-turbo` to turn your voice into text.
- **Auto-Fill Fields**: Sends the text to `openai/gpt-oss-120b` to pick the transaction type, amount, matching category, date, and a short note automatically.

### AI Financial Advisor
- **Reads Your Context**: Chat with an AI advisor (`openai/gpt-oss-120b`) that looks at your real transactions and replies in plain, easy-to-understand words.
- **Saved Chat History**: Your chats stay saved in the database across sessions, and you can clear them anytime with one click.

### Transactions and Exports
- **Full CRUD**: Add, edit, and delete income or expense records with theme-matched confirmation popups.
- **Search, Filter, and Pages**: Filter by record type (All, Income, Expense), filter by month, or search by description and category.
- **PDF and Excel Export**: Download your transaction history as a `.pdf` (`jsPDF`) or `.xlsx` (`SheetJS`) file.

### Budgets and Savings Goals
- **Category Budgets**: Set monthly limits for any category and watch your progress so you do not overspend.
- **Savings Goals**: Create targets (like an Emergency Fund), add deposits, and track deadlines and progress bars.

### Categories, Auth, and Themes
- **Custom Categories**: Keep separate lists for income and expense categories alongside the built-in defaults.
- **Accounts and Profiles**: Sign in with Email/Password or Google OAuth through Firebase, with protected dashboard routes and ImgBB profile picture uploads.
- **Light and Dark Mode**: Switch themes anytime with a unified blue-to-cyan look.

---

## Tech Stack

### Frontend

| Technology | Version | What It Does |
|---|---|---|
| **React** | 19.2.5 | Builds the UI components and manages app state |
| **Vite** | 8.0.10 | Runs the local dev server and bundles production builds |
| **React Router** | 7.15.0 | Handles page navigation and protected routes |
| **Tailwind CSS** | 4.3.0 | Styles the app using `@tailwindcss/vite` |
| **DaisyUI** | 5.5.19 | Provides ready UI components and Light/Dark theme support |
| **Recharts** | 3.8.1 | Draws the bar and donut/pie charts |
| **jsPDF & AutoTable** | 4.2.1 / 5.0.8 | Exports transaction tables to PDF |
| **SheetJS (`xlsx`)** | 0.18.5 | Exports transaction data to Excel spreadsheets |
| **React Markdown** | 10.1.0 | Formats replies from the AI advisor |
| **SweetAlert2** | 11.26.24 | Shows clean confirmation dialogs before deleting items |
| **React Toastify** | 11.1.0 | Displays quick success and error toast messages |
| **Lucide / React Icons** | 1.14.0 / 5.6.0 | Supplies icons across the UI |

### Backend and External Services

| Service | Model / Version | What It Does |
|---|---|---|
| **Firebase** | 12.13.0 | Handles Email and Google login plus web hosting |
| **Axios** | 1.16.0 | Sends HTTP requests to the backend API |
| **Groq AI (Chat)** | `openai/gpt-oss-120b` | Powers the AI advisor and voice text parsing |
| **Groq AI (Audio)** | `whisper-large-v3-turbo` | Converts recorded voice into text |
| **Custom REST API** | Express / MongoDB | Stores transactions, budgets, goals, categories, and chats |
| **ImgBB API** | REST | Hosts uploaded user profile photos |

---

## System Architecture

Cashnivo is organized into small, single-purpose React components (kept under 100 lines per source file) backed by Firebase Auth, a custom REST API, and Groq AI endpoints.

### High-Level System Architecture

```mermaid
graph TD
    subgraph PresentationLayer [Presentation Layer]
        UI[React Pages and Dashboard Modules]
        Styles[Tailwind CSS v4 and DaisyUI v5]
        Charts[Recharts Visualizations]
        Export[jsPDF and SheetJS Exports]
    end

    subgraph StateLayer [State and Routing]
        Router[React Router and PrivateRoute]
        Context[AuthProvider Context]
        Local[Component State]
    end

    subgraph DomainLayer [Helpers and Logic]
        Compute[computeDashboardData and Health Score]
        Voice[parseVoiceTransaction and MediaRecorder]
        Helpers[formatCurrency and confirmDelete]
    end

    subgraph IntegrationLayer [API and SDK Layer]
        Axios[axiosInstance HTTP Client]
        AuthSDK[Firebase Auth SDK]
        GroqSDK[Groq REST Client]
    end

    subgraph ExternalServices [External Services]
        Firebase[(Firebase Auth)]
        Backend[(Custom REST API and MongoDB)]
        Groq[(Groq Whisper and gpt-oss-120b)]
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
    App[RootLayout and App] --> Router[React Router]
    Router --> Public[Public Routes]
    Router --> Private[PrivateRoute Guard]

    Public --> Home[Home Page]
    Public --> Info[About / Contact / Terms]
    Public --> Auth[Login / Register / Forget Password]

    Home --> Hero[Hero]
    Home --> Features[Features and HowItWorks]
    Home --> Preview[DashboardPreview and CTA]

    Private --> DashboardLayout[DashboardLayout]
    DashboardLayout --> Sidebar[Aside and AsideMobileDrawer]
    DashboardLayout --> Modules[Dashboard Modules]

    Modules --> DashHome[DashboardHome]
    Modules --> AddTrans[AddTransaction and VoiceQuickFill]
    Modules --> TransList[Transactions, Filters, and Export]
    Modules --> Budgets[Budgets and BudgetModal]
    Modules --> Goals[SavingsGoals and GoalModals]
    Modules --> Categories[Categories]
    Modules --> Profile[Profile]
    Modules --> Chatbot[AiChatbot and ChatbotWindow]

    DashHome --> Summary[SummaryStatCards, FinancialSummary, and HealthCard]
    DashHome --> Charts[IncomeExpenseChart and ExpenseBreakdownCard]
    DashHome --> Recent[InsightsActions and RecentTransactions]
```

### Core Data Flows

#### 1. Login and Route Protection
```mermaid
sequenceDiagram
    participant User
    participant Client
    participant AuthProvider
    participant Firebase

    User->>Client: Enters email/password or clicks Google Sign-In
    Client->>Firebase: Verifies user with Firebase Auth SDK
    Firebase-->>Client: Returns user session and token
    Client->>AuthProvider: Updates global user state and currency helper
    AuthProvider->>Client: Unlocks PrivateRoute dashboard pages
```

#### 2. Voice-to-Transaction Flow
```mermaid
sequenceDiagram
    participant User
    participant VoiceQuickFill
    participant GroqWhisper as Groq Whisper API
    participant GroqLLM as Groq LLM API
    participant Form as AddTransactionForm

    User->>VoiceQuickFill: Speaks an expense or income
    VoiceQuickFill->>GroqWhisper: Sends audio blob (whisper-large-v3-turbo)
    GroqWhisper-->>VoiceQuickFill: Returns plain text transcript
    VoiceQuickFill->>GroqLLM: Sends text and user categories (gpt-oss-120b)
    GroqLLM-->>VoiceQuickFill: Returns JSON (type, amount, category, date, note)
    VoiceQuickFill->>Form: Fills form fields so the user can review and save
```

#### 3. Transaction Save and Update Flow
```mermaid
sequenceDiagram
    participant User
    participant Component
    participant API as axiosInstance
    participant Database as REST API / MongoDB

    User->>Component: Submits or edits a transaction
    Component->>Component: Checks required fields
    Component->>API: Sends POST, PUT, or DELETE to /transactions
    API->>Database: Saves or updates record
    Database-->>API: Returns JSON response
    API-->>Component: Refreshes UI and shows toast message
```

### Design Patterns Used

| Pattern | How It Is Used | Why It Helps |
|---|---|---|
| **Context Provider** | `AuthProvider` shares user login state and currency formatting across pages | Avoids passing props down through many layers |
| **Route Guard** | `PrivateRoute` wraps all dashboard and profile pages | Keeps private pages blocked until a user logs in |
| **Small Focused Files** | Components and helpers are split into small files under 100 lines | Makes code quick to read, test, and update |
| **Shared Helper Functions** | `computeDashboardData`, `budgetUtils`, and `parseVoiceTransaction` hold math and AI logic | Keeps JSX files clean and focused on layout |

---

## Project Structure

```text
c:\ExpenseTracker/
├── public/                              # Static files (logo, favicon)
├── src/
│   ├── api/
│   │   └── axiosInstance.js             # Shared Axios client config
│   ├── assets/                          # Local images and brand graphics
│   ├── Components/
│   │   ├── Footer/                      # Footer and link columns
│   │   ├── Navbar/                      # Navbar, mobile menu, user menu, ThemeToggle
│   │   └── PageLoader/                  # Loading spinner shown while data loads
│   ├── Dashboard/
│   │   ├── AiChatbot/                   # AiChatbot, ChatbotWindow, chatbotPrompt
│   │   ├── Aside/                       # Sidebar, mobile drawer, nav links
│   │   ├── Budgets/                     # Budgets, BudgetCard, BudgetModal, budgetUtils
│   │   ├── DashboardHome/
│   │   │   ├── DashboardHome.jsx
│   │   │   └── components/              # Summary cards, HealthCard, Charts, Insights, Recent
│   │   ├── DashboardLayout/             # Protected dashboard layout wrapper
│   │   ├── Goals/                       # SavingsGoals, GoalCard, GoalModals, GoalSummaryCards
│   │   └── Transactions/                # Add/Edit/List/Filter/Export and VoiceQuickFill
│   ├── firebase/
│   │   └── firebase.config.js           # Firebase setup
│   ├── Pages/                           # Public pages, Auth pages, Categories, and Profile
│   │   ├── Home/                        # Hero, Features, HowItWorks, DashboardPreview, CTA
│   │   └── components/                  # Forms and smaller page sections
│   ├── Provider/
│   │   └── AuthProvider.jsx             # Global auth and currency context
│   ├── RootLayout/
│   │   └── RootLayout.jsx               # Public layout wrapper
│   ├── routes/
│   │   ├── dashboardRoutes.jsx          # Dashboard child routes
│   │   ├── PrivateRoute.jsx             # Protected route wrapper
│   │   └── routes.jsx                   # Main app router
│   ├── utils/
│   │   ├── confirmDelete.js             # Theme-matched SweetAlert2 delete prompt
│   │   └── formatCurrency.js            # Currency formatting helper
│   ├── App.css
│   ├── App.jsx
│   ├── index.css                        # Tailwind v4 and DaisyUI styles
│   └── main.jsx                         # React entry point
├── .env.local                           # Local environment keys (not committed)
├── eslint.config.js                     # ESLint rules
├── firebase.json                        # Firebase Hosting settings
├── index.html                           # HTML entry file
├── package.json                         # Project dependencies and scripts
├── vercel.json                          # Vercel SPA routing rules
├── vite.config.js                       # Vite and Tailwind plugin config
└── README.md
```

---

## Database Schema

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

## API Documentation

Cashnivo connects to a custom REST API that returns JSON responses.

| Method | Endpoint | What It Does | Auth |
|---|---|---|---|
| `GET` | `/transactions?email={email}` | Gets all transactions for a user | Yes |
| `POST` | `/transactions` | Adds a new transaction | Yes |
| `PUT` | `/transactions/{id}` | Updates an existing transaction | Yes |
| `DELETE` | `/transactions/{id}` | Deletes a transaction | Yes |
| `GET` | `/categories?email={email}` | Gets default and custom user categories | Yes |
| `POST` | `/categories` | Adds a new custom category | Yes |
| `GET` | `/budgets?email={email}` | Gets all budgets for a user | Yes |
| `POST` | `/budgets` | Creates or updates a budget | Yes |
| `DELETE` | `/budgets/{id}` | Deletes a budget | Yes |
| `GET` | `/goals?email={email}` | Gets all savings goals for a user | Yes |
| `POST` | `/goals` | Creates a new savings goal | Yes |
| `PUT` | `/goals/{id}` | Updates a goal or adds a deposit | Yes |
| `DELETE` | `/goals/{id}` | Deletes a savings goal | Yes |
| `GET` | `/chats?email={email}` | Loads saved AI chat history for a user | Yes |
| `POST` | `/chats` | Saves or updates AI chat history | Yes |
| `DELETE` | `/chats?email={email}` | Clears AI chat history | Yes |
| `GET` | `/stats` | Gets public platform summary stats | No |

---

## Getting Started

### What You Need First
- **Node.js** `v18+` and **npm** `v9+`
- A **Firebase** project with Email/Password and Google login turned on
- A **Groq API Key** for the AI advisor and Voice Quick Fill
- An **ImgBB API Key** for profile photo uploads

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/SiratimMChy/cashnivo.git
   cd cashnivo
   ```

2. **Install packages**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root folder:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   VITE_GROQ_API_KEY=your_groq_api_key
   ```

4. **Run the local dev server**
   ```bash
   npm run dev
   ```

5. **Check lint and build for production**
   ```bash
   npm run lint
   npm run build
   ```

---

## Deployment

Cashnivo is set up to deploy cleanly on both **Firebase Hosting** and **Vercel**.

### Vercel
`vercel.json` already handles client-side React Router paths. Connect your GitHub repo in Vercel and add your `.env.local` keys in Project Settings.

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
npm run build
firebase deploy
```

---

## License and Contributions

Pull requests, bug reports, and ideas are always welcome.

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to your branch (`git push origin feature/your-feature`)
5. Open a Pull Request

Distributed under the **MIT License**.

*Copyright 2026 Cashnivo. All rights reserved.*

---

<div align="center">

**Built by Siratim Mustakim Chowdhury**

[![GitHub](https://img.shields.io/badge/GitHub-SiratimMChy-181717?style=flat&logo=github)](https://github.com/SiratimMChy)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Siratim%20Mustakim-0077B5?style=flat&logo=linkedin)](https://www.linkedin.com/in/siratim-mustakim-chowdhury/)
[![Email](https://img.shields.io/badge/Email-chowdhurysiratimmustakim@gmail.com-D14836?style=flat&logo=gmail&logoColor=white)](mailto:chowdhurysiratimmustakim@gmail.com)

</div>
