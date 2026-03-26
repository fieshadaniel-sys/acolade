import React, { useState } from 'react'
import { Star, ChevronDown, ChevronUp, Trophy } from 'lucide-react'
import { useFavoritesStore } from '../store/favoritesStore'
import { getDaysUntilBirthday, isBirthdayToday, formatBirthday } from '../utils/dateUtils'
import { AcoladesBadge } from './AcoladesBadge'
import type { Player } from '../types'

interface PlayerCardProps {
  player: Player
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ player }) => {
  const [expanded, setExpanded] = useState(false)
  const favoritePlayers = useFavoritesStore((s) => s.favoritePlayers)
  const toggleFavoritePlayer = useFavoritesStore((s) => s.toggleFavoritePlayer)
  const isFav = favoritePlayers.includes(player.id)

  const birthdayDays = getDaysUntilBirthday(player.birthDate)
  const isToday = isBirthdayToday(player.birthDate)
  const showBirthday = birthdayDays <= 7

  const upcomingMilestone = player.milestones.find((m) => !m.isCompleted && m.targetValue && m.currentValue)
  const progress = upcomingMilestone
    ? Math.min(((upcomingMilestone.currentValue ?? 0) / (upcomingMilestone.targetValue ?? 1)) * 100, 100)
    : 0

  return (
    <div
      className={`card ${upcomingMilestone?.importance === 'legendary' ? 'legendary-glow' : ''}`}
      style={{ margin: '0 16px 12px', overflow: 'hidden' }}
    >
      {/* Main row */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        {/* Avatar */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            background: 'var(--color-card-elevated)',
            border: `2px solid ${upcomingMilestone?.importance === 'legendary' ? 'var(--color-gold)' : 'var(--color-border)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 26,
            flexShrink: 0,
          }}
        >
          {player.photo}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>{player.name}</h3>
              <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 1 }}>
                {player.team} · #{player.number} · {player.position}
              </p>
            </div>
            <button
              className={`star-btn ${isFav ? 'active' : ''}`}
              onClick={(e) => { e.stopPropagation(); toggleFavoritePlayer(player.id) }}
            >
              <Star size={16} fill={isFav ? 'var(--color-gold)' : 'none'} color={isFav ? 'var(--color-gold)' : 'var(--color-text-muted)'} />
            </button>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: 'flex',
              gap: 0,
              marginTop: 10,
              background: 'var(--color-card-elevated)',
              borderRadius: 10,
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
            }}
          >
            {[
              { label: 'PPG', value: player.stats.pointsPerGame.toFixed(1) },
              { label: 'APG', value: player.stats.assistsPerGame.toFixed(1) },
              { label: 'RPG', value: player.stats.reboundsPerGame.toFixed(1) },
            ].map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  padding: '8px 4px',
                  borderLeft: i > 0 ? '1px solid var(--color-border)' : 'none',
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-text-primary)' }}>{stat.value}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--color-text-muted)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{stat.label}</div>
              </div>
            ))}
            <div
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '8px 4px',
                borderLeft: '1px solid var(--color-border)',
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <Trophy size={12} color="var(--color-gold)" />
                {player.stats.championships}
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--color-text-muted)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>RINGS</div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar for milestone */}
      {upcomingMilestone && upcomingMilestone.targetValue && upcomingMilestone.currentValue && (
        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: upcomingMilestone.importance === 'legendary' ? 'var(--color-gold)' : 'var(--color-text-secondary)' }}>
              {upcomingMilestone.importance === 'legendary' ? '🏆 ' : ''}{upcomingMilestone.title}
            </span>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
              {upcomingMilestone.currentValue.toLocaleString()} / {upcomingMilestone.targetValue.toLocaleString()}
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* Birthday indicator */}
      {showBirthday && (
        <div
          style={{
            marginTop: 10,
            padding: '6px 10px',
            background: isToday ? 'rgba(245,197,24,0.12)' : 'rgba(74,158,255,0.08)',
            borderRadius: 8,
            border: `1px solid ${isToday ? 'rgba(245,197,24,0.3)' : 'rgba(74,158,255,0.2)'}`,
            fontSize: 12,
            fontWeight: 600,
            color: isToday ? 'var(--color-gold)' : 'var(--color-blue)',
          }}
        >
          🎂 {isToday ? `Happy Birthday, ${player.name.split(' ')[0]}! 🎉` : `Birthday in ${birthdayDays} day${birthdayDays > 1 ? 's' : ''}`}
        </div>
      )}

      {/* Expand/collapse */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          marginTop: 10,
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--color-text-muted)',
          padding: '4px 0',
        }}
      >
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {expanded ? 'Show less' : 'More details'}
      </button>

      {/* Expanded content */}
      {expanded && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--color-border)' }}>
          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 4 }}>BIRTHDAY</p>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>
            {formatBirthday(player.birthDate, player.birthYear)}
          </p>

          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Accolades</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            {player.accolades.map((a, i) => (
              <AcoladesBadge key={i} importance="medium" label={a} />
            ))}
          </div>

          {player.milestones.length > 0 && (
            <>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Milestones</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {player.milestones.map((ms) => (
                  <div
                    key={ms.id}
                    style={{
                      padding: '10px 12px',
                      background: 'var(--color-card-elevated)',
                      borderRadius: 10,
                      border: `1px solid ${ms.isCompleted ? 'rgba(76,175,80,0.3)' : 'var(--color-border)'}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <AcoladesBadge importance={ms.importance} label={ms.isCompleted ? 'Achieved' : 'In Progress'} />
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{ms.title}</p>
                    <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{ms.description}</p>
                    {ms.targetValue && ms.currentValue && (
                      <div style={{ marginTop: 8 }}>
                        <div className="progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{ width: `${Math.min((ms.currentValue / ms.targetValue) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          <div style={{ marginTop: 12, display: 'flex', gap: 16 }}>
            <div>
              <p style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Career Pts</p>
              <p style={{ fontSize: 16, fontWeight: 800 }}>{player.stats.careerPoints.toLocaleString()}</p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Triple-Doubles</p>
              <p style={{ fontSize: 16, fontWeight: 800 }}>{player.stats.tripleDoubles}</p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Nation</p>
              <p style={{ fontSize: 13, fontWeight: 600 }}>{player.nationality}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
