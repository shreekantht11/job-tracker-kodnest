import { Checkbox } from '../ui/Checkbox';

export function ProofFooter() {
  return (
    <footer className="border-t border-border mt-[64px]">
      <div className="max-w-[1280px] mx-auto px-[24px] py-[40px]">
        <h3 className="text-[18px] font-serif font-semibold text-primary m-0 mb-[24px]">
          Proof of Completion
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          <Checkbox label="UI Built" />
          <Checkbox label="Logic Working" />
          <Checkbox label="Test Passed" />
          <Checkbox label="Deployed" />
        </div>
      </div>
    </footer>
  );
}
