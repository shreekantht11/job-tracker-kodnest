import { Outlet } from 'react-router-dom';
import { TopNav } from './TopNav';

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopNav />
      <main className="flex-1">
        <div className="max-w-[1280px] mx-auto px-[24px] py-[40px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
