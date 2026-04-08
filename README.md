# 📅 Wall Calendar — Frontend Engineering Challenge

A polished, interactive wall calendar component built with **Next.js (App Router)**, **React**, **TypeScript**, **TailwindCSS**, and **date-fns**.

---

## ✨ Features

### Core (Mandatory)
- **Wall Calendar Aesthetic** — Split layout with a full-bleed hero photo on the left and a clean calendar grid on the right. Inspired by a physical wall calendar with decorative spiral rings at the top.
- **Date Range Selector** — Click once to set a start date, hover to preview the range live, click again to set the end date. Clear visual states for start, end, and in-between days.
- **Integrated Notes** — Per-month notes textarea that auto-saves to `localStorage`. Notes persist across page refreshes and are tied to the viewed month.
- **Fully Responsive** — Desktop: side-by-side hero + calendar. Mobile: stacked vertically, touch-friendly day cells.

### Extra / Stand-Out
- **Per-month themes** — Each month has a unique hero image, accent color, and scenic label.
- **Live range preview** — Hover after picking a start date to see the range highlight in real-time.
- **Holiday indicators** — Indian public holidays marked with a dot; hover shows a tooltip.
- **Month flip animation** — Smooth fade when navigating months.
- **Auto-save indicator** — Subtle "✓ Saved" confirmation after notes save.
- **Keyboard accessible** — Day cells support `Enter` key and proper `aria-*` attributes.

---

## 🗂 Project Structure

```
wall-calendar/
├── app/
│   ├── layout.tsx          # Root layout with Google Fonts
│   ├── page.tsx            # Entry page
│   └── globals.css         # Tailwind + custom CSS
├── components/
│   ├── Calendar.tsx        # Root component
│   ├── DayCell.tsx         # Single day cell with all visual states
│   ├── HeroImage.tsx       # Left panel: photo, spiral rings, month overlay
│   ├── MonthHeader.tsx     # Navigation row: prev/next + month title
│   └── NotesSection.tsx    # Notes textarea with localStorage persistence
├── hooks/
│   ├── useCalendar.ts      # Month navigation + grid generation
│   └── useDateRange.ts     # Date range selection logic
├── utils/
│   └── calendarUtils.ts    # date-fns helpers, themes, holidays
└── types/
    └── index.ts            # Shared TypeScript interfaces
```

---

## 🚀 Running Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/wall-calendar.git
cd wall-calendar

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open http://localhost:3000
```

---

## 🌐 Deploying to Vercel

### Option A — CLI
```bash
npm install -g vercel
vercel
```

### Option B — GitHub
1. Push to GitHub
2. Go to vercel.com → Add New Project → Import repo
3. Leave defaults → Deploy

---

## 🎬 Demo Video Suggestions

1. **Page load** — hero image, month name, calendar grid
2. **Month navigation** — show image + theme changing per month
3. **Date range** — click start, hover to preview live, click end, show range badge
4. **Notes** — type a note, show "✓ Saved", refresh to confirm persistence
5. **Holiday tooltip** — hover a holiday dot
6. **Responsive** — DevTools mobile viewport showing stacked layout

---

## 🏗 Technical Decisions

| Decision | Rationale |
|---|---|
| `date-fns` | Immutable, tree-shakable, precise calendar math |
| `localStorage` | Per-spec: no backend; survives refresh |
| Separate hooks | Single-responsibility; easy to test in isolation |
| `previewRange` pattern | Shows hover preview without mutating committed range state |
| Per-month theme object | Drives accent color + hero from one source of truth |

---

*Built for Frontend Engineering Challenge — Summer Internship 2025*
