import { CalendarDays, Camera, ChevronDown, Store } from 'lucide-react';

export default function Header() {
  return (
    <header className="topbar">
      <h1>Customers</h1>
      <div className="header-meta">
        <button className="header-control showroom-control" type="button">
          <Store size={15} />
          <span>Bhubaneswar showroom</span>
          <ChevronDown size={15} />
        </button>
        <span className="header-date"><CalendarDays size={15} />23 Dec 2026</span>
        <span className="camera-status"><Camera size={15} />9 of 10 cameras online</span>
        <button className="profile-control" type="button" aria-label="User profile: Rajesh K.">
          <span className="avatar">RK</span>
          <span>Rajesh K.</span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}
