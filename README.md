# RevTrack — Spaced Repetition Revision Tracker

A PWA built with React + Vite based on the Ebbinghaus Forgetting Curve.

## Features
- Add topics with subject + study date → 6 revision dates auto-calculated (Day 1, 3, 7, 14, 30, 60)
- Click pills to mark revisions complete/incomplete
- Color coding: 🔴 overdue · 🟡 due today · 🟢 done · ⚫ upcoming
- Progress bar per topic
- Stats dashboard
- Filter tabs: All / Due Today / Overdue / Completed
- Data persists via localStorage
- Installable as PWA (works offline)

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel (2 minutes)

### Option A — Vercel CLI
```bash
npm install -g vercel
npm run build
vercel --prod
```

### Option B — GitHub + Vercel UI
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → Import repo
3. Framework: Vite (auto-detected)
4. Click Deploy ✓

## Project Structure
```
src/
  App.jsx              # Root component + layout
  App.module.css       # App styles
  index.css            # Global CSS variables + resets
  main.jsx             # React entry point
  useTopics.js         # All data logic + localStorage hook
  components/
    AddTopicForm.jsx   # Form to add new topics
    FilterTabs.jsx     # All/Today/Overdue/Completed tabs
    StatsBar.jsx       # Stats dashboard (4 cards)
    TopicCard.jsx      # Individual topic with revision pills
public/
  favicon.svg
  icon-192.png
  icon-512.png
vite.config.js         # Vite + PWA plugin config
```

## Revision Intervals
| Stage | Days After Studying |
|-------|-------------------|
| 1st   | Day 1             |
| 2nd   | Day 3             |
| 3rd   | Day 7             |
| 4th   | Day 14            |
| 5th   | Day 30            |
| 6th   | Day 60            |
