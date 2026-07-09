# Stud Bot

Stud Bot is a multi-assistant AI chat app built with Next.js.  
It provides focused chat modes (educational, coding, work, content, image, and video), provider/model switching, and local chat history.

## Features

- Multiple assistant modes from the landing flow
- Chat UI with streaming responses using `@ai-sdk/react`
- Free/Premium model selection per assistant type
- Provider routing for Google, Groq, OpenRouter, Cerebras, and AI Gateway
- Local session persistence and sidebar chat history
- App Router API routes for chat and model listing

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- Vercel AI SDK (`ai`, `@ai-sdk/*`)
- shadcn/ui style component primitives

## Prerequisites

- Node.js 20+
- npm

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the project root and set:

```bash
GROQ_API_KEY=
OPENROUTER_API_KEY=
CEREBRAS_API_KEY=
NVIDIA_API_KEY=
```

> Keep these values private and never commit `.env.local`.

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` – start local development server
- `npm run build` – create production build
- `npm run start` – run production server
- `npm run lint` – run ESLint

## Project Structure

- `/app` – routes and API endpoints
  - `/app/page.tsx` – landing entry
  - `/app/chatbot/page.tsx` – chat experience
  - `/app/api/chat/route.ts` – chat streaming route
  - `/app/api/models/route.ts` – model listing route
- `/components` – UI building blocks and screens
- `/lib/chat-history.ts` – localStorage-backed session helpers

## Notes

- Chat history is stored in browser localStorage under `stud_bot_chat_sessions`.
- Some premium models are listed in UI but require valid upstream provider access.
