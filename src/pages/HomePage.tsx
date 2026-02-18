import { useNavigate } from 'react-router-dom';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col justify-center">
      <div className="max-w-[720px] py-[64px]">
        <p className="text-[13px] font-sans font-medium text-accent uppercase tracking-[0.12em] m-0 mb-[24px]">
          Job Notification Tracker
        </p>
        <h1
          className="font-serif font-semibold text-primary m-0 leading-[1.1] tracking-tight"
          style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}
        >
          Stop Missing<br />The Right Jobs.
        </h1>
        <p className="text-[18px] text-muted m-0 mt-[24px] leading-[1.7] max-w-[520px]">
          Precision-matched job discovery delivered daily at 9AM. Set your preferences once. Receive only what matters.
        </p>
        <div className="mt-[40px] flex items-center gap-[16px]">
          <button
            type="button"
            onClick={() => navigate('/settings')}
            className="inline-flex items-center justify-center px-[24px] py-[12px] text-[15px] font-sans font-medium text-white bg-accent border border-accent rounded-[6px] cursor-pointer transition-all hover:bg-accent-hover hover:border-accent-hover"
          >
            Start Tracking
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center justify-center px-[24px] py-[12px] text-[15px] font-sans font-medium text-accent bg-transparent border border-accent rounded-[6px] cursor-pointer transition-all hover:bg-accent hover:text-white"
          >
            View Dashboard
          </button>
        </div>
        <div className="mt-[64px] pt-[40px] border-t border-border grid grid-cols-3 gap-[40px] max-w-[480px]">
          {[
            { value: 'Daily', label: 'Digest cadence' },
            { value: '9 AM', label: 'Delivery time' },
            { value: 'Yours', label: 'Criteria only' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-[24px] font-serif font-semibold text-primary m-0 leading-[1]">
                {stat.value}
              </p>
              <p className="text-[13px] text-muted m-0 mt-[8px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
