import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobs } from '../data/jobs';
import { loadPreferences, hasPreferences, computeMatchScore } from '../data/preferences';
import type { Job } from '../data/types';
import { loadStatusUpdates } from '../data/status';

interface DigestEntry {
  job: Job;
  score: number;
}

interface StoredDigest {
  date: string;
  entries: DigestEntry[];
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

function digestStorageKey(date: string): string {
  return `jobTrackerDigest_${date}`;
}

function loadDigest(date: string): StoredDigest | null {
  try {
    const raw = localStorage.getItem(digestStorageKey(date));
    if (!raw) return null;
    return JSON.parse(raw) as StoredDigest;
  } catch {
    return null;
  }
}

function persistDigest(digest: StoredDigest): void {
  localStorage.setItem(digestStorageKey(digest.date), JSON.stringify(digest));
}

function formatDateLong(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function buildPlainText(entries: DigestEntry[], date: string): string {
  const header = `Top 10 Jobs For You — 9AM Digest\n${formatDateLong(date)}\n${'─'.repeat(48)}\n\n`;
  const body = entries
    .map(
      ({ job, score }, i) =>
        `${i + 1}. ${job.title} @ ${job.company}\n` +
        `   📍 ${job.location} · ${job.mode} · ${job.experience}\n` +
        `   Match Score: ${score}%\n` +
        `   Apply: ${job.applyUrl}\n`
    )
    .join('\n');
  const footer = `\n${'─'.repeat(48)}\nThis digest was generated based on your preferences.\nDemo Mode: Daily 9AM trigger simulated manually.`;
  return header + body + footer;
}

export function DigestPage() {
  const navigate = useNavigate();
  const [digest, setDigest] = useState<StoredDigest | null>(null);
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);

  const prefs = loadPreferences();
  const prefsActive = hasPreferences(prefs);
  const today = todayKey();
  const statusUpdates = loadStatusUpdates().slice(0, 8);
  const jobsById = useMemo(() => new Map(jobs.map((job) => [job.id, job])), []);

  // On mount, load existing digest for today if present
  useEffect(() => {
    const existing = loadDigest(today);
    if (existing) setDigest(existing);
  }, [today]);

  const generateDigest = useCallback(() => {
    if (!prefs || !prefsActive) return;

    // Check again — may have been generated since mount
    const existing = loadDigest(today);
    if (existing) {
      setDigest(existing);
      return;
    }

    setGenerating(true);

    // Score all jobs
    const scored = jobs
      .map((job) => ({ job, score: computeMatchScore(job, prefs) }))
      .filter(({ score }) => score > 0)
      // Sort: matchScore desc, then postedDaysAgo asc
      .sort((a, b) => b.score - a.score || a.job.postedDaysAgo - b.job.postedDaysAgo)
      .slice(0, 10);

    const newDigest: StoredDigest = { date: today, entries: scored };
    persistDigest(newDigest);

    // Slight delay for perceived generation feel
    setTimeout(() => {
      setDigest(newDigest);
      setGenerating(false);
    }, 600);
  }, [prefs, prefsActive, today]);

  const handleCopy = useCallback(() => {
    if (!digest) return;
    const text = buildPlainText(digest.entries, digest.date);
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }, [digest]);

  const handleEmailDraft = useCallback(() => {
    if (!digest) return;
    const text = buildPlainText(digest.entries, digest.date);
    const subject = encodeURIComponent('My 9AM Job Digest');
    const body = encodeURIComponent(text);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  }, [digest]);

  // ── No preferences state ──────────────────────────────────────────────────
  if (!prefsActive) {
    return (
      <div className="py-[40px]">
        <div className="max-w-[720px]">
          <h1 className="text-[40px] font-serif font-semibold text-primary m-0 leading-[1.15] tracking-tight">
            Digest
          </h1>
          <p className="text-[16px] text-muted m-0 mt-[16px] leading-[1.7]">
            Your daily 9AM summary of matched opportunities, curated to your preferences.
          </p>
        </div>
        <div className="mt-[40px] border border-border rounded-[6px] bg-white">
          <div className="flex flex-col items-center justify-center py-[72px] px-[24px] text-center">
            <div className="w-[48px] h-[1px] bg-border-strong mb-[24px]" />
            <h2 className="text-[22px] font-serif font-semibold text-primary m-0">
              Preferences not configured.
            </h2>
            <p className="text-[15px] text-muted m-0 mt-[8px] max-w-[420px] leading-[1.7]">
              Set your preferences to generate a personalized digest. Without them, we cannot score or rank jobs for you.
            </p>
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="mt-[24px] inline-flex items-center justify-center px-[28px] py-[10px] text-[14px] font-sans font-medium text-white bg-accent border border-accent rounded-[6px] cursor-pointer transition-all hover:bg-accent-hover"
            >
              Set Preferences
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Main digest page ──────────────────────────────────────────────────────
  return (
    <div className="py-[40px]">
      {/* Page header */}
      <div className="max-w-[720px]">
        <h1 className="text-[40px] font-serif font-semibold text-primary m-0 leading-[1.15] tracking-tight">
          Digest
        </h1>
        <p className="text-[16px] text-muted m-0 mt-[16px] leading-[1.7]">
          Your daily 9AM summary of matched opportunities, curated to your preferences.
        </p>
      </div>

      {/* Schedule strip */}
      <div className="mt-[32px] flex flex-wrap items-center gap-[24px] px-[24px] py-[16px] bg-white border border-border rounded-[6px]">
        <div className="flex flex-col">
          <p className="text-[12px] font-sans font-medium text-muted m-0 uppercase tracking-wider">Today</p>
          <p className="text-[15px] font-sans font-medium text-primary m-0 mt-[4px]">
            {formatDateLong(today)}
          </p>
        </div>
        <div className="w-[1px] h-[32px] bg-border hidden sm:block" />
        <div className="flex flex-col">
          <p className="text-[12px] font-sans font-medium text-muted m-0 uppercase tracking-wider">Cadence</p>
          <p className="text-[15px] font-sans font-medium text-primary m-0 mt-[4px]">Daily · 9:00 AM</p>
        </div>
        <div className="w-[1px] h-[32px] bg-border hidden sm:block" />
        <div className="flex flex-col">
          <p className="text-[12px] font-sans font-medium text-muted m-0 uppercase tracking-wider">Status</p>
          <p className={`text-[15px] font-sans font-medium m-0 mt-[4px] ${digest ? 'text-green-600' : 'text-muted'}`}>
            {digest ? 'Generated' : 'Pending'}
          </p>
        </div>
        <div className="ml-auto">
          <button
            type="button"
            onClick={generateDigest}
            disabled={generating}
            className="px-[20px] py-[9px] text-[14px] font-sans font-medium text-white bg-accent border border-accent rounded-[6px] cursor-pointer transition-all hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {generating
              ? 'Generating…'
              : digest
              ? 'Regenerate Digest'
              : 'Generate Today\'s 9AM Digest (Simulated)'}
          </button>
        </div>
      </div>

      {/* Demo mode note */}
      <p className="text-[12px] text-muted font-sans m-0 mt-[10px]">
        Demo Mode: Daily 9AM trigger simulated manually.
      </p>

      {/* ── No digest yet ── */}
      {!digest && !generating && (
        <div className="mt-[24px] border border-border rounded-[6px] bg-white">
          <div className="flex flex-col items-center justify-center py-[64px] px-[24px] text-center">
            <div className="w-[48px] h-[1px] bg-border-strong mb-[24px]" />
            <h2 className="text-[22px] font-serif font-semibold text-primary m-0">
              No digest generated yet.
            </h2>
            <p className="text-[15px] text-muted m-0 mt-[8px] max-w-[400px] leading-[1.7]">
              Click the button above to simulate today's 9AM digest and see your top matched roles.
            </p>
          </div>
        </div>
      )}

      {/* ── Generating skeleton ── */}
      {generating && (
        <div className="mt-[24px] border border-border rounded-[6px] bg-white">
          <div className="flex flex-col items-center justify-center py-[64px] px-[24px] text-center">
            <p className="text-[15px] text-muted font-sans m-0 animate-pulse">
              Scoring and ranking jobs…
            </p>
          </div>
        </div>
      )}

      {/* ── Digest card (email-style) ── */}
      {digest && !generating && (
        <>
          {/* Action bar */}
          <div className="mt-[24px] flex gap-[8px] flex-wrap">
            <button
              type="button"
              onClick={handleCopy}
              className="px-[18px] py-[8px] text-[13px] font-sans font-medium text-primary bg-white border border-border rounded-[6px] cursor-pointer transition-all hover:border-border-strong"
            >
              {copied ? 'Copied ✓' : 'Copy Digest to Clipboard'}
            </button>
            <button
              type="button"
              onClick={handleEmailDraft}
              className="px-[18px] py-[8px] text-[13px] font-sans font-medium text-primary bg-white border border-border rounded-[6px] cursor-pointer transition-all hover:border-border-strong"
            >
              Create Email Draft
            </button>
          </div>

          {/* Email-style card */}
          <div className="mt-[16px] bg-[#f5f5f0] border border-border rounded-[8px] p-[24px] sm:p-[40px]">
            <div className="bg-white rounded-[6px] border border-border overflow-hidden max-w-[640px] mx-auto">

              {/* Email header */}
              <div className="px-[32px] pt-[36px] pb-[28px] border-b border-border text-center">
                <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.12em] text-muted m-0">
                  KodNest Job Tracker
                </p>
                <h2 className="text-[26px] font-serif font-semibold text-primary m-0 mt-[12px] leading-[1.2]">
                  Top {digest.entries.length} Jobs For You
                </h2>
                <p className="text-[14px] font-sans text-muted m-0 mt-[6px]">
                  9AM Digest · {formatDateLong(digest.date)}
                </p>
              </div>

              {/* No matches state */}
              {digest.entries.length === 0 && (
                <div className="px-[32px] py-[48px] text-center">
                  <p className="text-[16px] font-serif text-muted m-0">
                    No matching roles today. Check again tomorrow.
                  </p>
                </div>
              )}

              {/* Job list */}
              {digest.entries.length > 0 && (
                <div className="divide-y divide-border">
                  {digest.entries.map(({ job, score }, index) => (
                    <div key={job.id} className="px-[32px] py-[20px] flex items-start gap-[16px]">
                      {/* Rank number */}
                      <span className="shrink-0 w-[28px] h-[28px] rounded-full bg-surface border border-border flex items-center justify-center text-[12px] font-sans font-semibold text-muted mt-[2px]">
                        {index + 1}
                      </span>

                      {/* Job details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-[12px]">
                          <div>
                            <h3 className="text-[16px] font-serif font-semibold text-primary m-0 leading-[1.2]">
                              {job.title}
                            </h3>
                            <p className="text-[13px] font-sans font-medium text-muted m-0 mt-[2px]">
                              {job.company}
                            </p>
                          </div>
                          {/* Match score badge */}
                          <span className={`shrink-0 text-[11px] font-sans font-bold px-[10px] py-[4px] rounded-full border ${
                            score >= 80
                              ? 'bg-green-50 text-green-700 border-green-200'
                              : score >= 60
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : score >= 40
                              ? 'bg-surface text-primary border-border'
                              : 'bg-surface text-muted border-border'
                          }`}>
                            {score}% match
                          </span>
                        </div>

                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-[6px] mt-[8px]">
                          <span className="text-[12px] text-muted font-sans">📍 {job.location}</span>
                          <span className="text-[12px] text-muted font-sans">·</span>
                          <span className="text-[12px] text-muted font-sans">{job.mode}</span>
                          <span className="text-[12px] text-muted font-sans">·</span>
                          <span className="text-[12px] text-muted font-sans">{job.experience}</span>
                          <span className="text-[12px] text-muted font-sans">·</span>
                          <span className="text-[12px] font-sans font-medium text-primary">{job.salaryRange}</span>
                        </div>

                        {/* Apply */}
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-[10px] text-[12px] font-sans font-medium text-accent no-underline hover:underline"
                        >
                          Apply →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Email footer */}
              <div className="px-[32px] py-[24px] border-t border-border bg-surface text-center">
                <p className="text-[13px] font-sans text-muted m-0 leading-[1.7]">
                  This digest was generated based on your preferences.
                </p>
                <p className="text-[12px] font-sans text-muted m-0 mt-[4px] opacity-70">
                  Demo Mode: Daily 9AM trigger simulated manually.
                </p>
              </div>
            </div>
          </div>

        </>
      )}

      {/* Recent status updates */}
      <div className="mt-[24px] border border-border rounded-[6px] bg-white p-[24px]">
        <div className="flex items-center justify-between gap-[12px] mb-[14px]">
          <h3 className="text-[20px] font-serif font-semibold text-primary m-0">
            Recent Status Updates
          </h3>
          <span className="text-[12px] font-sans text-muted">
            Synced from local activity
          </span>
        </div>

        {statusUpdates.length === 0 ? (
          <p className="text-[14px] text-muted font-sans m-0">
            No status updates yet. Update a job status on Dashboard or Saved to see activity here.
          </p>
        ) : (
          <div className="divide-y divide-border">
            {statusUpdates.map((update, idx) => {
              const job = jobsById.get(update.jobId);
              if (!job) return null;

              return (
                <div key={`${update.jobId}-${update.changedAt}-${idx}`} className="py-[12px] flex items-start justify-between gap-[12px]">
                  <div>
                    <p className="text-[14px] font-sans font-medium text-primary m-0">
                      {job.title}
                    </p>
                    <p className="text-[13px] text-muted m-0 mt-[2px]">
                      {job.company}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className={`inline-block text-[11px] font-sans font-semibold px-[10px] py-[4px] rounded-full border ${
                      update.status === 'Selected'
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : update.status === 'Rejected'
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : update.status === 'Applied'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-surface text-muted border-border'
                    }`}>
                      {update.status}
                    </span>
                    <p className="text-[12px] text-muted m-0 mt-[4px]">
                      {formatDateTime(update.changedAt)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
