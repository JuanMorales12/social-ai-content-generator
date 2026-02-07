# SocialAI Generator

AI-powered social media content generator that creates optimized posts for Twitter/X and LinkedIn. Write your topic, choose a tone and platform, and get publish-ready content in seconds — complete with a realistic visual preview.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-AI-4285F4?logo=google&logoColor=white)

---

## Features

- **AI Content Generation** — Generates platform-optimized posts using Google Gemini (gemini-2.5-flash)
- **7 Tone Options** — Professional, Casual, Humorous, Inspiring, Educational, Provocative, Storytelling
- **Platform-Aware Prompts** — Enforces Twitter's 280-char limit, LinkedIn's "See more" threshold, hashtag placement rules
- **Live Preview** — Realistic mockups showing exactly how your post will look on Twitter/X or LinkedIn
- **Character Counter** — Visual progress bar with color feedback (green / yellow / red)
- **Copy to Clipboard** — One-click copy with visual confirmation
- **Dark / Light Mode** — System-aware theme toggle
- **Fully Responsive** — Mobile-first design, works on all screen sizes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| AI | Google Gemini API (`@google/genai`) |
| Theme | next-themes |

## Getting Started

### Prerequisites

- Node.js 18+
- A Google Gemini API key ([get one free here](https://aistudio.google.com/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/social-ai-generator.git
cd social-ai-generator

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

Open `.env.local` and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/generate/route.ts   # POST endpoint — calls Gemini API
│   ├── layout.tsx              # Root layout with theme provider
│   ├── page.tsx                # Main page — orchestrates all components
│   └── globals.css             # Tailwind v4 config + theme variables
├── components/
│   ├── generator/              # Form, tone selector, network selector, results
│   ├── preview/                # Twitter and LinkedIn visual mockups
│   ├── layout/                 # Header, Footer
│   └── ui/                     # ThemeToggle
├── hooks/                      # useGenerate, useCopyToClipboard
├── lib/
│   ├── gemini.ts               # Gemini SDK initialization
│   ├── prompts.ts              # Prompt engineering per platform and tone
│   └── constants.ts            # Character limits, tone/network metadata
├── types/                      # TypeScript interfaces
└── providers/                  # ThemeProvider (next-themes)
```

## How It Works

1. The user enters a topic, selects a tone and target platform
2. The client sends a `POST` request to `/api/generate`
3. The API route builds a platform-specific system prompt with tone modifiers
4. Google Gemini generates the content with tuned parameters (`temperature: 0.8`)
5. The response is displayed alongside a realistic social media preview

### Prompt Engineering

Each platform has dedicated system instructions:

- **Twitter/X** — Strict 280-char enforcement, front-loaded hooks, 1-3 hashtags
- **LinkedIn** — Optimized first 140 chars (mobile "See more" threshold), short paragraphs, 3-5 hashtags at the end, call-to-action

Tones modify the writing style through behavioral instructions rather than simple labels, resulting in more consistent and accurate output.

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/social-ai-generator&env=GEMINI_API_KEY&envDescription=Google%20Gemini%20API%20Key&envLink=https://aistudio.google.com/apikey)

Or deploy manually:

```bash
npm run build
npm start
```

Remember to set `GEMINI_API_KEY` as an environment variable in your hosting platform.

## License

MIT

---

Built by **Juan Morales**
