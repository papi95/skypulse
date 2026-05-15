import { useSyncExternalStore } from 'react';

// ── Single shared clock — ONE timer for entire app ──
// Uses useSyncExternalStore so every subscriber gets the same snapshot
// without each component creating its own setInterval.

let _now = new Date();
const _listeners = new Set<() => void>();
let _started = false;

function startClock() {
  if (_started) return;
  _started = true;
  setInterval(() => {
    _now = new Date();
    _listeners.forEach(l => l());
  }, 1000);
}

function subscribe(cb: () => void) {
  startClock();
  _listeners.add(cb);
  return () => { _listeners.delete(cb); };
}

function getSnapshot() {
  return _now;
}

/** Single shared clock — ONE interval for entire app. */
export function useTime(): Date {
  return useSyncExternalStore(subscribe, getSnapshot);
}

// ── Formatters (pure functions, no allocation issues) ──

const _timeCache = new Map<string, Intl.DateTimeFormat>();
function getTimeFormatter(tz: string) {
  let f = _timeCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    });
    _timeCache.set(tz, f);
  }
  return f;
}

const _dateCache = new Map<string, Intl.DateTimeFormat>();
function getDateFormatter(tz: string) {
  let f = _dateCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, weekday: 'short', month: 'short', day: 'numeric',
    });
    _dateCache.set(tz, f);
  }
  return f;
}

let _utcFormatter: Intl.DateTimeFormat | null = null;
function getUTCFormatter() {
  if (!_utcFormatter) {
    _utcFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'UTC', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    });
  }
  return _utcFormatter;
}

export function formatTimeForTimezone(date: Date, timezone: string): string {
  return getTimeFormatter(timezone).format(date);
}

export function formatDateForTimezone(date: Date, timezone: string): string {
  return getDateFormatter(timezone).format(date);
}

export function getUTCTime(date: Date): string {
  return getUTCFormatter().format(date);
}
