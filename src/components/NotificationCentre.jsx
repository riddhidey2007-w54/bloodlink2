import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useBloodLink } from '../context/BloodLinkContext';

export default function NotificationCentre() {
  const { notifications, markAllNotificationsRead } = useBloodLink();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="notif-wrapper" ref={wrapperRef}>
      <button
        type="button"
        className="icon-btn"
        aria-label="Notifications"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Bell size={18} />
        {unreadCount > 0 && <span className="notif-dot" />}
      </button>

      {open && (
        <div className="notif-dropdown" role="region" aria-label="Notification Centre">
          <div className="notif-header">
            <strong style={{ fontSize: '0.92rem', color: 'var(--navy)' }}>
              Notification Centre ({unreadCount})
            </strong>
            {unreadCount > 0 && (
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={markAllNotificationsRead}
              >
                <CheckCheck size={14} /> Mark read
              </button>
            )}
          </div>
          <div className="notif-list">
            {notifications.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                No notifications yet.
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className={`notif-item ${!item.read ? 'unread' : ''}`}
                >
                  <div className="notif-item-title">{item.title}</div>
                  <div style={{ color: 'var(--text)' }}>{item.message}</div>
                  <div className="notif-item-time">{item.time}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
