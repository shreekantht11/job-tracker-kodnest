import { useState } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  label: string;
  onProofChange?: (proof: string) => void;
}

export function Checkbox({ label, onProofChange }: CheckboxProps) {
  const [checked, setChecked] = useState(false);
  const [proof, setProof] = useState('');

  const handleCheck = () => {
    setChecked(!checked);
  };

  const handleProofChange = (value: string) => {
    setProof(value);
    onProofChange?.(value);
  };

  return (
    <div className="flex flex-col gap-[8px]">
      <button
        type="button"
        onClick={handleCheck}
        className="flex items-center gap-[8px] cursor-pointer bg-transparent border-none p-0 text-left"
      >
        <span
          className={`flex items-center justify-center w-[20px] h-[20px] rounded-[4px] border transition-all ${
            checked
              ? 'bg-accent border-accent'
              : 'bg-white border-border-strong'
          }`}
        >
          {checked && <Check size={14} className="text-white" strokeWidth={2.5} />}
        </span>
        <span className="text-[14px] font-medium text-primary">{label}</span>
      </button>

      {checked && (
        <input
          type="text"
          value={proof}
          onChange={(e) => handleProofChange(e.target.value)}
          placeholder="Add proof (URL, screenshot, or note)"
          className="ml-[28px] px-[16px] py-[8px] text-[14px] font-sans text-primary bg-white border border-border rounded-[6px] outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent"
        />
      )}
    </div>
  );
}
