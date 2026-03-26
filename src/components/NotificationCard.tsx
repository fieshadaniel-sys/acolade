import React from 'react'
import { useFavoritesStore } from '../store/favoritesStore'
import { formatTimeAgo } from '../utils/dateUtils'
import type { Notification } from '../types'

interface NotificationCardProps {
  notification: Notification
}

const importanceBarColor: Record<string, string> = {
  legendary: 'linear-gradient(180deg, var(--color-gold), #ffaa00)',
  high: 'var(--color-orange)',
  medium: 'var(--color-blue)',
  low: 'var(--color-text-muted)',
}

export const NotificationCard: React.FC<NotificationCardProps> = ({ notification }) => {
  const markNotificationRead = useFavoritesStore((s) => s.markNotificationRead)
  const { id, importance, photo, entityName, title, body, timestamp, isRead } = notification

  return (
    <div
      onClick={() => markNotificationRead(id)}
      style={{
        display: 'flex',
        gap: 12,
        padding: '14px 20px',
        background: importance === 'legendary' && !isRead
          ? 'linear-gradient(135deg, rgba(245,197,24,0.06), rgba(10,10,15,0))'
          : 'transparent',
        borderBottom: '1px solid var(--color-border)',
        cursor: 'pointer',
        transition: 'background 150ms ease',
        opacity: isRead ? 0.65 : 1,
      }}
    >
      {/* Importance bar */}
      <div
        style={{
          width: 3,
          borderRadius: 2,
          flexShrink: 0,
          alignSelf: 'stretch',
          background: importanceBarColor[importance],
        }}
      />

      {/* Photo */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: 'var(--color-card)',
          border: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          flexShrink: 0,
        }}
      >
        {photo}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {entityName}
          </span>
          <span style={{ fontSize: 11, color: 'var(--color-text-muted)', flexShrink: 0 }}>
            {formatTimeAgo(timestamp)}
          </span>
        </div>
        <p
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: importance === 'legendary' ? 'var(--color-gold)' : 'var(--color-text-primary)',
            margin: '2px 0',
            lineHeight: 1.3,
          }}
        >
          {title}
        </p>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{body}</p>
      </div>

      {/* Unread dot */}
      {!isRead && (
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            background: importance === 'legendary' ? 'var(--color-gold)' : 'var(--color-blue)',
            flexShrink: 0,
            marginTop: 6,
          }}
        />
      )}
    </div>
  )
}
