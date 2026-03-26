import React, { useState, useEffect } from 'react'
import { BottomNav } from './components/BottomNav'
import { HomeScreen } from './screens/HomeScreen'
import { PlayersScreen } from './screens/PlayersScreen'
import { TeamsScreen } from './screens/TeamsScreen'
import { FavoritesScreen } from './screens/FavoritesScreen'
import { useFavoritesStore } from './store/favoritesStore'

type Screen = 'home' | 'players' | 'teams' | 'favorites'

const SplashOverlay: React.FC<{ onDismiss: () => void }> = ({ onDismiss }) => (
  <div className="splash-overlay animate-fade-in">
    <div
      style={{
        width: 88,
        height: 88,
        borderRadius: 28,
        background: 'linear-gradient(135deg, rgba(245,197,24,0.2), rgba(255,170,0,0.1))',
        border: '2px solid rgba(245,197,24,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 44,
        marginBottom: 8,
        boxShadow: '0 0 40px rgba(245,197,24,0.2)',
      }}
    >
      🏆
    </div>

    <h1
      style={{
        fontSize: 42,
        fontWeight: 900,
        letterSpacing: '-1px',
        fontStyle: 'italic',
        textTransform: 'uppercase',
        background: 'linear-gradient(135deg, #f5c518, #ffdd57, #f5c518)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        lineHeight: 1,
        marginBottom: 4,
      }}
    >
      Acolades
    </h1>

    <p
      style={{
        fontSize: 16,
        color: 'var(--color-text-secondary)',
        fontWeight: 500,
        letterSpacing: '0.2px',
        marginBottom: 8,
      }}
    >
      Never miss a moment.
    </p>

    <p
      style={{
        fontSize: 14,
        color: 'var(--color-text-muted)',
        textAlign: 'center',
        maxWidth: 280,
        lineHeight: 1.6,
        marginBottom: 32,
      }}
    >
      Track NBA player milestones, birthdays, win streaks, and team accolades — all in one place.
    </p>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 32 }}>
      {['🎂 Birthdays', '🏆 Milestones', '🔥 Win Streaks', '⭐ Records'].map((tag) => (
        <span
          key={tag}
          style={{
            padding: '6px 12px',
            background: 'var(--color-card)',
            border: '1px solid var(--color-border)',
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
          }}
        >
          {tag}
        </span>
      ))}
    </div>

    <button
      className="btn-primary"
      onClick={onDismiss}
      style={{ fontSize: 16, padding: '16px 48px' }}
    >
      Get Started
    </button>

    <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 20 }}>
      2025–26 NBA Season
    </p>
  </div>
)

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [showSplash, setShowSplash] = useState(false)
  const generateNotifications = useFavoritesStore((s) => s.generateNotifications)

  useEffect(() => {
    // Show splash on first load
    const seen = localStorage.getItem('acolades-seen')
    if (!seen) {
      setShowSplash(true)
    }
    // Generate notifications
    generateNotifications()
  }, [generateNotifications])

  const handleDismissSplash = () => {
    localStorage.setItem('acolades-seen', '1')
    setShowSplash(false)
  }

  return (
    <div className="app-container">
      {showSplash && <SplashOverlay onDismiss={handleDismissSplash} />}

      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {screen === 'home' && <HomeScreen />}
        {screen === 'players' && <PlayersScreen />}
        {screen === 'teams' && <TeamsScreen />}
        {screen === 'favorites' && <FavoritesScreen />}
      </div>

      <BottomNav current={screen} onChange={setScreen} />
    </div>
  )
}

export default App
