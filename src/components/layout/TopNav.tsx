import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Saved', to: '/saved' },
  { label: 'Digest', to: '/digest' },
  { label: 'Settings', to: '/settings' },
  { label: 'Proof', to: '/proof' },
];

function NavLinkItem({ label, to, onClick }: { label: string; to: string; onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `text-[15px] font-medium pb-[8px] transition-all border-b-2 ${
          isActive
            ? 'text-accent border-accent'
            : 'text-muted border-transparent hover:text-primary hover:border-border'
        }`
      }
    >
      {label}
    </NavLink>
  );
}

export function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border">
      <div className="max-w-[1280px] mx-auto px-[24px] h-[64px] flex items-center justify-between">
        <NavLink to="/" className="text-[16px] font-semibold text-primary tracking-tight no-underline">
          Job Notification Tracker
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-[24px]">
          {navItems.map((item) => (
            <NavLinkItem key={item.to} label={item.label} to={item.to} />
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex md:hidden items-center justify-center w-[40px] h-[40px] bg-transparent border-none cursor-pointer text-primary"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border bg-surface">
          <div className="max-w-[1280px] mx-auto px-[24px] py-[16px] flex flex-col gap-[16px]">
            {navItems.map((item) => (
              <NavLinkItem
                key={item.to}
                label={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
              />
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
