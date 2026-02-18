import { useState, useEffect } from 'react';
import { loadPreferences, savePreferences, defaultPreferences } from '../data/preferences';
import type { Preferences } from '../data/preferences';
import type { WorkMode, Experience } from '../data/types';
import { jobs } from '../data/jobs';

const ALL_LOCATIONS = [...new Set(jobs.map((j) => j.location))].sort();
const MODES: WorkMode[] = ['Remote', 'Hybrid', 'Onsite'];
const EXPERIENCE_LEVELS: { value: Experience; label: string }[] = [
  { value: 'Fresher', label: 'Fresher' },
  { value: '0-1', label: '0–1 yr' },
  { value: '1-3', label: '1–3 yrs' },
  { value: '3-5', label: '3–5 yrs' },
];

export function SettingsPage() {
  const [prefs, setPrefs] = useState<Preferences>(defaultPreferences);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = loadPreferences();
    if (existing) setPrefs(existing);
  }, []);

  const set = <K extends keyof Preferences>(key: K, value: Preferences[K]) =>
    setPrefs((p) => ({ ...p, [key]: value }));

  const toggleMode = (mode: WorkMode) => {
    const current = prefs.preferredMode;
    const next = current.includes(mode)
      ? current.filter((m) => m !== mode)
      : [...current, mode];
    set('preferredMode', next);
  };

  const toggleLocation = (loc: string) => {
    const current = prefs.preferredLocations;
    const next = current.includes(loc)
      ? current.filter((l) => l !== loc)
      : [...current, loc];
    set('preferredLocations', next);
  };

  const handleSave = () => {
    savePreferences(prefs);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setPrefs(defaultPreferences);
    savePreferences(defaultPreferences);
  };

  return (
    <div className="max-w-[720px] py-[40px]">
      <h1 className="text-[40px] font-serif font-semibold text-primary m-0 leading-[1.15] tracking-tight">
        Preferences
      </h1>
      <p className="text-[16px] text-muted m-0 mt-[16px] leading-[1.7]">
        Define what you are looking for. Your match scores on the dashboard will be built around these criteria.
      </p>

      <div className="mt-[40px] flex flex-col gap-[40px]">

        {/* Role Keywords */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] font-sans font-medium text-primary">
            Role Keywords
          </label>
          <p className="text-[13px] text-muted m-0 leading-[1.6]">
            Comma-separated job titles or keywords. Matched against job title (+25) and description (+15).
          </p>
          <input
            type="text"
            value={prefs.roleKeywords}
            onChange={(e) => set('roleKeywords', e.target.value)}
            placeholder="e.g. React Developer, Frontend Intern, SDE"
            className="w-full px-[16px] py-[10px] text-[15px] font-sans text-primary bg-white border border-border rounded-[6px] outline-none placeholder:text-muted transition-all focus:border-accent"
          />
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] font-sans font-medium text-primary">
            Your Skills
          </label>
          <p className="text-[13px] text-muted m-0 leading-[1.6]">
            Comma-separated skills. Any overlap with a job's required skills adds +15.
          </p>
          <input
            type="text"
            value={prefs.skills}
            onChange={(e) => set('skills', e.target.value)}
            placeholder="e.g. React, TypeScript, Node.js, Python"
            className="w-full px-[16px] py-[10px] text-[15px] font-sans text-primary bg-white border border-border rounded-[6px] outline-none placeholder:text-muted transition-all focus:border-accent"
          />
        </div>

        {/* Preferred Locations */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] font-sans font-medium text-primary">
            Preferred Locations
            {prefs.preferredLocations.length > 0 && (
              <span className="ml-[8px] text-[12px] font-sans font-normal text-accent">
                {prefs.preferredLocations.length} selected
              </span>
            )}
          </label>
          <p className="text-[13px] text-muted m-0 leading-[1.6]">
            Select cities you want to work in. Location match adds +15.
          </p>
          <div className="flex flex-wrap gap-[8px]">
            {ALL_LOCATIONS.map((loc) => {
              const active = prefs.preferredLocations.includes(loc);
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => toggleLocation(loc)}
                  className={`px-[14px] py-[7px] text-[13px] font-sans font-medium rounded-[6px] border transition-all cursor-pointer ${
                    active
                      ? 'text-accent border-accent bg-accent/5'
                      : 'text-muted border-border bg-white hover:border-border-strong hover:text-primary'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Work Mode */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] font-sans font-medium text-primary">
            Work Mode
          </label>
          <p className="text-[13px] text-muted m-0 leading-[1.6]">
            Select all modes you are open to. Mode match adds +10.
          </p>
          <div className="flex gap-[8px] flex-wrap">
            {MODES.map((mode) => {
              const active = prefs.preferredMode.includes(mode);
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => toggleMode(mode)}
                  className={`px-[20px] py-[9px] text-[14px] font-sans font-medium rounded-[6px] border transition-all cursor-pointer ${
                    active
                      ? 'text-accent border-accent bg-accent/5'
                      : 'text-muted border-border bg-white hover:border-border-strong hover:text-primary'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Experience Level */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] font-sans font-medium text-primary">
            Experience Level
          </label>
          <p className="text-[13px] text-muted m-0 leading-[1.6]">
            Your current experience level. Exact match adds +10.
          </p>
          <div className="flex gap-[8px] flex-wrap">
            {EXPERIENCE_LEVELS.map(({ value, label }) => {
              const active = prefs.experienceLevel === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => set('experienceLevel', active ? '' : value)}
                  className={`px-[20px] py-[9px] text-[14px] font-sans font-medium rounded-[6px] border transition-all cursor-pointer ${
                    active
                      ? 'text-accent border-accent bg-accent/5'
                      : 'text-muted border-border bg-white hover:border-border-strong hover:text-primary'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Min Match Score */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center justify-between">
            <label className="text-[14px] font-sans font-medium text-primary">
              Minimum Match Score
            </label>
            <span className="text-[22px] font-serif font-semibold text-accent">
              {prefs.minMatchScore}
            </span>
          </div>
          <p className="text-[13px] text-muted m-0 leading-[1.6]">
            When "Show only matches" is enabled, only jobs at or above this score will be shown.
          </p>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={prefs.minMatchScore}
            onChange={(e) => set('minMatchScore', Number(e.target.value))}
            className="w-full accent-accent cursor-pointer"
          />
          <div className="flex justify-between text-[12px] text-muted font-sans">
            <span>0 — Show all</span>
            <span>50 — Moderate</span>
            <span>100 — Perfect only</span>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-[24px] border-t border-border flex items-center gap-[12px]">
          <button
            type="button"
            onClick={handleSave}
            className="px-[28px] py-[10px] text-[14px] font-sans font-medium text-white bg-accent border border-accent rounded-[6px] cursor-pointer transition-all hover:bg-accent-hover"
          >
            {saved ? 'Saved ✓' : 'Save Preferences'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-[20px] py-[10px] text-[14px] font-sans font-medium text-muted bg-transparent border border-border rounded-[6px] cursor-pointer transition-all hover:border-border-strong hover:text-primary"
          >
            Reset
          </button>
          {saved && (
            <p className="text-[13px] text-muted m-0">
              Preferences saved. Head to Dashboard to see your match scores.
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
