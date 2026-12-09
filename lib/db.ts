import fs from "node:fs";
import path from "node:path";
import {
  defaultJobListings,
  expandJobListings,
  getOccurrenceFromListings,
  normalizeJobListing,
  type JobListing
} from "@/lib/jobs";

type ContactInsert = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type ApplicationInsert = {
  name: string;
  email: string;
  phone: string;
  social: string;
  source: string;
};

type DBStructure = {
  contact_submissions: any[];
  hostess_applications: any[];
  jobs: JobListing[];
  job_applications: any[];
};

function resolveDataDirectory() {
  if (process.env.SQLITE_DATA_DIR) {
    return process.env.SQLITE_DATA_DIR;
  }

  if (process.cwd().startsWith("/var/task") || process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join("/tmp", "flarehostess-data");
  }

  return path.join(process.cwd(), "data");
}

function getDatabasePath() {
  return path.join(resolveDataDirectory(), "db.json");
}

function initDb() {
  const dir = resolveDataDirectory();
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const dbPath = getDatabasePath();
  if (!fs.existsSync(dbPath)) {
    const initialData: DBStructure = {
      contact_submissions: [],
      hostess_applications: [],
      jobs: defaultJobListings,
      job_applications: []
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
  }
}

function readDb(): DBStructure {
  initDb();
  const dbPath = getDatabasePath();
  const content = fs.readFileSync(dbPath, "utf-8");
  const parsed = JSON.parse(content) as Partial<DBStructure>;
  const mergedJobs = [
    ...defaultJobListings.map((defaultJob) => {
      const savedJob = parsed.jobs?.find((job) => job.id === defaultJob.id);
      return normalizeJobListing({
        ...defaultJob,
        ...savedJob
      });
    }),
    ...(parsed.jobs ?? [])
      .filter((job) => !defaultJobListings.some((defaultJob) => defaultJob.id === job.id))
      .map((job) => normalizeJobListing(job as JobListing))
  ];

  const normalized: DBStructure = {
    contact_submissions: parsed.contact_submissions ?? [],
    hostess_applications: parsed.hostess_applications ?? [],
    jobs: mergedJobs,
    job_applications: parsed.job_applications ?? []
  };

  if (
    !parsed.jobs ||
    !parsed.job_applications ||
    !parsed.contact_submissions ||
    !parsed.hostess_applications
  ) {
    writeDb(normalized);
  }

  return normalized;
}

function writeDb(data: DBStructure) {
  const dbPath = getDatabasePath();
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

export function saveContactMessage(entry: ContactInsert) {
  const db = readDb();
  const newEntry = {
    ...entry,
    id: db.contact_submissions.length + 1,
    created_at: new Date().toISOString()
  };
  db.contact_submissions.push(newEntry);
  writeDb(db);
  return { ...newEntry, createdAt: newEntry.created_at };
}

export function saveApplication(entry: ApplicationInsert) {
  const db = readDb();
  const newEntry = {
    ...entry,
    id: db.hostess_applications.length + 1,
    age: "",
    city: "",
    experience: "",
    availability: "",
    message: "",
    created_at: new Date().toISOString()
  };
  db.hostess_applications.push(newEntry);
  writeDb(db);
  return { ...newEntry, createdAt: newEntry.created_at };
}

export function getOpenJobs() {
  const db = readDb();
  const applicationCounts = db.job_applications.reduce<Record<string, number>>((counts, item) => {
    const key = item.occurrenceId || item.jobId;
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  }, {});

  return expandJobListings(db.jobs.map((job) => normalizeJobListing(job)), applicationCounts);
}

export function saveJobApplication(entry: {
  jobId: string;
  occurrenceId: string;
  name: string;
  email: string;
  phone: string;
}) {
  const db = readDb();
  const jobs = db.jobs.map((job) => normalizeJobListing(job));
  const applicationCounts = db.job_applications.reduce<Record<string, number>>((counts, item) => {
    const key = item.occurrenceId || item.jobId;
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  }, {});
  const occurrence = expandJobListings(jobs, applicationCounts).find(
    (item) => item.occurrenceId === entry.occurrenceId && item.baseJobId === entry.jobId
  ) ?? getOccurrenceFromListings(jobs, entry.occurrenceId);

  if (!occurrence) {
    throw new Error("A kiválasztott munka már nem érhető el.");
  }

  if (occurrence.spotsRemaining <= 0) {
    throw new Error("Erre a munkára már betelt a létszám.");
  }

  const newEntry = {
    ...entry,
    id: db.job_applications.length + 1,
    jobTitle: occurrence.title,
    dateISO: occurrence.dateISO,
    dateLabel: occurrence.dateLabel,
    timeLabel: occurrence.timeLabel,
    hoursLabel: occurrence.hoursLabel,
    payLabel: occurrence.payLabel,
    location: occurrence.location,
    created_at: new Date().toISOString()
  };

  db.job_applications.push(newEntry);
  writeDb(db);

  return {
    application: { ...newEntry, createdAt: newEntry.created_at },
    occurrence
  };
}
