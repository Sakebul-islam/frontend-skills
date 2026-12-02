"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { addDays, addMonths, fromISO, parseLimit, startOfMonth, toISO, today } from "@/lib/date";

type Props = {
  id: string;
  label: string;
  /** ISO "yyyy-mm-dd" or "" */
  value: string;
  onChange: (iso: string) => void;
  onBlur?: () => void;
  /** "today", "+90", "-7" or an ISO date */
  min?: string;
  max?: string;
  /** weekdays that cannot be picked (0 = Sunday … 6 = Saturday) */
  disabledDays?: number[];
  /** 1 = Monday (default), 0 = Sunday */
  weekStart?: number;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  locale?: string;
  /** adds a hidden input so the ISO value also submits with a plain form */
  name?: string;
};

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m15 18-6-6 6-6" />
  </svg>
);
const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
);
const CalendarIcon = () => (
  <svg className="datepicker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

/**
 * Custom date picker (house rule: never <input type="date">). Calendar popover with min/max and
 * closed weekdays, Intl-formatted display ("Sat, 14 Mar 2027"), ISO value for the form.
 * Keys on the input: ↓/Enter/Space open, Backspace clears. In the grid: arrows ±1 day / ±1 week,
 * PageUp/PageDown month, Home/End week, Enter/Space pick, Esc close. Styles: _form.scss (.datepicker).
 */
const DatePicker = ({
  id,
  label,
  value,
  onChange,
  onBlur,
  min,
  max,
  disabledDays = [],
  weekStart = 1,
  placeholder = "Pick a date",
  invalid,
  describedBy,
  locale = "en",
  name,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => startOfMonth(fromISO(value) ?? today()));
  const [focusISO, setFocusISO] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  const minDate = useMemo(() => parseLimit(min), [min]);
  const maxDate = useMemo(() => parseLimit(max), [max]);
  const selected = fromISO(value);
  const fmt = useMemo(
    () => ({
      display: new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" }),
      label: new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
      title: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
      day: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      dayLong: new Intl.DateTimeFormat(locale, { weekday: "long" }),
    }),
    [locale],
  );

  const isDisabled = (d: Date) => Boolean((minDate && d < minDate) || (maxDate && d > maxDate) || disabledDays.includes(d.getDay()));

  const weeks = useMemo(() => {
    const offset = (view.getDay() - weekStart + 7) % 7;
    const start = addDays(view, -offset);
    return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i)));
  }, [view, weekStart]);

  const openPicker = () => {
    const base = selected ?? (minDate && minDate > today() ? minDate : today());
    setView(startOfMonth(base));
    setFocusISO(toISO(base));
    setOpen(true);
  };
  const close = (focusInput = true) => {
    setOpen(false);
    if (focusInput) inputRef.current?.focus();
  };
  const pick = (d: Date) => {
    if (isDisabled(d)) return;
    onChange(toISO(d));
    close();
  };
  const moveFocus = (d: Date) => {
    setFocusISO(toISO(d));
    if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) setView(startOfMonth(d));
  };

  // focus the active day whenever the grid changes while open
  useEffect(() => {
    if (!open) return;
    const pop = popRef.current;
    const target =
      pop?.querySelector<HTMLButtonElement>(`[data-date="${focusISO}"]:not(:disabled)`) ??
      pop?.querySelector<HTMLButtonElement>(".datepicker__day.is-selected:not(:disabled)") ??
      pop?.querySelector<HTMLButtonElement>(".datepicker__day:not(.is-outside):not(:disabled)");
    target?.focus({ preventScroll: true });
  }, [open, focusISO, view]);

  // close on outside pointer
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    const iso = (event.target as HTMLElement).dataset?.date;
    const d = fromISO(iso);
    if (!d) return;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      PageUp: () => addMonths(d, -1),
      PageDown: () => addMonths(d, 1),
      Home: () => addDays(d, -((d.getDay() - weekStart + 7) % 7)),
      End: () => addDays(d, 6 - ((d.getDay() - weekStart + 7) % 7)),
    };
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      pick(d);
    } else if (moves[event.key]) {
      event.preventDefault();
      moveFocus(moves[event.key]());
    }
  };

  const prevDisabled = Boolean(minDate && addDays(view, -1) < minDate);
  const nextDisabled = Boolean(maxDate && new Date(view.getFullYear(), view.getMonth() + 1, 1) > maxDate);
  const now = toISO(today());
  const tabStop =
    weeks.flat().find((d) => toISO(d) === focusISO && !isDisabled(d)) ??
    weeks.flat().find((d) => d.getMonth() === view.getMonth() && !isDisabled(d));

  return (
    <>
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="datepicker-wrap" ref={wrapRef}>
        {name && <input type="hidden" name={name} value={value} />}
        <input
          ref={inputRef}
          id={id}
          className={`form-control${invalid ? " is-invalid" : ""}`}
          value={selected ? fmt.display.format(selected) : ""}
          placeholder={placeholder}
          role="combobox"
          inputMode="none"
          autoComplete="off"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? `${id}-calendar` : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          onChange={() => {}}
          onBeforeInput={(event) => event.preventDefault()}
          onPaste={(event) => event.preventDefault()}
          onClick={() => (open ? close() : openPicker())}
          onKeyDown={(event) => {
            if (["ArrowDown", "Enter", " "].includes(event.key)) {
              event.preventDefault();
              openPicker();
            } else if (event.key === "Escape" && open) {
              close();
            } else if (event.key === "Backspace" || event.key === "Delete") {
              event.preventDefault();
              if (value) onChange("");
            }
          }}
          onBlur={() => onBlur?.()}
        />
        <CalendarIcon />

        {/* rendered only while open: "today" then comes from the visitor's clock, never the server's (no hydration mismatch) */}
        {open && (
        <div ref={popRef} id={`${id}-calendar`} className="datepicker" role="dialog" aria-label={`Choose ${label.toLowerCase()}`} onKeyDown={onGridKeyDown}>
          <div className="datepicker__head">
            <button type="button" className="datepicker__nav" aria-label="Previous month" disabled={prevDisabled} onClick={() => setView(startOfMonth(addMonths(view, -1)))}>
              <ArrowLeft />
            </button>
            <span className="datepicker__title" aria-live="polite">
              {fmt.title.format(view)}
            </span>
            <button type="button" className="datepicker__nav" aria-label="Next month" disabled={nextDisabled} onClick={() => setView(startOfMonth(addMonths(view, 1)))}>
              <ArrowRight />
            </button>
          </div>
          <table className="datepicker__grid" role="grid">
            <thead>
              <tr>
                {weeks[0].map((d) => (
                  <th key={d.getDay()} scope="col" abbr={fmt.dayLong.format(d)}>
                    {fmt.day.format(d).slice(0, 2)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week) => (
                <tr key={toISO(week[0])}>
                  {week.map((d) => {
                    const iso = toISO(d);
                    const cls = ["datepicker__day", d.getMonth() !== view.getMonth() && "is-outside", iso === now && "is-today", value === iso && "is-selected"].filter(Boolean).join(" ");
                    return (
                      <td key={iso} role="gridcell" aria-selected={value === iso}>
                        <button
                          type="button"
                          className={cls}
                          data-date={iso}
                          tabIndex={tabStop && toISO(tabStop) === iso ? 0 : -1}
                          aria-label={fmt.label.format(d)}
                          disabled={isDisabled(d)}
                          onClick={() => pick(d)}
                        >
                          {d.getDate()}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="datepicker__foot">
            <button type="button" disabled={isDisabled(today())} onClick={() => pick(today())}>
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                onChange("");
                close();
              }}
            >
              Clear
            </button>
          </div>
        </div>
        )}
      </div>
    </>
  );
};

export default DatePicker;
