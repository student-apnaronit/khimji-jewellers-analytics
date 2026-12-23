import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';
import { NAV_ITEMS } from '../../data/navigation.js';

export default function AppLayout() {
  const { pathname } = useLocation();
  const title = NAV_ITEMS.find((item) => pathname.startsWith(item.to))?.label ?? '';

  return (
    <div className="min-h-screen flex bg-background text-on-surface font-body">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar title={title} />
        <main className="p-page-padding flex flex-col gap-xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
