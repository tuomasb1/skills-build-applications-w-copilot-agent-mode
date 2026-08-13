# Octofit Tracker Frontend

React 19 + Vite presentation tier for the Octofit multi-tier application.

## Setup

Install dependencies:

```bash
npm install --prefix octofit-tracker/frontend
```

Run development server:

```bash
npm run dev --prefix octofit-tracker/frontend
```

## Required environment variable

Define `VITE_CODESPACE_NAME` so the frontend can call the Codespaces backend URL.

Example `.env.local` file in `octofit-tracker/frontend`:

```env
VITE_CODESPACE_NAME=your-codespace-name
```

API URL behavior:

- When `VITE_CODESPACE_NAME` is set:
	`https://$VITE_CODESPACE_NAME-8000.app.github.dev/api/[component]/`
- Safe fallback when `VITE_CODESPACE_NAME` is unset:
	`http://localhost:8000/api/[component]/`

The fallback prevents invalid `https://undefined-8000...` API URLs.
