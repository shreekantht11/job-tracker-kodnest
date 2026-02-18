import type { JobStatus } from './types';

export type JobStatusMap = Record<string, JobStatus>;

export interface StatusUpdate {
  jobId: string;
  status: JobStatus;
  changedAt: string;
}

const STATUS_KEY = 'jobTrackerStatus';
const STATUS_UPDATES_KEY = 'jobTrackerStatusUpdates';

export const DEFAULT_STATUS: JobStatus = 'Not Applied';

export function loadStatusMap(): JobStatusMap {
  try {
    return JSON.parse(localStorage.getItem(STATUS_KEY) || '{}') as JobStatusMap;
  } catch {
    return {};
  }
}

export function getJobStatus(statusMap: JobStatusMap, jobId: string): JobStatus {
  return statusMap[jobId] ?? DEFAULT_STATUS;
}

export function saveStatusMap(statusMap: JobStatusMap): void {
  localStorage.setItem(STATUS_KEY, JSON.stringify(statusMap));
}

export function loadStatusUpdates(): StatusUpdate[] {
  try {
    return JSON.parse(localStorage.getItem(STATUS_UPDATES_KEY) || '[]') as StatusUpdate[];
  } catch {
    return [];
  }
}

export function pushStatusUpdate(jobId: string, status: JobStatus): void {
  const existing = loadStatusUpdates();
  const next: StatusUpdate[] = [
    { jobId, status, changedAt: new Date().toISOString() },
    ...existing,
  ].slice(0, 100);

  localStorage.setItem(STATUS_UPDATES_KEY, JSON.stringify(next));
}

export function persistStatusChange(
  currentMap: JobStatusMap,
  jobId: string,
  status: JobStatus
): JobStatusMap {
  const nextMap: JobStatusMap = { ...currentMap, [jobId]: status };
  saveStatusMap(nextMap);

  if (status !== 'Not Applied') {
    pushStatusUpdate(jobId, status);
  }

  return nextMap;
}
