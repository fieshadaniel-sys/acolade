import React from 'react'
import { Star, Users, Shield } from 'lucide-react'
import { players as allPlayers, teams as allTeams } from '../data'
import { useFavoritesStore } from '../store/favoritesStore'
import { PlayerCard } from '../components/PlayerCard'
import { TeamCard } from '../components/TeamCard'

export const FavoritesScreen: React.FC = () => {
  const favoritePlayers = useFavoritesStore((s) => s.favoritePlayers)
  const favoriteTeams = useFavoritesStore((s) => s.favoriteTeams)
  const notifications = useFavoritesStore((s) => s.notifications)

  const favPlayers = allPlayers.filter((p) => favoritePlayers.includes(p.id))
  const favTeams = allTeams.filter((t) => favoriteTeams.includes(t.id))

  const weekNotifs = notifications.filter((n) => {
    const h = (Date.now() - n.timestamp.getTime()) / 3600_000
    return h < 168
  }).length

  return (
    <div className="screen-content animate-fade-in">
      {/* Header */}
      <div className="screen-header">
        <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 4 }}>My Favorites</h1>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
          Your personalized NBA tracking list
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            gap: 0,
            marginTop: 12,
            background: 'var(--color-card)',
            borderRadius: 12,
            border: '1px solid var(--color-border)',
            overflow: 'hidden',
          }}
        >
          {[
            { icon: <Users size={14} />, value: favoritePlayers.length, label: 'Players' },
            { icon: <Shield size={14} />, value: favoriteTeams.length, label: 'Teams' },
            { icon: <Star size={14} />, value: weekNotifs, label: 'Alerts / week' },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '12px 8px',
                borderLeft: i > 0 ? '1px solid var(--color-border)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 2, color: 'var(--color-gold)' }}>
                {stat.icon}
                <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--color-text-primary)' }}>{stat.value}</span>
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Players section */}
      <div className="section-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Users size={12} />
        Players ({favPlayers.length})
      </div>

      {favPlayers.length === 0 ? (
        <div className="empty-state" style={{ padding: '32px 24px' }}>
          <div className="empty-state-icon" style={{ fontSize: 36 }}>👤</div>
          <h3 className="empty-state-title" style={{ fontSize: 16 }}>No favorite players</h3>
          <p className="empty-state-body" style={{ fontSize: 13 }}>Tap the ⭐ on any player card to add them here.</p>
        </div>
      ) : (
        <div style={{ paddingTop: 4 }}>
          {favPlayers.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      )}

      {/* Teams section */}
      <div className="section-label" style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
        <Shield size={12} />
        Teams ({favTeams.length})
      </div>

      {favTeams.length === 0 ? (
        <div className="empty-state" style={{ padding: '32px 24px' }}>
          <div className="empty-state-icon" style={{ fontSize: 36 }}>🏀</div>
          <h3 className="empty-state-title" style={{ fontSize: 16 }}>No favorite teams</h3>
          <p className="empty-state-body" style={{ fontSize: 13 }}>Tap the ⭐ on any team card to add them here.</p>
        </div>
      ) : (
        <div style={{ paddingTop: 4 }}>
          {favTeams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      )}
    </div>
  )
}
