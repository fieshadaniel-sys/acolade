import React from 'react'

interface AcoladesBadgeProps {
  importance: 'low' | 'medium' | 'high' | 'legendary'
  label: string
  size?: 'sm' | 'md'
}

const icons: Record<string, string> = {
  legendary: '🏆',
  high: '🔥',
  medium: '⭐',
  low: '📌',
}

export const AcoladesBadge: React.FC<AcoladesBadgeProps> = ({ importance, label, size = 'sm' }) => {
  return (
    <span className={`badge badge-${importance}`} style={{ fontSize: size === 'md' ? 12 : 11 }}>
      {icons[importance]} {label}
    </span>
  )
}
