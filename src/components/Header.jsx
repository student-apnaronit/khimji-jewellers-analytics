import { useEffect, useRef, useState } from 'react';
import { CameraIcon, ChevronDownIcon, StoreIcon } from './Icons';
import { SHOWROOMS } from '../pages/Reports/data/reportsData';

export default function Header({
  title = 'Reports',
  selectedShowroom,
  onSelectShowroom,
  onLogout,
}) {
  const [showroomOpen, setShowroomOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const showroomRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (showroomRef.current && !showroomRef.current.contains(e.target)) {
        setShowroomOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="top-header">
      <h1 className="page-title">{title}</h1>

      <div className="header-controls">
        <div className="dropdown-wrapper" ref={showroomRef}>
          <button
            type="button"
            className="header-pill-btn"
            onClick={() => setShowroomOpen((open) => !open)}
            aria-expanded={showroomOpen}
          >
            <StoreIcon size={15} />
            <span>{selectedShowroom.name}</span>
            <ChevronDownIcon size={14} />
          </button>

          {showroomOpen && (
            <div className="dropdown-menu" role="menu">
              {SHOWROOMS.map((showroom) => (
                <button
                  key={showroom.id}
                  type="button"
                  role="menuitem"
                  className={`dropdown-option${
                    showroom.id === selectedShowroom.id ? ' selected' : ''
                  }`}
                  onClick={() => {
                    onSelectShowroom(showroom);
                    setShowroomOpen(false);
                  }}
                >
                  <span>{showroom.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <span className="header-date">23 Dec 2026</span>

        <div className="camera-status-pill">
          <CameraIcon size={15} />
          <span>
            {selectedShowroom.camerasOnline} of {selectedShowroom.camerasTotal} cameras online
          </span>
        </div>

        <div className="dropdown-wrapper" ref={profileRef}>
          <button
            type="button"
            className="profile-btn"
            onClick={() => setProfileOpen((open) => !open)}
            aria-expanded={profileOpen}
          >
            <span className="avatar-circle">RK</span>
            <span>Rajesh K.</span>
            <ChevronDownIcon size={14} />
          </button>

          {profileOpen && (
            <div className="dropdown-menu" role="menu">
              <button
                type="button"
                className="dropdown-option"
                onClick={() => setProfileOpen(false)}
              >
                <span>Store Manager</span>
              </button>
              <button
                type="button"
                className="dropdown-option"
                onClick={() => setProfileOpen(false)}
              >
                <span>Preferences</span>
              </button>
              <button
                type="button"
                className="dropdown-option"
                onClick={() => {
                  setProfileOpen(false);
                  onLogout?.();
                }}
              >
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
