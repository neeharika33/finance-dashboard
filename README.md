# FinVue — Finance Dashboard

A personal finance tracker built with React, TypeScript, and Vite. Track transactions, visualize spending, and manage your budget through a clean dashboard with dark/light mode support.

---

## Setup

**Prerequisites:** Node.js v18+

```bash
unzip FinTrack_Dashboard.zip
cd FinTrack_Dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript type checking |
| `npm run clean` | Delete the `dist/` folder |

---

## Features

- **Dashboard** — KPI cards for balance, income, and expenses, plus four charts: balance trend, income vs. expenses, spending categories, and income sources
- **Transactions** — Searchable, filterable, sortable table with pagination
- **Add / Edit / Delete** — Modal form for managing transactions (Admin role only)
- **Role switching** — Toggle between Admin and Viewer in the header
- **Dark / Light mode** — Toggle in the header or Settings page
- **Responsive** — Full mobile layout with an animated side drawer

---

## Project Overview

The app is entirely client-side with no backend required. It launches with 150 mock transactions generated across the past 60 days.

**State** is managed with React Context for theme and role, and `useState` in `App.tsx` for transactions — keeping data flow simple and explicit.

**Key files:**
- `src/App.tsx` — root component, transaction state, modal control
- `src/types.ts` — type definitions, mock data, chart helper functions
- `src/context/AppContext.tsx` — global theme and role state
- `src/components/` — Dashboard, Transactions, TransactionForm, Settings, Layout

---

## Environment Variables

The app works without any environment variables. Copy `.env.example` to `.env` if needed:

```bash
cp .env.example .env
```

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Reserved for future AI features |
| `APP_URL` | The deployed URL of the app |
