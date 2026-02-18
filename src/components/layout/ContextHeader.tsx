interface ContextHeaderProps {
  headline: string;
  subtext?: string;
}

export function ContextHeader({ headline, subtext }: ContextHeaderProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-[24px] py-[40px]">
      <div className="max-w-[720px]">
        <h1 className="text-[40px] font-serif font-semibold text-primary m-0 leading-[1.15] tracking-tight">
          {headline}
        </h1>
        {subtext && (
          <p className="text-[16px] text-muted m-0 mt-[16px] leading-[1.7]">
            {subtext}
          </p>
        )}
      </div>
    </section>
  );
}
