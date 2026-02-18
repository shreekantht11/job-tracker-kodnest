import type { Job, WorkMode, Experience } from './types';

export interface Preferences {
  roleKeywords: string;        // comma-separated
  preferredLocations: string[]; // multi-select
  preferredMode: WorkMode[];   // checkboxes
  experienceLevel: Experience | '';
  skills: string;              // comma-separated
  minMatchScore: number;       // 0–100, default 40
}

export const PREFS_KEY = 'jobTrackerPreferences';

export const defaultPreferences: Preferences = {
  roleKeywords: '',
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: '',
  skills: '',
  minMatchScore: 40,
};

export function loadPreferences(): Preferences | null {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Preferences;
  } catch {
    return null;
  }
}

export function savePreferences(prefs: Preferences): void {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

export function hasPreferences(prefs: Preferences | null): boolean {
  if (!prefs) return false;
  return (
    prefs.roleKeywords.trim().length > 0 ||
    prefs.preferredLocations.length > 0 ||
    prefs.preferredMode.length > 0 ||
    prefs.experienceLevel !== '' ||
    prefs.skills.trim().length > 0
  );
}

/** Extract first numeric value from salaryRange for sorting */
export function extractSalaryNumber(salaryRange: string): number {
  const match = salaryRange.match(/[\d.]+/);
  return match ? parseFloat(match[0]) : 0;
}

/**
 * Compute match score for a job against user preferences.
 * Rules (exact per spec):
 *   +25 if any roleKeyword appears in job.title (case-insensitive)
 *   +15 if any roleKeyword appears in job.description
 *   +15 if job.location matches preferredLocations
 *   +10 if job.mode matches preferredMode
 *   +10 if job.experience matches experienceLevel
 *   +15 if overlap between job.skills and user.skills (any match)
 *   +5  if postedDaysAgo <= 2
 *   +5  if source is LinkedIn
 * Cap at 100.
 */
export function computeMatchScore(job: Job, prefs: Preferences): number {
  let score = 0;

  const roleKws = prefs.roleKeywords
    .split(',')
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);

  const userSkills = prefs.skills
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  // +25 roleKeyword in title
  if (roleKws.length > 0) {
    const titleLower = job.title.toLowerCase();
    if (roleKws.some((kw) => titleLower.includes(kw))) {
      score += 25;
    }
  }

  // +15 roleKeyword in description
  if (roleKws.length > 0) {
    const descLower = job.description.toLowerCase();
    if (roleKws.some((kw) => descLower.includes(kw))) {
      score += 15;
    }
  }

  // +15 location match
  if (prefs.preferredLocations.length > 0 && prefs.preferredLocations.includes(job.location)) {
    score += 15;
  }

  // +10 mode match
  if (prefs.preferredMode.length > 0 && prefs.preferredMode.includes(job.mode)) {
    score += 10;
  }

  // +10 experience match
  if (prefs.experienceLevel && job.experience === prefs.experienceLevel) {
    score += 10;
  }

  // +15 skills overlap (any match, case-insensitive)
  if (userSkills.length > 0) {
    const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
    if (userSkills.some((us) => jobSkillsLower.some((js) => js.includes(us) || us.includes(js)))) {
      score += 15;
    }
  }

  // +5 posted recently
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 LinkedIn source
  if (job.source === 'LinkedIn') {
    score += 5;
  }

  return Math.min(score, 100);
}
