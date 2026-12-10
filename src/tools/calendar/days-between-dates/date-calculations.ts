const millisecondsPerDay = 86_400_000;

export const firstSupportedDate = "0001-01-01";
export const lastSupportedDate = "9999-12-31";

export function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < firstSupportedDate || value > lastSupportedDate) {
    return null;
  }

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return null;
  }

  return date;
}

function daysBetween(start: Date, end: Date): number {
  return (end.getTime() - start.getTime()) / millisecondsPerDay;
}

function addMonths(start: Date, months: number): Date {
  const target = new Date(start);
  target.setUTCDate(1);
  target.setUTCMonth(target.getUTCMonth() + months);

  const lastOfMonth = new Date(target);
  lastOfMonth.setUTCMonth(lastOfMonth.getUTCMonth() + 1, 0);
  target.setUTCDate(Math.min(start.getUTCDate(), lastOfMonth.getUTCDate()));

  return target;
}

export function getDateDistance(first: Date, second: Date) {
  const [start, end] = first <= second ? [first, second] : [second, first];
  const days = daysBetween(start, end);
  const wholeWeeks = Math.floor(days / 7);
  let workdays = wholeWeeks * 5;
  for (let offset = 1; offset <= days % 7; offset += 1) {
    const weekday = (start.getUTCDay() + offset) % 7;
    workdays += Number(weekday >= 1 && weekday <= 5);
  }

  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12
    + end.getUTCMonth() - start.getUTCMonth();
  let monthBoundary = addMonths(start, months);

  if (monthBoundary > end) {
    months -= 1;
    monthBoundary = addMonths(start, months);
  }

  return {
    days,
    workdays,
    weeks: wholeWeeks,
    weekRemainder: days % 7,
    months,
    monthRemainder: daysBetween(monthBoundary, end),
  };
}

function isWorkday(date: Date): boolean {
  const weekday = date.getUTCDay();
  return weekday >= 1 && weekday <= 5;
}

const firstDay = new Date(`${firstSupportedDate}T00:00:00Z`).getTime();
const lastDay = new Date(`${lastSupportedDate}T00:00:00Z`).getTime();
const maxDayOffset = (lastDay - firstDay) / millisecondsPerDay;

export function shiftDate(start: Date, offset: number, workdaysOnly: boolean): Date | null {
  if (!Number.isSafeInteger(offset) || Math.abs(offset) > maxDayOffset) {
    return null;
  }

  const result = new Date(start);
  if (!workdaysOnly) {
    result.setUTCDate(result.getUTCDate() + offset);
  } else if (offset !== 0) {
    const direction = Math.sign(offset);

    // Reach the first counted weekday before skipping whole weeks.
    do {
      result.setUTCDate(result.getUTCDate() + direction);
    } while (!isWorkday(result));

    let remaining = Math.abs(offset) - 1;
    result.setUTCDate(result.getUTCDate() + direction * Math.floor(remaining / 5) * 7);
    remaining %= 5;

    while (remaining > 0) {
      result.setUTCDate(result.getUTCDate() + direction);
      if (isWorkday(result)) {
        remaining -= 1;
      }
    }
  }

  const time = result.getTime();
  return time >= firstDay && time <= lastDay ? result : null;
}
