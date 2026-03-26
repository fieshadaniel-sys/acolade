import React, { useState, useMemo } from 'react'
import { Search, LayoutGrid, List } from 'lucide-react'
import { teams } from '../data'
import { TeamCard } from '../components/TeamCard'
import { useFavoritesStore } from '../store/favoritesStore'

type FilterMode = 'all' | 'favorites' | 'east' | 'west' | 'hot'

export const TeamsScreen: React.FC = () => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterMode>('all')
  const [gridView, setGridView] = useState(false)
  const favoriteTeams = useFavoritesStore((s) => s.favoriteTeams)

  const filtered = useMemo(() => {
    let list = [...teams]

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q) ||
          t.abbreviation.toLowerCase().includes(q)
      )
    }

    if (filter === 'favorites') list = list.filter((t) => favoriteTeams.includes(t.id))
    else if (filter === 'east') list = list.filter((t) => t.conference === 'East')
    else if (filter === 'west') list = list.filter((t) => t.conference === 'West')
    else if (filter === 'hot') list = list.filter((t) => t.currentWinStreak >= 5)

    return list
  }, [search, filter, favoriteTeams])

  const filterOptions: { id: FilterMode; label: string }[] = [
    { id: 'all', label: 'All Teams' },
    { id: 'favorites', label: '⭐ Favorites' },
    { id: 'east', label: '🔵 East' },
    { id: 'west', label: '🟠 West' },
    { id: 'hot', label: '🔥 Hot Streak' },
  ]

  return (
    <div className="screen-content animate-fade-in">
      {/* Header */}
      <div className="screen-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <h1 style={{ fontSize: 22, fontWeight: 900 }}>Teams</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{filtered.length} teams</span>
            <button
              onClick={() => setGridView(!gridView)}
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-muted)',
              }}
            >
              {gridView ? <List size={15} /> : <LayoutGrid size={15} />}
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="search-bar">
          <Search size={16} color="var(--color-text-muted)" />
          <input
            placeholder="Search teams..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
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

      {/* Team list/grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h2 className="empty-state-title">No teams found</h2>
          <p className="empty-state-body">Try adjusting your search or filters.</p>
        </div>
      ) : gridView ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            padding: '8px 16px 16px',
          }}
        >
          {filtered.map((team) => (
            <TeamCard key={team.id} team={team} compact />
          ))}
        </div>
      ) : (
        <div style={{ paddingTop: 4 }}>
          {filtered.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      )}
    </div>
  )
}
