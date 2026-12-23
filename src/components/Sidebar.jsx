import {
  BellIcon,
  CalendarIcon,
  HeatmapIcon,
  ReportsIcon,
  SettingsIcon,
  UsersIcon,
} from './Icons';

const NAV_ITEMS = [
  { id: 'Today', label: 'Today', path: '/today', icon: CalendarIcon },
  { id: 'Alerts', label: 'Alerts', path: '/alerts', icon: BellIcon, badge: 3 },
  { id: 'Heatmap', label: 'Heatmap', path: '/heatmap', icon: HeatmapIcon },
  { id: 'Reports', label: 'Reports', path: '/reports', icon: ReportsIcon },
  { id: 'Customers', label: 'Customers', path: '/customers', icon: UsersIcon },
  { id: 'Settings', label: 'Settings', path: '/settings', icon: SettingsIcon },
];

export default function Sidebar({ activeNav = 'Reports', onNavigate, alertCount = 3 }) {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <div className="brand-logo-box">LOGO</div>
        <div className="brand-text">
          <div className="brand-name">Khimji Jewellers</div>
          <div className="brand-subtitle">Analytics</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ id, label, path, icon: Icon }) => {
          const isActive = activeNav === id;
          const badge = id === 'Alerts' && alertCount > 0 ? alertCount : null;
          return (
            <a
              key={id}
              href={path}
              className={`nav-item${isActive ? ' active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault();
                if (onNavigate) {
                  onNavigate(path, id);
                }
              }}
            >
              <span className="nav-item-left">
                <Icon size={18} />
                <span>{label}</span>
              </span>
              {badge != null && <span className="nav-badge">{badge}</span>}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
