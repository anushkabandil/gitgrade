# GitGrade

**Analyze GitHub profiles and repositories. Get a score, grade, and actionable insights.**

Live demo: deploy to Vercel in under 2 minutes.

---

## Features

- **Profile Analyzer** — score any public GitHub user (followers, repos, stars, activity, completeness)
- **Repository Analyzer** — score any public repo (stars, forks, license, recency, topics)
- **Compare Mode** — side-by-side head-to-head of two profiles
- **Insights Engine** — human-readable recommendations for each analysis
- **Export Report** — download a structured JSON report
- **Dark / Light mode** — respects system preference, persisted to localStorage
- **Streaming Skeletons** — Next.js `loading.tsx` for instant perceived performance
- **Rate-limit safe** — add a GitHub token to raise limits from 60 → 5 000 req/hr

---

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | Next.js 15 (App Router)           |
| Language    | TypeScript (strict)               |
| Styling     | Tailwind CSS v3                   |
| Data        | GitHub REST API v3                |
| Deployment  | Vercel (zero-config)              |
| Fonts       | Outfit + DM Mono (Google Fonts)   |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                  # Root layout — header, footer, font, theme flash fix
│   ├── globals.css                 # Tailwind base + custom animations
│   ├── page.tsx                    # Home / profile search
│   ├── profile/[username]/
│   │   ├── page.tsx                # Server-rendered profile result
│   │   ├── loading.tsx             # Streaming skeleton
│   │   └── not-found.tsx           # 404 UI
│   ├── repo/
│   │   ├── page.tsx                # Repo search landing
│   │   └── [owner]/[repo]/
│   │       ├── page.tsx            # Server-rendered repo result
│   │       ├── loading.tsx
│   │       └── not-found.tsx
│   ├── compare/
│   │   └── page.tsx                # Compare landing (client form inside)
│   └── api/
│       ├── profile/[username]/route.ts
│       └── repo/[owner]/[repo]/route.ts
│
├── components/
│   ├── ui/                         # Reusable design-system components
│   │   ├── ScoreRing.tsx           # Animated SVG ring
│   │   ├── ScoreBar.tsx            # Animated progress bar
│   │   ├── GradeBadge.tsx          # A/B/C/D pill badge
│   │   ├── InsightList.tsx         # Insight items with icons
│   │   ├── StatCard.tsx            # Metric display card
│   │   ├── ErrorBox.tsx            # Error state
│   │   ├── SectionTitle.tsx        # Label + horizontal rule
│   │   ├── SkeletonCard.tsx        # Loading skeletons
│   │   └── index.ts                # Barrel export
│   ├── layout/
│   │   ├── Header.tsx              # Sticky nav with theme toggle
│   │   ├── Hero.tsx                # Page hero + search bar
│   │   └── Footer.tsx
│   ├── profile/
│   │   ├── ProfileCard.tsx         # Avatar, bio, stats, score panel
│   │   ├── ScoreBreakdownCard.tsx  # Per-factor score bars
│   │   └── ExportButton.tsx        # JSON download (client)
│   ├── repo/
│   │   ├── RepoCard.tsx            # Individual repo card
│   │   ├── RepoGrid.tsx            # Sortable repo grid
│   │   └── RepoHeroCard.tsx        # Full repo analysis card
│   └── compare/
│       ├── CompareForm.tsx         # Client form + results
│       ├── CompareCard.tsx         # One profile side
│       └── HeadToHead.tsx          # Metric bar comparison
│
├── lib/
│   ├── github.ts                   # GitHub API client (server-only)
│   ├── scoring.ts                  # All scoring logic (pure functions)
│   └── utils.ts                    # cn(), colors, helpers, parseRepoInput
│
├── hooks/
│   └── useTheme.ts                 # Dark/light toggle + persistence
│
└── types/
    └── index.ts                    # All TypeScript interfaces
```

---

## Scoring System

### Profile Score (0–100)

| Factor               | Max Points | Notes                                  |
|----------------------|------------|----------------------------------------|
| Followers            | 25         | Logarithmic — rewards growth           |
| Repository Count     | 20         | Own repos only (forks excluded)        |
| Bio Quality          | 10         | Non-empty bio over 10 characters       |
| Profile Completeness | 15         | Name, company, location, blog, Twitter |
| Total Stars          | 15         | Logarithmic across all repos           |
| Recent Activity      | 15         | Repos pushed in last 6 months          |

### Repository Score (0–100)

| Factor      | Max Points | Notes                                  |
|-------------|------------|----------------------------------------|
| Stars       | 25         | Logarithmic                            |
| Forks       | 10         | Logarithmic                            |
| Description | 15         | Non-empty, over 20 characters          |
| License     | 10         | Any SPDX license                       |
| Activity    | 20         | Based on days since last push          |
| Issues      | 10         | 1–49 open issues = max; 0 or 50+ = less|
| Language    | 5          | Any detected language                  |
| Topics      | 5          | Up to 5 topics                         |

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/yourusername/gitgrade.git
cd gitgrade
npm install
```

### 2. Set up environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Optional but recommended — raises rate limit from 60 to 5,000 req/hr
# Create at: https://github.com/settings/tokens (no scopes needed)
GITHUB_TOKEN=ghp_your_token_here
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploy to Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual deploy

```bash
npm install -g vercel
vercel
```

Set the `GITHUB_TOKEN` environment variable in your Vercel project settings under **Settings → Environment Variables**.

---

## Environment Variables

| Variable            | Required | Description                                      |
|---------------------|----------|--------------------------------------------------|
| `GITHUB_TOKEN`      | No       | Personal access token — raises rate limit        |
| `NEXT_PUBLIC_APP_URL`| No      | Your deployment URL (auto-set by Vercel)         |

---

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run type-check   # TypeScript check (no emit)
```

---

## Extending GitGrade

### Add a new scoring factor

1. Open `src/lib/scoring.ts`
2. Add your factor in `scoreProfile()` or `scoreRepo()`
3. Add an entry to `breakdown` with `{ label, value, max }`
4. Push an `Insight` with the right type (`pos/neg/neu/inf`)

### Add a new page

1. Create `src/app/your-page/page.tsx`
2. Add the route to `Header.tsx` NAV array
3. Create `loading.tsx` and `not-found.tsx` as needed

### Add GraphQL support

Replace `ghFetch` calls in `lib/github.ts` with calls to `https://api.github.com/graphql` using `Authorization: bearer TOKEN`. GraphQL gives access to contribution calendars, pinned repos, and private repo counts for authenticated users.

---

## License

MIT — free to use, modify, and deploy.
