import { useRef, useState } from "react";
import {
  BarChart3,
  Bell,
  CalendarDays,
  Camera,
  ChevronDown,
  CircleAlert,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Map,
  Play,
  Settings,
  Store,
  Users,
  VideoOff,
} from "lucide-react";

import cameraClip from "./assets/camera-clip.webm";
import cameraImage from "./assets/image_1.png";
import "./App.css";

const initialAlerts = [
  {
    id: 1,
    title: "Silver counter empty, 3 min",
    location: "Ground floor · Silver section",
    time: "7:12 PM",
    duration: "3 min open",
    severity: "Urgent",
    type: "Counter unattended",
    camera: "Camera 04 · Silver",
    icon: CircleAlert,
    status: "Open",
  },
  {
    id: 2,
    title: "Cash drawer open, no staff at till",
    location: "Main billing till",
    time: "7:13 PM",
    duration: "2 min open",
    severity: "Urgent",
    type: "Cash drawer",
    camera: "Camera 02 · Billing",
    icon: LockKeyhole,
    status: "Open",
  },
  {
    id: 3,
    title: "Camera offline: Sales floor 2",
    location: "First floor · Bridal wing",
    time: "6:57 PM",
    duration: "18 min open",
    severity: "Warning",
    type: "Camera offline",
    camera: "Camera 09 · Bridal",
    icon: VideoOff,
    status: "Open",
  },
];

const navigation = [
  { name: "Today", icon: LayoutDashboard },
  { name: "Alerts", icon: Bell },
  { name: "Heatmap", icon: Map },
  { name: "Reports", icon: BarChart3 },
  { name: "Customers", icon: Users },
  { name: "Settings", icon: Settings },
];

const tabs = ["Open", "Acknowledged", "Closed"];

function getTodayLabel() {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

function formatClipTime(seconds) {
  const safeSeconds = Number.isFinite(seconds) ? Math.floor(seconds) : 0;
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = String(safeSeconds % 60).padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="#alerts" aria-label="Khimji Jewellers Analytics home">
        <span className="brand-mark">LOGO</span>
        <span className="brand-name">
          Khimji Jewellers
          <small>Analytics</small>
        </span>
      </a>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ name, icon: Icon }) => (
          <a
            key={name}
            className={`nav-item ${name === "Alerts" ? "active" : ""}`}
            href="#alerts"
            aria-current={name === "Alerts" ? "page" : undefined}
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{name}</span>
            {name === "Alerts" && <span className="nav-count">3</span>}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <a className="nav-item" href="#sign-out">
          <LogOut size={19} strokeWidth={1.8} />
          <span>Sign out</span>
        </a>
      </div>
    </aside>
  );
}

