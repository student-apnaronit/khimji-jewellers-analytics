import { Link, NavLink } from 'react-router-dom';
import Icon from '../Icon.jsx';
import { NAV_ITEMS } from '../../data/navigation.js';

const base = 'flex items-center gap-md px-md rounded-lg transition-colors duration-state-change';
const idle = 'text-on-sidebar-muted hover:text-on-sidebar hover:bg-primary-hover';

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-sidebar text-on-sidebar min-h-screen flex flex-col justify-between p-xl">
      <div className="flex flex-col gap-2xl">
        <div className="flex items-center gap-md">
          <div className="w-11 h-11 rounded-lg border border-on-sidebar-muted flex items-center justify-center shrink-0">
            <span className="text-caption text-on-sidebar-muted">LOGO</span>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-brand-title">Khimji Jewellers</span>
            <span className="text-body-md text-on-sidebar-muted">Analytics</span>
          </div>
        </div>

        <nav aria-label="Primary navigation" className="flex flex-col gap-xs">
          {NAV_ITEMS.map(({ to, label, icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${base} py-md ${isActive ? 'bg-gold text-on-gold' : idle}`
              }
            >
              <Icon name={icon} className="text-xl" />
              <span className="text-label-lg">{label}</span>
              {badge && (
                <span className="ml-auto px-sm py-xs rounded-full bg-urgent text-on-urgent text-caption tabular-nums">
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <Link to="/sign-in" className={`${base} py-sm ${idle}`}>
        <Icon name="logout" className="text-xl" />
        <span className="text-label-md">Sign out</span>
      </Link>
    </aside>
  );
}
