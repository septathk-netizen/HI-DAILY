"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarIcon } from "./Icons";
import styles from "./DatePicker.module.css";

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const WEEKDAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

const pad = (number) => String(number).padStart(2, "0");
const toISO = (year, month, day) =>
  `${year}-${pad(month + 1)}-${pad(day)}`;

function parseISO(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  return { year, month: month - 1, day };
}

function formatDisplay(value) {
  const parsed = parseISO(value);
  if (!parsed) return "";
  return `${pad(parsed.day)}/${pad(parsed.month + 1)}/${parsed.year}`;
}

export default function DatePicker({ value, onChange, open, onOpenChange }) {
  const rootRef = useRef(null);
  const today = new Date();
  const parsed = parseISO(value);

  const [view, setView] = useState(() => ({
    year: parsed?.year ?? today.getFullYear(),
    month: parsed?.month ?? today.getMonth(),
  }));

  useEffect(() => {
    if (!open) return undefined;

    const closeOnOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) onOpenChange(false);
    };

    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, [open, onOpenChange]);

  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const firstWeekday = new Date(view.year, view.month, 1).getDay();
  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const todayISO = toISO(today.getFullYear(), today.getMonth(), today.getDate());

  const shiftMonth = (delta) => {
    setView((current) => {
      const next = new Date(current.year, current.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const choose = (day) => {
    onChange(toISO(view.year, view.month, day));
    onOpenChange(false);
  };

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        id="order-date"
        type="button"
        className={styles.field}
        aria-haspopup="dialog"
        aria-expanded={open}
        onMouseDown={(event) => {
          event.preventDefault();
          onOpenChange(!open);
        }}
      >
        <CalendarIcon />
        <span className={value ? styles.value : styles.placeholder}>
          {value ? formatDisplay(value) : "Pilih tanggal"}
        </span>
      </button>

      {open && (
        <div className={styles.popup} role="dialog" aria-label="Pilih tanggal">
          <div className={styles.header}>
            <button
              type="button"
              className={styles.nav}
              aria-label="Bulan sebelumnya"
              onMouseDown={(event) => {
                event.preventDefault();
                shiftMonth(-1);
              }}
            >
              &#8249;
            </button>
            <span className={styles.monthLabel}>
              {MONTHS[view.month]} {view.year}
            </span>
            <button
              type="button"
              className={styles.nav}
              aria-label="Bulan berikutnya"
              onMouseDown={(event) => {
                event.preventDefault();
                shiftMonth(1);
              }}
            >
              &#8250;
            </button>
          </div>

          <div className={styles.weekdays}>
            {WEEKDAYS.map((weekday) => (
              <span key={weekday}>{weekday}</span>
            ))}
          </div>

          <div className={styles.days}>
            {cells.map((day, index) => {
              if (day === null) {
                return <span key={`empty-${index}`} className={styles.empty} />;
              }

              const iso = toISO(view.year, view.month, day);
              const classNames = [styles.day];
              if (iso === value) classNames.push(styles.selected);
              if (iso === todayISO) classNames.push(styles.today);

              return (
                <button
                  key={iso}
                  type="button"
                  className={classNames.join(" ")}
                  aria-pressed={iso === value}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    choose(day);
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
