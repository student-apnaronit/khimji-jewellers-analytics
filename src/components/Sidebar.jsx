import {
  BarChart3,
  Bell,
  CalendarDays,
  Layers2,
  LogOut,
  Settings,
  UsersRound,
} from 'lucide-react';

const navigation = [
  { label: 'Today', icon: CalendarDays },
  { label: 'Alerts', icon: Bell, badge: '3' },
  { label: 'Heatmap', icon: Layers2 },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Customers', icon: UsersRound },
  { label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeItem, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#customers" aria-label="Khimji Jewellers Analytics home">
        <span className="brand-mark"><img src="/logo.png" alt="" /></span>
        <span className="brand-copy">
          <strong>Khimji Jewellers</strong>
          <span>Analytics</span>
        </span>
      </a>

      <nav className="side-navigation" aria-label="Main navigation">
        {navigation.map(({ label, icon: Icon, badge }) => (
          <button
            className={`side-link${activeItem === label ? ' active' : ''}`}
            key={label}
            onClick={() => onNavigate(label)}
            type="button"
          >
            <Icon size={18} strokeWidth={2.2} />
            <span>{label}</span>
            {badge && <span className="nav-badge">{badge}</span>}
          </button>
        ))}
      </nav>

      <button className="side-link sign-out" type="button" onClick={() => onNavigate('Sign out')}>
        <LogOut size={18} strokeWidth={2.2} />
        <span>Sign out</span>
      </button>
    </aside>
  );
}
