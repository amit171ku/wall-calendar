"use client";
import { useState, useEffect, useRef } from "react";
import { format } from "date-fns";
import { notesKey, formatRange } from "@/utils/calendarUtils";
import type { DateRange, MonthTheme } from "@/types";

interface NotesSectionProps {
  viewDate: Date;
  range: DateRange;
  theme: MonthTheme;
  onClearRange: () => void;
}

/**
 * Notes panel. Persists notes per month in localStorage.
 * Shows a contextual label when a date range is selected.
 */
export function NotesSection({ viewDate, range, theme, onClearRange }: NotesSectionProps) {
  const key = notesKey(viewDate.getFullYear(), viewDate.getMonth());
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load notes from localStorage when month changes
  useEffect(() => {
    const stored = localStorage.getItem(key);
    setText(stored ?? "");
  }, [key]);

  // Auto-save with debounce
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      localStorage.setItem(key, val);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    }, 600);
  };

  const hasRange = range.start !== null;
  const rangeLabel = hasRange ? formatRange(range) : format(viewDate, "MMMM yyyy");

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          {/* Pencil icon */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="opacity-50">
            <path
              d="M9.5 2.5l2 2M2 10l1-3L10 1.5l2.5 2.5L5 11l-3 1z"
              stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Notes
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Range badge */}
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium truncate max-w-[180px]"
            style={{
              backgroundColor: hasRange ? theme.accentLight : "#f3f4f6",
              color: hasRange ? theme.accentDark : "#6b7280",
            }}
          >
            {rangeLabel}
          </span>

          {/* Clear button */}
          {hasRange && (
            <button
              onClick={onClearRange}
              aria-label="Clear date selection"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Textarea */}
      <div className="flex-1 relative px-5 py-4">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          placeholder={
            hasRange
              ? `Add notes for ${rangeLabel}…`
              : `Write anything about ${format(viewDate, "MMMM")}…`
          }
          className="
            w-full h-full min-h-[100px] resize-none bg-transparent outline-none
            text-sm text-gray-700 placeholder-gray-300 leading-relaxed
            font-sans
          "
          style={{ caretColor: theme.accent }}
        />

        {/* Auto-save indicator */}
        <div
          className={`
            absolute bottom-3 right-5 text-xs transition-all duration-300
            ${saved ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}
          `}
          style={{ color: theme.accent }}
        >
          ✓ Saved
        </div>
      </div>

      {/* Char count + instructions */}
      <div className="px-5 pb-4 flex items-center justify-between">
        <p className="text-xs text-gray-300">
          {text.length > 0 ? `${text.length} chars · auto-saved` : "Start typing…"}
        </p>
        <p className="text-xs text-gray-300">
          Persists per month
        </p>
      </div>
    </div>
  );
}