function AlertCard({ alert, selected, onSelect }) {
  const SeverityIcon = alert.icon;

  return (
    <button
      type="button"
      className={`alert-card ${selected ? "selected" : ""} ${
        alert.severity === "Warning" ? "warning-card" : ""
      }`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className="alert-card-meta">
        <span className={`severity-badge ${alert.severity.toLowerCase()}`}>
          <SeverityIcon size={14} />
          {alert.severity}
        </span>
        <span className="alert-time">
          {alert.time} · {alert.duration}
        </span>
      </span>
      <strong className="alert-title">{alert.title}</strong>
      <span className="alert-location">{alert.location}</span>
    </button>
  );
}

function AlertDetails({ alert, status, onAcknowledge, onClose }) {
  const [note, setNote] = useState("");
  const [playing, setPlaying] = useState(false);
  const [clipTime, setClipTime] = useState(0);
  const [clipDuration, setClipDuration] = useState(0);
  const videoRef = useRef(null);
  const progress = clipDuration > 0 ? (clipTime / clipDuration) * 100 : 0;

  if (!alert) {
    return (
      <section className="details-panel empty-details" aria-live="polite">
        <div className="empty-icon">
          <Bell size={22} />
        </div>
        <h2>No {status.toLowerCase()} alerts</h2>
        <p>There are no alerts in this view right now.</p>
      </section>
    );
  }

  return (
    <section className="details-panel" aria-label="Selected alert details">
      <div className="details-heading">
        <div>
          <div className="details-meta">
            <span className={`severity-badge ${alert.severity.toLowerCase()}`}>
              <alert.icon size={14} />
              {alert.severity}
            </span>
            <span>{getTodayLabel()} · {alert.time}</span>
          </div>
          <h2>{alert.title}</h2>
          <p className="details-location">{alert.location}</p>
        </div>
        <button className="icon-button" type="button" aria-label="More alert options">
          <span aria-hidden="true">···</span>
        </button>
      </div>

      <div className="video-player" aria-label="Alert camera clip">
        <video
          ref={videoRef}
          className="camera-frame"
          src={cameraClip}
          poster={cameraImage}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Security camera recording of a jewellery showroom"
          onLoadedMetadata={(event) => setClipDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => setClipTime(event.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <div className="video-watermark">
          <Camera size={17} />
          <span>CAMERA CLIP</span>
        </div>
        <div className="video-controls">
          <button
            className="play-button"
            type="button"
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;

              if (video.paused) {
                video.play();
              } else {
                video.pause();
              }
            }}
            aria-label={playing ? "Pause camera clip" : "Play camera clip"}
          >
            {playing ? <span className="pause-icon" /> : <Play size={15} fill="currentColor" />}
          </button>
          <span className="clip-time">
            {formatClipTime(clipTime)} / {formatClipTime(clipDuration)}
          </span>
          <input
            className="clip-progress"
            type="range"
            aria-label="Seek camera clip"
            min="0"
            max={clipDuration || 1}
            step="0.1"
            value={clipTime}
            style={{ "--progress": `${progress}%` }}
            onChange={(event) => {
              const nextTime = Number(event.currentTarget.value);
              if (videoRef.current) videoRef.current.currentTime = nextTime;
              setClipTime(nextTime);
            }}
          />
          <span className="camera-label">{alert.camera}</span>
        </div>
      </div>

      <div className="timeline-section">
        <h3>Notification timeline</h3>
        <ol className="timeline">
          <li>
            <span>Detected</span>
            <time>{alert.time}</time>
          </li>
          <li>
            <span>Floor manager notified</span>
            <time>7:13 PM</time>
          </li>
          <li>
            <span>Store manager notified</span>
            <time>7:14 PM</time>
          </li>
        </ol>
      </div>

      <label className="notes-label" htmlFor="alert-note">Notes</label>
      <textarea
        id="alert-note"
        className="notes-input"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Add a short note for the store log..."
        rows={2}
      />

      {alert.status === "Open" ? (
        <div className="detail-actions">
          <button className="button-primary" type="button" onClick={() => onAcknowledge(alert.id)}>
            Acknowledge
          </button>
          <button className="button-secondary" type="button" onClick={() => onClose(alert.id)}>
            Mark as false alert
          </button>
        </div>
      ) : (
        <div className="resolved-status">
          {alert.status === "Acknowledged" ? "Acknowledged" : "Closed"}
        </div>
      )}
    </section>
  );
}

function App() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [activeTab, setActiveTab] = useState("Open");
  const [selectedId, setSelectedId] = useState(1);
  const [typeFilter, setTypeFilter] = useState("All types");
  const [counterFilter, setCounterFilter] = useState("All counters");
  const [showroom, setShowroom] = useState("Bhubaneswar showroom");
  const [profileOpen, setProfileOpen] = useState(false);
  const [showroomOpen, setShowroomOpen] = useState(false);

  const visibleAlerts = alerts.filter((alert) => {
    const matchesTab = alert.status === activeTab;
    const matchesType =
      typeFilter === "All types" ||
      (typeFilter === "Urgent" && alert.severity === "Urgent") ||
      (typeFilter === "Warning" && alert.severity === "Warning");
    const matchesCounter =
      counterFilter === "All counters" || alert.location.includes(counterFilter);

    return matchesTab && matchesType && matchesCounter;
  });
  const selectedAlert =
    visibleAlerts.find((alert) => alert.id === selectedId) ?? visibleAlerts[0];
  const openCount = alerts.filter((alert) => alert.status === "Open").length;

  function updateAlertStatus(id, status) {
    setAlerts((currentAlerts) =>
      currentAlerts.map((alert) =>
        alert.id === id ? { ...alert, status } : alert,
      ),
    );
  }

  return (
    <div className="dashboard" id="alerts">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <h1>Alerts</h1>
          <div className="topbar-controls">
            <div className="dropdown-wrap">
              <button
                className="topbar-select"
                type="button"
                onClick={() => setShowroomOpen((open) => !open)}
                aria-expanded={showroomOpen}
              >
                <Store size={17} />
                <span>{showroom}</span>
                <ChevronDown size={16} />
              </button>
              {showroomOpen && (
                <div className="dropdown-menu">
                  {["Bhubaneswar showroom", "Cuttack showroom", "Puri showroom"].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        setShowroom(item);
                        setShowroomOpen(false);
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="today-date"><CalendarDays size={16} />{getTodayLabel()}</span>
            <span className="camera-status">
              <Camera size={16} />
              <span>9 of 10 cameras online</span>
            </span>
            <div className="dropdown-wrap profile-wrap">
              <button
                className="profile"
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
              >
                <span className="profile-avatar">RK</span>
                <span>Rajesh K.</span>
                <ChevronDown size={16} />
              </button>
              {profileOpen && (
                <div className="dropdown-menu profile-menu">
                  <button type="button" onClick={() => setProfileOpen(false)}>My profile</button>
                  <button type="button" onClick={() => setProfileOpen(false)}>Sign out</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="page-content">
          <div className="filter-bar">
            <div className="tab-list" role="tablist" aria-label="Alert status">
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`tab-button ${activeTab === tab ? "active" : ""}`}
                  onClick={() => {
                    setActiveTab(tab);
                    setSelectedId(null);
                  }}
                >
                  {tab}
                  {tab === "Open" && <span className="tab-count">{openCount}</span>}
                </button>
              ))}
            </div>

            <div className="filters">
              <label className="visually-hidden" htmlFor="type-filter">Filter by alert type</label>
              <select
                id="type-filter"
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
              >
                <option>All types</option>
                <option>Urgent</option>
                <option>Warning</option>
              </select>
              <button className="filter-date" type="button">
                <CalendarDays size={15} />
                {getTodayLabel()}
              </button>
              <label className="visually-hidden" htmlFor="counter-filter">Filter by counter</label>
              <select
                id="counter-filter"
                value={counterFilter}
                onChange={(event) => setCounterFilter(event.target.value)}
              >
                <option>All counters</option>
                <option>Silver section</option>
                <option>Main billing till</option>
                <option>Bridal wing</option>
              </select>
            </div>
          </div>

          <div className="alerts-layout">
            <section className="alert-list" aria-label={`${activeTab} alerts`}>
              {visibleAlerts.length > 0 ? (
                visibleAlerts.map((alert) => (
                  <AlertCard
                    key={alert.id}
                    alert={alert}
                    selected={selectedAlert?.id === alert.id}
                    onSelect={() => setSelectedId(alert.id)}
                  />
                ))
              ) : (
                <div className="empty-list">
                  <div className="empty-icon"><Bell size={21} /></div>
                  <h2>No {activeTab.toLowerCase()} alerts</h2>
                  <p>Try changing a filter or check another status.</p>
                </div>
              )}
            </section>

            <AlertDetails
              key={selectedAlert?.id ?? "empty"}
              alert={selectedAlert}
              status={activeTab}
              onAcknowledge={(id) => updateAlertStatus(id, "Acknowledged")}
              onClose={(id) => updateAlertStatus(id, "Closed")}
            />
          </div>

        </section>
      </main>
    </div>
  );
}

export default App;
