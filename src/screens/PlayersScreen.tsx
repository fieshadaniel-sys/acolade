import React, { useState, useMemo } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { players } from '../data'
import { PlayerCard } from '../components/PlayerCard'
import { useFavoritesStore } from '../store/favoritesStore'
import { getDaysUntilBirthday } from '../utils/dateUtils'

type FilterMode = 'all' | 'favorites' | 'birthday' | 'milestone'
type SortMode = 'name' | 'ppg' | 'birthday' | 'milestone'

export const PlayersScreen: React.FC = () => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterMode>('all')
  const [sort, setSort] = useState<SortMode>('name')
  const favoritePlayers = useFavoritesStore((s) => s.favoritePlayers)

  const filtered = useMemo(() => {
    let list = [...players]

    // Search
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.team.toLowerCase().includes(q) ||
          p.position.toLowerCase().includes(q)
      )
    }

    // Filter
    if (filter === 'favorites') {
      list = list.filter((p) => favoritePlayers.includes(p.id))
    } else if (filter === 'birthday') {
      list = list.filter((p) => getDaysUntilBirthday(p.birthDate) <= 14)
    } else if (filter === 'milestone') {
      list = list.filter((p) =>
        p.milestones.some(
          (m) =>
            !m.isCompleted &&
            m.targetValue &&
            m.currentValue &&
            m.currentValue / m.targetValue >= 0.9
        )
      )
    }

    // Sort
    list.sort((a, b) => {
      if (sort === 'ppg') return b.stats.pointsPerGame - a.stats.pointsPerGame
      if (sort === 'birthday') return getDaysUntilBirthday(a.birthDate) - getDaysUntilBirthday(b.birthDate)
      if (sort === 'milestone') {
        const aMil = a.milestones.find((m) => !m.isCompleted && m.targetValue && m.currentValue)
        const bMil = b.milestones.find((m) => !m.isCompleted && m.targetValue && m.currentValue)
        const aP = aMil ? (aMil.currentValue ?? 0) / (aMil.targetValue ?? 1) : 0
        const bP = bMil ? (bMil.currentValue ?? 0) / (bMil.targetValue ?? 1) : 0
        return bP - aP
      }
      return a.name.localeCompare(b.name)
    })

    return list
  }, [search, filter, sort, favoritePlayers])

  const filterOptions: { id: FilterMode; label: string }[] = [
    { id: 'all', label: 'All Players' },
    { id: 'favorites', label: '⭐ Favorites' },
    { id: 'birthday', label: '🎂 Birthdays' },
    { id: 'milestone', label: '🏆 Record Chase' },
  ]

  return (
    <div className="screen-content animate-fade-in">
      {/* Header */}
      <div className="screen-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <h1 style={{ fontSize: 22, fontWeight: 900 }}>Players</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{filtered.length} players</span>
            <SlidersHorizontal size={16} color="var(--color-text-muted)" />
          </div>
        </div>

        {/* Search */}
        <div className="search-bar" style={{ marginBottom: 12 }}>
          <Search size={16} color="var(--color-text-muted)" />
          <input
            placeholder="Search players, teams..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Sort */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)', flexShrink: 0 }}>Sort:</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)} style={{ fontSize: 12 }}>
            <option value="name">Name</option>
            <option value="ppg">PPG</option>
            <option value="birthday">Birthday Soon</option>
            <option value="milestone">Milestone Near</option>
          </select>
        </div>
      </div>

      {/* Filter chips */}
      <div className="filter-chips" style={{ paddingTop: 12 }}>
        {filterOptions.map((f) => (
          <button
            key={f.id}
            className={`filter-chip ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Player list */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h2 className="empty-state-title">No players found</h2>
          <p className="empty-state-body">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div style={{ paddingTop: 4 }}>
          {filtered.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      )}
    </div>
  )
}
