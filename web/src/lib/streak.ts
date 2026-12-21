/** Today's date in the learner's own time zone, as YYYY-MM-DD. */
export function today(now = new Date()) {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

/** Days in a row with learning, counting back from today (or yesterday, if today is still open). */
export function streak(days: string[], now = new Date()) {
  const set = new Set(days);
  const day = new Date(today(now) + 'T12:00:00Z');
  if (!set.has(today(now))) day.setUTCDate(day.getUTCDate() - 1);
  let count = 0;
  while (set.has(day.toISOString().slice(0, 10))) {
    count++;
    day.setUTCDate(day.getUTCDate() - 1);
  }
  return count;
}

/** Checks a typed answer: ignores case, punctuation and one small typo per ten letters. */
export function closeEnough(typed: string, target: string) {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[.,!?;:„“"'«»()–-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const a = norm(typed);
  const b = norm(target);
  if (a === b) return 'exact';
  return distance(a, b) <= Math.max(1, Math.floor(b.length / 10)) ? 'close' : 'wrong';
}

function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = temp;
    }
  }
  return row[b.length];
}
