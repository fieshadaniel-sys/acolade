import React from 'react'
import { Bell, RefreshCw } from 'lucide-react'
import { useFavoritesStore } from '../store/favoritesStore'
import { NotificationCard } from '../components/NotificationCard'

export const HomeScreen: React.FC = () => {
  const notifications = useFavoritesStore((s) => s.notifications)
  const markAllRead = useFavoritesStore((s) => s.markAllRead)
  const generateNotifications = useFavoritesStore((s) => s.generateNotifications)
  const favoritePlayers = useFavoritesStore((s) => s.favoritePlayers)
  const favoriteTeams = useFavoritesStore((s) => s.favoriteTeams)

  const unread = notifications.filter((n) => !n.isRead).length
  const now = new Date()

  const today = notifications.filter((n) => {
    const h = (now.getTime() - n.timestamp.getTime()) / 3600_000
    return h < 24
  })
  const thisWeek = notifications.filter((n) => {
    const h = (now.getTime() - n.timestamp.getTime()) / 3600_000
    return h >= 24 && h < 168
  })
  const earlier = notifications.filter((n) => {
    const h = (now.getTime() - n.timestamp.getTime()) / 3600_000
    return h >= 168
  })

  const handleRefresh = () => {
    generateNotifications()
  }

  return (
    <div className="screen-content animate-fade-in">
      {/* Header */}
      <div className="screen-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="brand-name">Acolades</h1>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 2 }}>
              Your personalized NBA accolades feed
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={handleRefresh}
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-secondary)',
              }}
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 12,
            padding: '10px 14px',
            background: 'var(--color-card)',
            borderRadius: 12,
            border: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Bell size={14} color="var(--color-gold)" />
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-gold)' }}>{unread}</span>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>new</span>
          </div>
          <div style={{ width: 1, background: 'var(--color-border)' }} />
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
            <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{favoritePlayers.length}</span> players
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
            <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{favoriteTeams.length}</span> teams
          </div>
          {unread > 0 && (
            <>
              <div style={{ flex: 1 }} />
              <button
                onClick={markAllRead}
                style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-blue)' }}
              >
                Mark all read
              </button>
            </>
          )}
        </div>
      </div>

      {/* Empty state */}
      {notifications.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🏀</div>
          <h2 className="empty-state-title">No notifications yet</h2>
          <p className="empty-state-body">
            Add players and teams to your favorites to get personalized accolades and milestone alerts.
          </p>
          <button className="btn-primary" onClick={handleRefresh}>
            Refresh Feed
          </button>
        </div>
      )}

      {/* Today */}
      {today.length > 0 && (
        <>
          <div className="section-label">Today</div>
          {today.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))}
        </>
      )}

      {/* This week */}
      {thisWeek.length > 0 && (
        <>
          <div className="section-label">This Week</div>
          {thisWeek.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))}
        </>
      )}

      {/* Earlier */}
      {earlier.length > 0 && (
        <>
          <div className="section-label">Earlier</div>
          {earlier.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))}
        </>
      )}
    </div>
  )
}
