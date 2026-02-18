import { useState } from 'react';
import type { Job, JobStatus } from '../../data/types';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onSave: (id: string) => void;
  onUnsave: (id: string) => void;
  matchScore?: number;
  status: JobStatus;
  onStatusChange: (jobId: string, status: JobStatus) => void;
}

const sourceColors: Record<string, string> = {
  LinkedIn: 'bg-blue-50 text-blue-700 border-blue-200',
  Naukri: 'bg-orange-50 text-orange-700 border-orange-200',
  Indeed: 'bg-purple-50 text-purple-700 border-purple-200',
};

const modeColors: Record<string, string> = {
  Remote: 'bg-success/10 text-success',
  Hybrid: 'bg-warning/10 text-warning',
  Onsite: 'bg-border text-muted',
};

function postedLabel(days: number): string {
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

function scoreBadgeClass(score: number): string {
  if (score >= 80) return 'bg-green-50 text-green-700 border-green-200';
  if (score >= 60) return 'bg-amber-50 text-amber-700 border-amber-200';
  if (score >= 40) return 'bg-surface text-primary border-border';
  return 'bg-surface text-muted border-border';
}

const statusColors: Record<JobStatus, string> = {
  'Not Applied': 'bg-surface text-muted border-border',
  Applied: 'bg-blue-50 text-blue-700 border-blue-200',
  Rejected: 'bg-red-50 text-red-700 border-red-200',
  Selected: 'bg-green-50 text-green-700 border-green-200',
};

const STATUS_OPTIONS: JobStatus[] = ['Not Applied', 'Applied', 'Rejected', 'Selected'];

export function JobCard({ job, isSaved, onSave, onUnsave, matchScore, status, onStatusChange }: JobCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white border border-border rounded-[6px] p-[24px] flex flex-col gap-[16px] hover:border-border-strong transition-all">
        {/* Header row */}
        <div className="flex items-start justify-between gap-[16px]">
          <div className="flex flex-col gap-[4px] min-w-0">
            <h3 className="text-[17px] font-serif font-semibold text-primary m-0 leading-[1.2] truncate">
              {job.title}
            </h3>
            <p className="text-[14px] font-sans font-medium text-muted m-0">
              {job.company}
            </p>
          </div>
          <div className="flex flex-col items-end gap-[6px] shrink-0">
            <span
              className={`text-[11px] font-sans font-semibold uppercase tracking-wider px-[10px] py-[4px] rounded-full border ${sourceColors[job.source]}`}
            >
              {job.source}
            </span>
            {matchScore !== undefined && (
              <span
                className={`text-[11px] font-sans font-bold px-[10px] py-[4px] rounded-full border ${scoreBadgeClass(matchScore)}`}
              >
                {matchScore}% match
              </span>
            )}
          </div>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap gap-[8px]">
          <span className="text-[13px] text-muted font-sans">
            📍 {job.location}
          </span>
          <span className="text-[13px] text-muted font-sans">·</span>
          <span className={`text-[12px] font-sans font-medium px-[8px] py-[2px] rounded-full ${modeColors[job.mode]}`}>
            {job.mode}
          </span>
          <span className="text-[13px] text-muted font-sans">·</span>
          <span className="text-[13px] text-muted font-sans">{job.experience}</span>
        </div>

        {/* Salary + posted */}
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-sans font-medium text-primary">
            {job.salaryRange}
          </span>
          <span className="text-[12px] text-muted font-sans">
            {postedLabel(job.postedDaysAgo)}
          </span>
        </div>

        {/* Job status */}
        <div className="flex items-center justify-between gap-[10px] flex-wrap">
          <span className={`text-[11px] font-sans font-semibold px-[10px] py-[4px] rounded-full border ${statusColors[status]}`}>
            {status}
          </span>
          <div className="flex flex-wrap gap-[6px]">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onStatusChange(job.id, option)}
                className={`text-[11px] font-sans font-medium px-[8px] py-[4px] rounded-[4px] border cursor-pointer transition-all ${
                  status === option
                    ? 'text-accent border-accent bg-accent/5'
                    : 'text-muted border-border bg-surface hover:border-border-strong hover:text-primary'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-[6px]">
          {job.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="text-[12px] font-sans text-muted bg-surface border border-border px-[8px] py-[3px] rounded-[4px]"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="text-[12px] font-sans text-muted px-[8px] py-[3px]">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-[8px] pt-[8px] border-t border-border">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex-1 text-[13px] font-sans font-medium text-primary bg-surface border border-border rounded-[6px] py-[8px] cursor-pointer transition-all hover:border-border-strong"
          >
            View
          </button>
          <button
            type="button"
            onClick={() => isSaved ? onUnsave(job.id) : onSave(job.id)}
            className={`flex-1 text-[13px] font-sans font-medium rounded-[6px] py-[8px] cursor-pointer transition-all border ${
              isSaved
                ? 'text-accent border-accent bg-accent/5 hover:bg-accent/10'
                : 'text-muted border-border bg-surface hover:border-border-strong hover:text-primary'
            }`}
          >
            {isSaved ? 'Saved ✓' : 'Save'}
          </button>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-[13px] font-sans font-medium text-white bg-accent border border-accent rounded-[6px] py-[8px] cursor-pointer transition-all hover:bg-accent-hover text-center no-underline"
          >
            Apply
          </a>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-[24px]"
          style={{ backgroundColor: 'rgba(17,17,17,0.4)' }}
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-[6px] border border-border w-full max-w-[600px] max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-start justify-between gap-[16px] p-[24px] border-b border-border">
              <div>
                <h2 className="text-[22px] font-serif font-semibold text-primary m-0 leading-[1.2]">
                  {job.title}
                </h2>
                <p className="text-[14px] text-muted m-0 mt-[4px]">
                  {job.company} · {job.location} · {job.mode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="shrink-0 text-[20px] text-muted bg-transparent border-none cursor-pointer leading-none hover:text-primary transition-all"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {/* Modal body */}
            <div className="p-[24px] flex flex-col gap-[24px]">
              {/* Key info */}
              <div className="grid grid-cols-2 gap-[16px]">
                <div>
                  <p className="text-[12px] font-sans font-medium text-muted uppercase tracking-wider m-0">Salary</p>
                  <p className="text-[15px] font-sans font-medium text-primary m-0 mt-[4px]">{job.salaryRange}</p>
                </div>
                <div>
                  <p className="text-[12px] font-sans font-medium text-muted uppercase tracking-wider m-0">Experience</p>
                  <p className="text-[15px] font-sans font-medium text-primary m-0 mt-[4px]">{job.experience}</p>
                </div>
                <div>
                  <p className="text-[12px] font-sans font-medium text-muted uppercase tracking-wider m-0">Posted</p>
                  <p className="text-[15px] font-sans font-medium text-primary m-0 mt-[4px]">{postedLabel(job.postedDaysAgo)}</p>
                </div>
                <div>
                  <p className="text-[12px] font-sans font-medium text-muted uppercase tracking-wider m-0">Source</p>
                  <p className="text-[15px] font-sans font-medium text-primary m-0 mt-[4px]">{job.source}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-[12px] font-sans font-medium text-muted uppercase tracking-wider m-0 mb-[8px]">About this role</p>
                <p className="text-[15px] font-sans text-primary m-0 leading-[1.7]">{job.description}</p>
              </div>

              {/* Skills */}
              <div>
                <p className="text-[12px] font-sans font-medium text-muted uppercase tracking-wider m-0 mb-[8px]">Skills required</p>
                <div className="flex flex-wrap gap-[6px]">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[13px] font-sans text-primary bg-surface border border-border px-[10px] py-[4px] rounded-[4px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-[8px] pt-[8px] border-t border-border">
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-[14px] font-sans font-medium text-white bg-accent border border-accent rounded-[6px] py-[10px] cursor-pointer transition-all hover:bg-accent-hover text-center no-underline"
                >
                  Apply Now
                </a>
                <button
                  type="button"
                  onClick={() => { isSaved ? onUnsave(job.id) : onSave(job.id); }}
                  className={`flex-1 text-[14px] font-sans font-medium rounded-[6px] py-[10px] cursor-pointer transition-all border ${
                    isSaved
                      ? 'text-accent border-accent bg-accent/5'
                      : 'text-accent border-accent bg-transparent hover:bg-accent hover:text-white'
                  }`}
                >
                  {isSaved ? 'Saved ✓' : 'Save Job'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
