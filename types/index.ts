export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Holiday {
  month: number; // 0-indexed
  day: number;
  name: string;
  emoji: string;
}

export interface MonthTheme {
  accent: string;
  accentLight: string;
  accentDark: string;
  imageUrl: string;
  label: string;
}
