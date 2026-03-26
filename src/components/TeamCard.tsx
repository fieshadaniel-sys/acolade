import React, { useState } from 'react'
import { Star, ChevronDown, ChevronUp, Trophy } from 'lucide-react'
import { useFavoritesStore } from '../store/favoritesStore'
import { getDaysUntilBirthday, isBirthdayToday } from '../utils/dateUtils'
import { AcoladesBadge } from './AcoladesBadge'
import type { Team } from '../types'

interface TeamCardProps {
  team: Team
  compact?: boolean
}

export const TeamCard: React.FC<TeamCardProps> = ({ team, compact = false }) => {
  const [expanded, setExpanded] = useState(false)
  const favoriteTeams = useFavoritesStore((s) => s.favoriteTeams)
  const toggleFavoriteTeam = useFavoritesStore((s) => s.toggleFavoriteTeam)
  const isFav = favoriteTeams.includes(team.id)

  const hasHotStreak = team.currentWinStreak >= 10
  const hasMedStreak = team.currentWinStreak >= 5

  const streakIcon = hasHotStreak ? '🔥🔥' : hasMedStreak ? '🔥' : ''

  return (
    <div
      className={`card ${hasHotStreak ? 'legendary-glow' : ''}`}
      style={{ margin: compact ? 0 : '0 16px 12px', overflow: 'hidden' }}
    >
      {/* Main row */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        {/* Logo */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            background: `${team.primaryColor}22`,
            border: `2px solid ${team.primaryColor}55`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 26,
            flexShrink: 0,
          }}
        >
          {team.logo}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>
                {team.city} {team.name}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{team.abbreviation}</span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: team.conference === 'East' ? 'var(--color-blue)' : 'var(--color-orange)',
                    background: team.conference === 'East' ? 'rgba(74,158,255,0.1)' : 'rgba(255,107,53,0.1)',
                    padding: '1px 6px',
                    borderRadius: 4,
                  }}
                >
                  {team.conference}
                </span>
              </div>
            </div>
            <button
              className={`star-btn ${isFav ? 'active' : ''}`}
              onClick={(e) => { e.stopPropagation(); toggleFavoriteTeam(team.id) }}
            >
              <Star size={16} fill={isFav ? 'var(--color-gold)' : 'none'} color={isFav ? 'var(--color-gold)' : 'var(--color-text-muted)'} />
            </button>
          </div>

          {/* Record + streak row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 15, fontWeight: 800 }}>
              {team.record.wins}–{team.record.losses}
            </span>
            {(hasMedStreak || hasHotStreak) && (
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: hasHotStreak ? 'var(--color-gold)' : 'var(--color-orange)',
                  background: hasHotStreak ? 'rgba(245,197,24,0.12)' : 'rgba(255,107,53,0.12)',
                  border: `1px solid ${hasHotStreak ? 'rgba(245,197,24,0.3)' : 'rgba(255,107,53,0.3)'}`,
                  padding: '2px 8px',
                  borderRadius: 6,
                }}
              >
                {streakIcon} W{team.currentWinStreak}
              </span>
            )}
            {team.currentLossStreak >= 3 && (
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--color-text-muted)',
                  background: 'rgba(136,136,170,0.1)',
                  border: '1px solid rgba(136,136,170,0.2)',
                  padding: '2px 8px',
                  borderRadius: 6,
                }}
              >
                L{team.currentLossStreak}
              </span>
            )}
            {team.championships > 0 && (
              <span style={{ fontSize: 12, color: 'var(--color-gold)', display: 'flex', alignItems: 'center', gap: 3 }}>
                <Trophy size={11} color="var(--color-gold)" />
                {team.championships}
              </span>
            )}
          </div>
        </div>
      </div>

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
        {expanded ? 'Show less' : 'Org & milestones'}
      </button>

      {/* Expanded content */}
      {expanded && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--color-border)' }}>
          {/* Org members */}
          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Coaching Staff & Owners
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
            {team.orgMembers.map((member) => {
              const days = getDaysUntilBirthday(member.birthDate)
              const isToday = isBirthdayToday(member.birthDate)
              const near = days <= 7
              return (
                <div
                  key={member.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 10px',
                    background: 'var(--color-card-elevated)',
                    borderRadius: 10,
                    border: near ? '1px solid rgba(245,197,24,0.2)' : '1px solid var(--color-border)',
                  }}
                >
                  <span style={{ fontSize: 20 }}>{member.photo}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 700 }}>{member.name}</p>
                    <p style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>{member.role}</p>
                  </div>
                  {near && (
                    <span style={{ fontSize: 12, color: 'var(--color-gold)', fontWeight: 600 }}>
                      🎂 {isToday ? 'Today!' : `${days}d`}
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          {/* Team details */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Founded</p>
              <p style={{ fontSize: 14, fontWeight: 700 }}>{team.founded}</p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Division</p>
              <p style={{ fontSize: 14, fontWeight: 700 }}>{team.division}</p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Last Title</p>
              <p style={{ fontSize: 14, fontWeight: 700 }}>{team.lastChampionship ?? 'N/A'}</p>
            </div>
          </div>

          {/* Milestones */}
          {team.milestones.length > 0 && (
            <>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Team Milestones
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {team.milestones.map((ms) => (
                  <div
                    key={ms.id}
                    style={{
                      padding: '10px 12px',
                      background: 'var(--color-card-elevated)',
                      borderRadius: 10,
                      border: `1px solid ${ms.importance === 'legendary' ? 'rgba(245,197,24,0.3)' : 'var(--color-border)'}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <AcoladesBadge importance={ms.importance} label={ms.importance} />
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{ms.title}</p>
                    <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{ms.description}</p>
                    {ms.targetValue && ms.currentValue && (
                      <div style={{ marginTop: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{ms.currentValue.toLocaleString()} / {ms.targetValue.toLocaleString()}</span>
                        </div>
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
        </div>
      )}
    </div>
  )
}
