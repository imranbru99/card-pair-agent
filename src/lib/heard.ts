export const HEARD = "HEARD";
export const AGAIN = "AGAIN";
export const EXPECTED_LINE = "4 of 5, 80 percent.";

export const SEEDED_CARDS = [
  { phrase: "good morning", hint: "GUHD MOR-ning" },
  { phrase: "thank you", hint: "THANK yoo" },
  { phrase: "see you later", hint: "SEE yoo LAY-ter" },
  { phrase: "excuse me", hint: "ik-SKYOOZ mee" },
  { phrase: "how are you", hint: "HOW ar yoo" },
] as const;

export const SEEDED_MARKS = [HEARD, HEARD, HEARD, HEARD, AGAIN] as const;

export function heardLine(heard: number, flips: number) {
  const safeHeard = Math.max(0, Math.trunc(heard));
  const safeFlips = Math.max(0, Math.trunc(flips));
  const percent = safeFlips === 0 ? 0 : Math.round((safeHeard / safeFlips) * 100);
  return `${safeHeard} of ${safeFlips}, ${percent} percent.`;
}

export function countMarks(marks: string[]) {
  const flips = marks.length;
  const heard = marks.filter((mark) => mark === HEARD).length;
  const again = marks.filter((mark) => mark === AGAIN).length;
  return { heard, again, flips, line: heardLine(heard, flips) };
}

export function markLabel(mark: string) {
  if (mark === HEARD) return "Heard";
  if (mark === AGAIN) return "Again";
  return mark;
}

export function readLine(value: FormDataEntryValue | null) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

export function readableLine(value: string) {
  return /[A-Za-z]/.test(value);
}
