export type JobRecurrence = {
  frequency: "weekly";
  occurrences: number;
};

export type JobListing = {
  id: string;
  title: string;
  dateISO: string;
  startTime: string;
  endTime: string;
  hours: number;
  payRate: number;
  location: string;
  requiredPeople: number;
  recurrence?: JobRecurrence;
};

export type JobOccurrence = {
  occurrenceId: string;
  baseJobId: string;
  title: string;
  dateISO: string;
  dateLabel: string;
  timeLabel: string;
  hoursLabel: string;
  payLabel: string;
  location: string;
  requiredPeople: number;
  spotsRemaining: number;
  shiftBand: "reggel" | "napközben" | "este";
  isRecurring: boolean;
};

export const defaultJobListings: JobListing[] = [
  {
    id: "floating-lotus-cruises",
    title: "Floating Lotus ",
    dateISO: "2026-03-27",
    startTime: "17:00",
    endTime: "22:00",
    hours: 5,
    payRate: 2400,
    location: "Budapest, Petőfi tér 9, 1052",
    requiredPeople: 2,
    recurrence: {
      frequency: "weekly",
      occurrences: 6
    }
  }
];

const hungarianDateFormatter = new Intl.DateTimeFormat("hu-HU", {
  year: "numeric",
  month: "long",
  day: "numeric"
});

function addDays(dateISO: string, days: number) {
  const date = new Date(`${dateISO}T12:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function toOccurrenceId(jobId: string, dateISO: string) {
  return `${jobId}__${dateISO}`;
}

function inferShiftBand(startTime: string): JobOccurrence["shiftBand"] {
  const hour = Number.parseInt(startTime.split(":")[0] || "0", 10);

  if (hour < 10) {
    return "reggel";
  }

  if (hour >= 16) {
    return "este";
  }

  return "napközben";
}

export function formatDateLabel(dateISO: string) {
  return hungarianDateFormatter.format(new Date(`${dateISO}T12:00:00`));
}

export function normalizeJobListing(job: Partial<JobListing> & { id: string; title: string; location: string; requiredPeople?: number }) {
  const fallback = defaultJobListings.find((item) => item.id === job.id);

  const dateISO = job.dateISO ?? fallback?.dateISO ?? new Date().toISOString().slice(0, 10);
  const startTime = job.startTime ?? fallback?.startTime ?? "10:00";
  const endTime = job.endTime ?? fallback?.endTime ?? "18:00";
  const hours = job.hours ?? fallback?.hours ?? 8;
  const payRate = job.payRate ?? fallback?.payRate ?? 2000;
  const requiredPeople = job.requiredPeople ?? fallback?.requiredPeople ?? 1;

  return {
    id: job.id,
    title: job.title,
    dateISO,
    startTime,
    endTime,
    hours,
    payRate,
    location: job.location,
    requiredPeople,
    recurrence: job.recurrence ?? fallback?.recurrence
  } satisfies JobListing;
}

export function expandJobListings(
  jobs: JobListing[],
  applicationCounts: Record<string, number>
) {
  const occurrences: JobOccurrence[] = [];

  for (const job of jobs) {
    const normalized = normalizeJobListing(job);
    const totalOccurrences = normalized.recurrence?.frequency === "weekly"
      ? normalized.recurrence.occurrences
      : 1;

    for (let index = 0; index < totalOccurrences; index += 1) {
      const dateISO = index === 0 ? normalized.dateISO : addDays(normalized.dateISO, index * 7);
      const occurrenceId = toOccurrenceId(normalized.id, dateISO);
      const takenSpots = applicationCounts[occurrenceId] ?? 0;
      const spotsRemaining = Math.max(normalized.requiredPeople - takenSpots, 0);

      if (spotsRemaining <= 0) {
        continue;
      }

      occurrences.push({
        occurrenceId,
        baseJobId: normalized.id,
        title: normalized.title,
        dateISO,
        dateLabel: formatDateLabel(dateISO),
        timeLabel: `${normalized.startTime} - ${normalized.endTime}`,
        hoursLabel: `${normalized.hours} óra`,
        payLabel: `${normalized.payRate} Ft / óra`,
        location: normalized.location,
        requiredPeople: normalized.requiredPeople,
        spotsRemaining,
        shiftBand: inferShiftBand(normalized.startTime),
        isRecurring: Boolean(normalized.recurrence)
      });
    }
  }

  return occurrences.sort((a, b) => {
    if (a.dateISO === b.dateISO) {
      return a.timeLabel.localeCompare(b.timeLabel, "hu");
    }

    return a.dateISO.localeCompare(b.dateISO);
  });
}

export function getOccurrenceFromListings(jobs: JobListing[], occurrenceId: string) {
  const emptyCounts: Record<string, number> = {};
  return expandJobListings(jobs, emptyCounts).find((item) => item.occurrenceId === occurrenceId);
}
