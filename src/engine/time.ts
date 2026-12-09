import { TimeData } from '../types';

const MAX_FORMATTER_CACHE = 100;
const timezoneFormatterCache = new Map<string, Intl.DateTimeFormat>();
const localDateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short'
});

let cachedLocalDateKey = '';
let cachedLocalDayName = '';
let cachedLocalMonthName = '';

function getLocalDayMonth(now: Date): { dayName: string; monthName: string } {
  const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  if (key !== cachedLocalDateKey) {
    const parts = localDateFormatter.formatToParts(now);
    let weekday = '';
    let month = '';
    for (const p of parts) {
      if (p.type === 'weekday') weekday = p.value;
      else if (p.type === 'month') month = p.value;
    }
    cachedLocalDateKey = key;
    cachedLocalDayName = weekday;
    cachedLocalMonthName = month;
  }
  return { dayName: cachedLocalDayName, monthName: cachedLocalMonthName };
}

function getTimezoneFormatter(timezone: string): Intl.DateTimeFormat {
  const cached = timezoneFormatterCache.get(timezone);
  if (cached) return cached;

  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    fractionalSecondDigits: 3,
    hour12: false,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZoneName: 'short'
  } as Intl.DateTimeFormatOptions);

  if (timezoneFormatterCache.size >= MAX_FORMATTER_CACHE) {
    const oldest = timezoneFormatterCache.keys().next().value;
    if (oldest !== undefined) timezoneFormatterCache.delete(oldest);
  }
  timezoneFormatterCache.set(timezone, dtf);
  return dtf;
}

export function getTimeData(timezone?: string, smooth: boolean = true): TimeData {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let milliseconds = now.getMilliseconds();
  let dateNumber = now.getDate();
  let dayName = '';
  let monthName = '';
  let timezoneName = '';

  const trimmedTz = typeof timezone === 'string' ? timezone.trim() : '';
  if (trimmedTz !== '') {
    try {
      const dtf = getTimezoneFormatter(trimmedTz);
      const parts = dtf.formatToParts(now);
      const partMap: Record<string, string> = {};
      for (const p of parts) {
        partMap[p.type] = p.value;
      }

      if (partMap.hour !== undefined) {
        hours = parseInt(partMap.hour, 10);
        if (hours === 24) hours = 0;
      }
      if (partMap.minute !== undefined) {
        minutes = parseInt(partMap.minute, 10);
      }
      if (partMap.second !== undefined) {
        seconds = parseInt(partMap.second, 10);
      }
      if (partMap.fractionalSecond !== undefined) {
        milliseconds = parseInt(partMap.fractionalSecond.padEnd(3, '0').slice(0, 3), 10);
      } else {
        milliseconds = now.getMilliseconds();
      }
      if (partMap.day !== undefined) {
        dateNumber = parseInt(partMap.day, 10);
      }
      dayName = partMap.weekday || '';
      monthName = partMap.month || '';
      timezoneName = partMap.timeZoneName || trimmedTz;
    } catch {
      const local = getLocalDayMonth(now);
      dayName = local.dayName;
      monthName = local.monthName;
      timezoneName = 'Local';
    }
  } else {
    const local = getLocalDayMonth(now);
    dayName = local.dayName;
    monthName = local.monthName;
    timezoneName = 'Local';
  }

  const msFraction = smooth ? milliseconds / 1000 : 0;
  const preciseSeconds = seconds + msFraction;
  const preciseMinutes = minutes + preciseSeconds / 60;
  const preciseHours = (hours % 12) + preciseMinutes / 60;

  const secondAngle = preciseSeconds * 6;
  const minuteAngle = preciseMinutes * 6;
  const hourAngle = preciseHours * 30;

  const isPm = hours >= 12;
  const h12 = hours % 12 || 12;
  const pad = (n: number) => n.toString().padStart(2, '0');

  const timeString12 = `${h12}:${pad(minutes)}:${pad(seconds)} ${isPm ? 'PM' : 'AM'}`;
  const timeString24 = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  const dateString = `${dayName.toUpperCase()} ${dateNumber} ${monthName.toUpperCase()}`;

  return {
    hours,
    minutes,
    seconds,
    hour: hours,
    minute: minutes,
    second: seconds,
    date: dateNumber,
    day: dateNumber,
    milliseconds,
    hourAngle,
    minuteAngle,
    secondAngle,
    dateString,
    dayString: dayName,
    monthString: monthName,
    timeString12,
    timeString24,
    timezoneName,
    isPm
  };
}
