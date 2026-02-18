import type { WorkMode, Experience, Source, JobStatus } from '../../data/types';

export interface Filters {
  keyword: string;
  location: string;
  mode: WorkMode | '';
  experience: Experience | '';
  source: Source | '';
  status: JobStatus | '';
  sort: 'latest' | 'oldest' | 'score' | 'salary';
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  locations: string[];
  totalCount: number;
  filteredCount: number;
  showOnlyMatches: boolean;
  onToggleMatches: (v: boolean) => void;
  hasPrefs: boolean;
}

const selectClass =
  'text-[14px] font-sans text-primary bg-white border border-border rounded-[6px] px-[12px] py-[8px] outline-none cursor-pointer transition-all focus:border-accent appearance-none pr-[28px]';

export function FilterBar({ filters, onChange, locations, totalCount, filteredCount, showOnlyMatches, onToggleMatches, hasPrefs }: FilterBarProps) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-col gap-[16px]">
      {/* Keyword search */}
      <div className="relative">
        <span className="absolute left-[12px] top-1/2 -translate-y-1/2 text-muted text-[16px] pointer-events-none">
          ⌕
        </span>
        <input
          type="text"
          placeholder="Search by title or company…"
          value={filters.keyword}
          onChange={(e) => set('keyword', e.target.value)}
          className="w-full pl-[36px] pr-[16px] py-[10px] text-[15px] font-sans text-primary bg-white border border-border rounded-[6px] outline-none transition-all placeholder:text-muted focus:border-accent"
        />
        {filters.keyword && (
          <button
            type="button"
            onClick={() => set('keyword', '')}
            className="absolute right-[12px] top-1/2 -translate-y-1/2 text-muted bg-transparent border-none cursor-pointer text-[18px] leading-none hover:text-primary"
          >
            ×
          </button>
        )}
      </div>

      {/* Dropdowns row */}
      <div className="flex flex-wrap gap-[8px]">
        {/* Location */}
        <div className="relative">
          <select
            value={filters.location}
            onChange={(e) => set('location', e.target.value)}
            className={selectClass}
          >
            <option value="">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          <span className="absolute right-[8px] top-1/2 -translate-y-1/2 text-muted text-[10px] pointer-events-none">▼</span>
        </div>

        {/* Status */}
        <div className="relative">
          <select
            value={filters.status}
            onChange={(e) => set('status', e.target.value as JobStatus | '')}
            className={selectClass}
          >
            <option value="">All Statuses</option>
            <option value="Not Applied">Not Applied</option>
            <option value="Applied">Applied</option>
            <option value="Rejected">Rejected</option>
            <option value="Selected">Selected</option>
          </select>
          <span className="absolute right-[8px] top-1/2 -translate-y-1/2 text-muted text-[10px] pointer-events-none">▼</span>
        </div>

        {/* Mode */}
        <div className="relative">
          <select
            value={filters.mode}
            onChange={(e) => set('mode', e.target.value as WorkMode | '')}
            className={selectClass}
          >
            <option value="">All Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Onsite">Onsite</option>
          </select>
          <span className="absolute right-[8px] top-1/2 -translate-y-1/2 text-muted text-[10px] pointer-events-none">▼</span>
        </div>

        {/* Experience */}
        <div className="relative">
          <select
            value={filters.experience}
            onChange={(e) => set('experience', e.target.value as Experience | '')}
            className={selectClass}
          >
            <option value="">All Experience</option>
            <option value="Fresher">Fresher</option>
            <option value="0-1">0–1 yr</option>
            <option value="1-3">1–3 yrs</option>
            <option value="3-5">3–5 yrs</option>
          </select>
          <span className="absolute right-[8px] top-1/2 -translate-y-1/2 text-muted text-[10px] pointer-events-none">▼</span>
        </div>

        {/* Source */}
        <div className="relative">
          <select
            value={filters.source}
            onChange={(e) => set('source', e.target.value as Source | '')}
            className={selectClass}
          >
            <option value="">All Sources</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="Naukri">Naukri</option>
            <option value="Indeed">Indeed</option>
          </select>
          <span className="absolute right-[8px] top-1/2 -translate-y-1/2 text-muted text-[10px] pointer-events-none">▼</span>
        </div>

        {/* Sort */}
        <div className="relative ml-auto">
          <select
            value={filters.sort}
            onChange={(e) => set('sort', e.target.value as Filters['sort'])}
            className={selectClass}
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
            <option value="score">Match Score</option>
            <option value="salary">Salary (high–low)</option>
          </select>
          <span className="absolute right-[8px] top-1/2 -translate-y-1/2 text-muted text-[10px] pointer-events-none">▼</span>
        </div>
      </div>

      {/* Matches toggle + result count + clear */}
      <div className="flex items-center justify-between flex-wrap gap-[12px]">
        <div className="flex items-center gap-[16px]">
          <p className="text-[13px] text-muted m-0">
            Showing <span className="font-medium text-primary">{filteredCount}</span> of {totalCount} jobs
          </p>
          {hasPrefs && (
            <label className="flex items-center gap-[8px] cursor-pointer select-none">
              <button
                type="button"
                role="switch"
                aria-checked={showOnlyMatches}
                onClick={() => onToggleMatches(!showOnlyMatches)}
                className={`relative w-[36px] h-[20px] rounded-full border transition-all ${
                  showOnlyMatches
                    ? 'bg-accent border-accent'
                    : 'bg-surface border-border'
                }`}
              >
                <span
                  className={`absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white transition-all ${
                    showOnlyMatches ? 'left-[18px]' : 'left-[2px]'
                  }`}
                />
              </button>
              <span className="text-[13px] font-sans text-primary">
                Show only jobs above my threshold
              </span>
            </label>
          )}
        </div>
        {(filters.keyword || filters.location || filters.mode || filters.experience || filters.source || filters.status) && (
          <button
            type="button"
            onClick={() => onChange({ keyword: '', location: '', mode: '', experience: '', source: '', status: '', sort: filters.sort })}
            className="text-[13px] font-sans font-medium text-accent bg-transparent border-none cursor-pointer hover:underline p-0"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
