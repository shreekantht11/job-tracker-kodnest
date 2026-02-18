import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobs } from '../data/jobs';
import { JobCard } from '../components/ui/JobCard';
import { FilterBar } from '../components/ui/FilterBar';
import type { Filters } from '../components/ui/FilterBar';
import {
  loadPreferences,
  hasPreferences,
  computeMatchScore,
  extractSalaryNumber,
} from '../data/preferences';
import {
  loadStatusMap,
  getJobStatus,
  persistStatusChange,
} from '../data/status';
import type { JobStatus } from '../data/types';

const SAVED_KEY = 'kodnest_saved_jobs';

function getSaved(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
  } catch {
    return [];
  }
}

function persistSaved(ids: string[]) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}

const allLocations = [...new Set(jobs.map((j) => j.location))].sort();

const defaultFilters: Filters = {
  keyword: '',
  location: '',
  mode: '',
  experience: '',
  source: '',
  status: '',
  sort: 'latest',
};

export function DashboardPage() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [savedIds, setSavedIds] = useState<string[]>(getSaved);
  const [statusMap, setStatusMap] = useState(loadStatusMap);
  const [statusToast, setStatusToast] = useState<JobStatus | null>(null);
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);

  const prefs = loadPreferences();
  const prefsActive = hasPreferences(prefs);

  const handleSave = (id: string) => {
    const next = [...savedIds, id];
    setSavedIds(next);
    persistSaved(next);
  };

  const handleUnsave = (id: string) => {
    const next = savedIds.filter((s) => s !== id);
    setSavedIds(next);
    persistSaved(next);
  };

  const handleStatusChange = (jobId: string, status: JobStatus) => {
    const current = getJobStatus(statusMap, jobId);
    if (current === status) return;

    setStatusMap((prev) => persistStatusChange(prev, jobId, status));

    if (status !== 'Not Applied') {
      setStatusToast(status);
      window.setTimeout(() => setStatusToast(null), 1800);
    }
  };

  // Compute scores once per prefs change — memoised on prefs + jobs
  const scoredJobs = useMemo(() => {
    return jobs.map((job) => ({
      job,
      score: prefs ? computeMatchScore(job, prefs) : undefined,
    }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefs?.roleKeywords, prefs?.skills, prefs?.preferredLocations?.join(), prefs?.preferredMode?.join(), prefs?.experienceLevel]);

  const filtered = useMemo(() => {
    let result = [...scoredJobs];

    // Keyword filter
    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      result = result.filter(
        ({ job }) =>
          job.title.toLowerCase().includes(kw) ||
          job.company.toLowerCase().includes(kw)
      );
    }

    // Dropdown filters (AND)
    if (filters.location) result = result.filter(({ job }) => job.location === filters.location);
    if (filters.mode) result = result.filter(({ job }) => job.mode === filters.mode);
    if (filters.experience) result = result.filter(({ job }) => job.experience === filters.experience);
    if (filters.source) result = result.filter(({ job }) => job.source === filters.source);
    if (filters.status) result = result.filter(({ job }) => getJobStatus(statusMap, job.id) === filters.status);

    // Match threshold toggle
    if (showOnlyMatches && prefsActive && prefs) {
      result = result.filter(({ score }) => (score ?? 0) >= prefs.minMatchScore);
    }

    // Sort
    result.sort((a, b) => {
      if (filters.sort === 'latest') return a.job.postedDaysAgo - b.job.postedDaysAgo;
      if (filters.sort === 'oldest') return b.job.postedDaysAgo - a.job.postedDaysAgo;
      if (filters.sort === 'score') return (b.score ?? 0) - (a.score ?? 0);
      if (filters.sort === 'salary') {
        return extractSalaryNumber(b.job.salaryRange) - extractSalaryNumber(a.job.salaryRange);
      }
      return 0;
    });

    return result;
  }, [scoredJobs, filters, showOnlyMatches, prefsActive, prefs, statusMap]);

  const newToday = jobs.filter((j) => j.postedDaysAgo === 0).length;
  const aboveThreshold = prefsActive && prefs
    ? scoredJobs.filter(({ score }) => (score ?? 0) >= prefs.minMatchScore).length
    : 0;

  return (
    <div className="py-[40px]">
      <div className="max-w-[720px]">
        <h1 className="text-[40px] font-serif font-semibold text-primary m-0 leading-[1.15] tracking-tight">
          Dashboard
        </h1>
        <p className="text-[16px] text-muted m-0 mt-[16px] leading-[1.7]">
          Browse all available opportunities. Use filters to narrow down by role, location, or mode.
        </p>
      </div>

      {/* No-preferences banner */}
      {!prefsActive && (
        <div className="mt-[24px] flex items-center justify-between gap-[16px] bg-surface border border-border rounded-[6px] px-[20px] py-[14px]">
          <p className="text-[14px] font-sans text-muted m-0">
            <span className="font-medium text-primary">Set your preferences</span> to activate intelligent matching.
          </p>
          <button
            type="button"
            onClick={() => navigate('/settings')}
            className="shrink-0 text-[13px] font-sans font-medium text-accent bg-transparent border border-accent rounded-[6px] px-[16px] py-[7px] cursor-pointer transition-all hover:bg-accent hover:text-white"
          >
            Configure
          </button>
        </div>
      )}

      {/* Summary strip */}
      <div className="mt-[24px] grid grid-cols-2 sm:grid-cols-4 gap-[1px] bg-border rounded-[6px] overflow-hidden border border-border">
        {[
          { label: 'Total Jobs', value: String(jobs.length) },
          { label: 'New Today', value: String(newToday) },
          { label: 'Saved', value: String(savedIds.length) },
          { label: prefsActive ? 'Above Threshold' : 'Sources', value: prefsActive ? String(aboveThreshold) : '3' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white px-[24px] py-[24px]">
            <p className="text-[28px] font-serif font-semibold text-primary m-0 leading-[1]">
              {stat.value}
            </p>
            <p className="text-[13px] text-muted m-0 mt-[8px]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="mt-[32px]">
        <FilterBar
          filters={filters}
          onChange={setFilters}
          locations={allLocations}
          totalCount={jobs.length}
          filteredCount={filtered.length}
          showOnlyMatches={showOnlyMatches}
          onToggleMatches={setShowOnlyMatches}
          hasPrefs={prefsActive}
        />
      </div>

      {/* Job grid */}
      {filtered.length === 0 ? (
        <div className="mt-[24px] border border-border rounded-[6px] bg-white">
          <div className="flex flex-col items-center justify-center py-[64px] px-[24px] text-center">
            <div className="w-[48px] h-[1px] bg-border-strong mb-[24px]" />
            <h2 className="text-[22px] font-serif font-semibold text-primary m-0">
              {showOnlyMatches
                ? 'No roles match your criteria.'
                : 'No results found.'}
            </h2>
            <p className="text-[15px] text-muted m-0 mt-[8px] max-w-[440px] leading-[1.7]">
              {showOnlyMatches
                ? 'Adjust your filters or lower the match threshold in Preferences.'
                : 'Try adjusting your filters or clearing the keyword search.'}
            </p>
            <div className="flex gap-[8px] mt-[24px]">
              <button
                type="button"
                onClick={() => { setFilters(defaultFilters); setShowOnlyMatches(false); }}
                className="inline-flex items-center justify-center px-[24px] py-[10px] text-[14px] font-sans font-medium text-accent bg-transparent border border-accent rounded-[6px] cursor-pointer transition-all hover:bg-accent hover:text-white"
              >
                Clear All Filters
              </button>
              {showOnlyMatches && (
                <button
                  type="button"
                  onClick={() => navigate('/settings')}
                  className="inline-flex items-center justify-center px-[24px] py-[10px] text-[14px] font-sans font-medium text-muted bg-transparent border border-border rounded-[6px] cursor-pointer transition-all hover:border-border-strong hover:text-primary"
                >
                  Adjust Threshold
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-[24px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[16px]">
          {filtered.map(({ job, score }) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={savedIds.includes(job.id)}
              onSave={handleSave}
              onUnsave={handleUnsave}
              matchScore={prefsActive ? score : undefined}
              status={getJobStatus(statusMap, job.id)}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {statusToast && (
        <div className="fixed right-[20px] bottom-[20px] z-50 bg-white border border-border rounded-[6px] px-[14px] py-[10px]">
          <p className="text-[13px] font-sans text-primary m-0">
            Status updated: {statusToast}
          </p>
        </div>
      )}
    </div>
  );
}
