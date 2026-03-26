import React from 'react'
import { Bell, Users, Shield, Star, type LucideIcon } from 'lucide-react'
import { useFavoritesStore } from '../store/favoritesStore'

type Screen = 'home' | 'players' | 'teams' | 'favorites'

interface BottomNavProps {
  current: Screen
  onChange: (screen: Screen) => void
}

const tabs: { id: Screen; icon: LucideIcon; label: string }[] = [
  { id: 'home', icon: Bell, label: 'Feed' },
  { id: 'players', icon: Users, label: 'Players' },
  { id: 'teams', icon: Shield, label: 'Teams' },
  { id: 'favorites', icon: Star, label: 'Favorites' },
]

export const BottomNav: React.FC<BottomNavProps> = ({ current, onChange }) => {
  const notifications = useFavoritesStore((s) => s.notifications)
  const unread = notifications.filter((n) => !n.isRead).length

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 430,
        height: 72,
        background: 'rgba(10, 10, 15, 0.96)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        zIndex: 100,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {tabs.map(({ id, icon: Icon, label }) => {
        const isActive = current === id
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              flex: 1,
              padding: '8px 0',
              position: 'relative',
              color: isActive ? 'var(--color-gold)' : 'var(--color-text-muted)',
              transition: 'color 150ms ease',
            }}
          >
            <div style={{ position: 'relative' }}>
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              {id === 'home' && unread > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -4,
                    minWidth: 16,
                    height: 16,
                    background: 'var(--color-gold)',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 9,
                    fontWeight: 800,
                    color: '#000',
                    padding: '0 3px',
                  }}
                >
                  {unread > 99 ? '99+' : unread}
                </div>
              )}
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '0.3px',
              }}
            >
              {label}
            </span>
            {isActive && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 24,
                  height: 2,
                  borderRadius: 1,
                  background: 'var(--color-gold)',
                }}
              />
            )}
          </button>
        )
      })}
    </nav>
  )
}
