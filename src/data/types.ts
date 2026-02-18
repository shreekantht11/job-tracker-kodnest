export type WorkMode = 'Remote' | 'Hybrid' | 'Onsite';
export type Experience = 'Fresher' | '0-1' | '1-3' | '3-5';
export type Source = 'LinkedIn' | 'Naukri' | 'Indeed';
export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: WorkMode;
  experience: Experience;
  skills: string[];
  source: Source;
  postedDaysAgo: number;
  salaryRange: string;
  applyUrl: string;
  description: string;
}
