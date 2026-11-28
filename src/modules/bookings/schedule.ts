const TIME_ZONE = "America/Los_Angeles";

export type ScheduleChoice = {
  preference: "earliest" | "flexible" | "scheduled";
  requestedDate: string | null;
  requestedWindow: "morning" | "afternoon" | null;
};

export function fulfillmentWindow(input: {
  preference: ScheduleChoice["preference"];
  requestedDate: string | null;
  requestedWindow: "morning" | "afternoon" | null;
  windowMinutes: number;
  now: Date;
}): { startsAt: Date; endsAt: Date } {
  if (input.preference === "scheduled") {
    if (!input.requestedDate || !input.requestedWindow) {
      throw new Error("Choose a requested date and a morning or afternoon window.");
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input.requestedDate)) {
      throw new Error("Choose a requested date.");
    }
    const startHour = input.requestedWindow === "morning" ? 8 : 12;
    const endHour = input.requestedWindow === "morning" ? 12 : 17;
    const startsAt = zonedTimeToUtc(input.requestedDate, startHour, 0);
    const endsAt = zonedTimeToUtc(input.requestedDate, endHour, 0);
    if (endsAt.getTime() <= input.now.getTime()) {
      throw new Error("Choose a requested window that has not already ended.");
    }
    return { startsAt, endsAt };
  }

  const startsAt = input.now;
  const endsAt = new Date(input.now.getTime() + input.windowMinutes * 60 * 1000);
  return { startsAt, endsAt };
}

function zonedTimeToUtc(date: string, hour: number, minute: number): Date {
  const desired = Date.UTC(
    Number(date.slice(0, 4)),
    Number(date.slice(5, 7)) - 1,
    Number(date.slice(8, 10)),
    hour,
    minute,
    0,
  );
  let utc = desired;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const shown = wallClockUtc(new Date(utc));
    const delta = desired - shown;
    if (delta === 0) {
      break;
    }
    utc += delta;
  }
  return new Date(utc);
}

function wallClockUtc(instant: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(instant);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const hour = value("hour") === 24 ? 0 : value("hour");
  return Date.UTC(value("year"), value("month") - 1, value("day"), hour, value("minute"), 0);
}

export function formatWindow(startsAt: Date, endsAt: Date): string {
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    dateStyle: "medium",
    timeStyle: "short",
  });
  return `${format.format(startsAt)} – ${format.format(endsAt)} Pacific`;
}
