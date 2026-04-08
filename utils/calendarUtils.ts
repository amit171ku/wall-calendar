import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  isToday,
  format,
} from "date-fns";
import type { DateRange, Holiday, MonthTheme } from "@/types";

/**
 * Generate a 6-week grid of dates for the given month.
 * Always starts on Sunday to align the grid correctly.
 */
export function buildCalendarGrid(date: Date): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  return eachDayOfInterval({ start: gridStart, end: gridEnd });
}

/** Check if a day is in the current viewed month */
export function isCurrentMonth(day: Date, viewDate: Date): boolean {
  return isSameMonth(day, viewDate);
}

/** Check if a day is today */
export function isDayToday(day: Date): boolean {
  return isToday(day);
}

/** Check if a day is the range start */
export function isRangeStart(day: Date, range: DateRange): boolean {
  return !!range.start && isSameDay(day, range.start);
}

/** Check if a day is the range end */
export function isRangeEnd(day: Date, range: DateRange): boolean {
  return !!range.end && isSameDay(day, range.end);
}

/** Check if a day falls between start and end (exclusive) */
export function isInRange(day: Date, range: DateRange): boolean {
  if (!range.start || !range.end) return false;
  const start = range.start < range.end ? range.start : range.end;
  const end = range.start < range.end ? range.end : range.start;
  return isWithinInterval(day, { start, end }) &&
    !isSameDay(day, start) &&
    !isSameDay(day, end);
}

/** Format a date range as a readable string */
export function formatRange(range: DateRange): string {
  if (!range.start) return "";
  if (!range.end || isSameDay(range.start, range.end)) {
    return format(range.start, "MMMM d, yyyy");
  }
  const start = range.start < range.end ? range.start : range.end;
  const end = range.start < range.end ? range.end : range.start;
  if (format(start, "MMMM yyyy") === format(end, "MMMM yyyy")) {
    return `${format(start, "MMMM d")} – ${format(end, "d, yyyy")}`;
  }
  return `${format(start, "MMM d")} – ${format(end, "MMM d, yyyy")}`;
}

/** localStorage key for notes */
export function notesKey(year: number, month: number): string {
  return `wall-cal-notes-${year}-${month}`;
}

/** Indian public holidays (0-indexed months) */
export const HOLIDAYS: Holiday[] = [
  { month: 0,  day: 1,  name: "New Year's Day",         emoji: "🎉" },
  { month: 0,  day: 26, name: "Republic Day",            emoji: "🇮🇳" },
  { month: 2,  day: 17, name: "Holi",                    emoji: "🌈" },
  { month: 3,  day: 14, name: "Dr. Ambedkar Jayanti",    emoji: "✊" },
  { month: 4,  day: 1,  name: "Labour Day",              emoji: "🔨" },
  { month: 7,  day: 15, name: "Independence Day",        emoji: "🇮🇳" },
  { month: 9,  day: 2,  name: "Gandhi Jayanti",          emoji: "☮️" },
  { month: 9,  day: 12, name: "Dussehra",                emoji: "🪔" },
  { month: 10, day: 1,  name: "Diwali",                  emoji: "🪔" },
  { month: 11, day: 25, name: "Christmas",               emoji: "🎄" },
];

export function getHoliday(day: Date): Holiday | undefined {
  return HOLIDAYS.find(
    (h) => h.month === day.getMonth() && h.day === day.getDate()
  );
}

/** Per-month visual themes — accent colors + curated Unsplash images */
export const MONTH_THEMES: MonthTheme[] = [
  { accent: "#3b82f6", accentLight: "#dbeafe", accentDark: "#1d4ed8", imageUrl: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=85", label: "Winter Peaks" },
  { accent: "#ec4899", accentLight: "#fce7f3", accentDark: "#be185d", imageUrl: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=85", label: "Cherry Blossoms" },
  { accent: "#10b981", accentLight: "#d1fae5", accentDark: "#065f46", imageUrl: "https://images.unsplash.com/photo-1490750967868-88df5691cc95?w=800&q=85", label: "Spring Bloom" },
  { accent: "#f59e0b", accentLight: "#fef3c7", accentDark: "#b45309", imageUrl: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800&q=85", label: "Golden Fields" },
  { accent: "#8b5cf6", accentLight: "#ede9fe", accentDark: "#5b21b6", imageUrl: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=85", label: "Lavender Season" },
  { accent: "#06b6d4", accentLight: "#cffafe", accentDark: "#0e7490", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85", label: "Ocean Tides" },
  { accent: "#f97316", accentLight: "#ffedd5", accentDark: "#c2410c", imageUrl: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=85", label: "Summer Sun" },
  { accent: "#64748b", accentLight: "#f1f5f9", accentDark: "#334155", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85", label: "Mountain Mist" },
  { accent: "#dc2626", accentLight: "#fee2e2", accentDark: "#991b1b", imageUrl: "https://images.unsplash.com/photo-1477005264461-b0e201668d92?w=800&q=85", label: "Autumn Fire" },
  { accent: "#a16207", accentLight: "#fef9c3", accentDark: "#713f12", imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=85", label: "Harvest Gold" },
  { accent: "#6366f1", accentLight: "#e0e7ff", accentDark: "#3730a3", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85", label: "Frost & Fog" },
  { accent: "#0ea5e9", accentLight: "#e0f2fe", accentDark: "#0369a1", imageUrl: "https://images.unsplash.com/photo-1482275548304-a58859dc31b7?w=800&q=85", label: "Winter Snow" },
];

export const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
