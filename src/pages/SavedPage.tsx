import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobs } from '../data/jobs';
import { JobCard } from '../components/ui/JobCard';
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

function setSaved(ids: string[]) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}

export function SavedPage() {
  const navigate = useNavigate();
  const [savedIds, setSavedIds] = useState<string[]>(getSaved);
  const [statusMap, setStatusMap] = useState(loadStatusMap);
  const [statusToast, setStatusToast] = useState<JobStatus | null>(null);

  const handleSave = (id: string) => {
    const next = [...savedIds, id];
    setSavedIds(next);
    setSaved(next);
  };

  const handleUnsave = (id: string) => {
    const next = savedIds.filter((s) => s !== id);
    setSavedIds(next);
    setSaved(next);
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

  const savedJobs = jobs.filter((j) => savedIds.includes(j.id));

  return (
    <div className="py-[40px]">
      <div className="flex items-end justify-between gap-[16px] flex-wrap">
        <div className="max-w-[720px]">
          <h1 className="text-[40px] font-serif font-semibold text-primary m-0 leading-[1.15] tracking-tight">
            Saved
          </h1>
          <p className="text-[16px] text-muted m-0 mt-[16px] leading-[1.7]">
            Jobs you have bookmarked for review.
          </p>
        </div>
        {savedJobs.length > 0 && (
          <span className="text-[14px] font-sans font-medium text-muted mb-[4px]">
            {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved
          </span>
        )}
      </div>

      {savedJobs.length === 0 ? (
        <div className="mt-[40px] border border-border rounded-[6px] bg-white">
          <div className="flex flex-col items-center justify-center py-[64px] px-[24px] text-center">
            <div className="w-[48px] h-[1px] bg-border-strong mb-[24px]" />
            <h2 className="text-[22px] font-serif font-semibold text-primary m-0">
              Nothing saved yet.
            </h2>
            <p className="text-[15px] text-muted m-0 mt-[8px] max-w-[400px] leading-[1.7]">
              When you find a job worth revisiting, hit Save on any card. Your shortlist will build over time.
            </p>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="mt-[24px] inline-flex items-center justify-center px-[24px] py-[10px] text-[14px] font-sans font-medium text-accent bg-transparent border border-accent rounded-[6px] cursor-pointer transition-all hover:bg-accent hover:text-white"
            >
              Browse Dashboard
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-[32px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[16px]">
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={true}
              onSave={handleSave}
              onUnsave={handleUnsave}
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
