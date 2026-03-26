import { create } from 'zustand'
import { players as allPlayers, teams as allTeams } from '../data'
import { getDaysUntilBirthday } from '../utils/dateUtils'
import type { Notification } from '../types'

interface FavoritesState {
  favoritePlayers: string[]
  favoriteTeams: string[]
  notifications: Notification[]
  addFavoritePlayer: (id: string) => void
  removeFavoritePlayer: (id: string) => void
  toggleFavoritePlayer: (id: string) => void
  addFavoriteTeam: (id: string) => void
  removeFavoriteTeam: (id: string) => void
  toggleFavoriteTeam: (id: string) => void
  markNotificationRead: (id: string) => void
  markAllRead: () => void
  generateNotifications: () => void
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoritePlayers: ['luka-doncic', 'lebron-james', 'stephen-curry'],
  favoriteTeams: ['lakers', 'mavericks', 'celtics'],
  notifications: [],

  addFavoritePlayer: (id) =>
    set((s) => ({ favoritePlayers: s.favoritePlayers.includes(id) ? s.favoritePlayers : [...s.favoritePlayers, id] })),

  removeFavoritePlayer: (id) =>
    set((s) => ({ favoritePlayers: s.favoritePlayers.filter((p) => p !== id) })),

  toggleFavoritePlayer: (id) => {
    const { favoritePlayers, addFavoritePlayer, removeFavoritePlayer } = get()
    favoritePlayers.includes(id) ? removeFavoritePlayer(id) : addFavoritePlayer(id)
  },

  addFavoriteTeam: (id) =>
    set((s) => ({ favoriteTeams: s.favoriteTeams.includes(id) ? s.favoriteTeams : [...s.favoriteTeams, id] })),

  removeFavoriteTeam: (id) =>
    set((s) => ({ favoriteTeams: s.favoriteTeams.filter((t) => t !== id) })),

  toggleFavoriteTeam: (id) => {
    const { favoriteTeams, addFavoriteTeam, removeFavoriteTeam } = get()
    favoriteTeams.includes(id) ? removeFavoriteTeam(id) : addFavoriteTeam(id)
  },

  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    })),

  markAllRead: () =>
    set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, isRead: true })) })),

  generateNotifications: () => {
    const { favoritePlayers, favoriteTeams } = get()
    const notifs: Notification[] = []
    const now = new Date()

    // Helper to make a timestamp in the past
    const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600_000)

    // Player notifications
    for (const pid of favoritePlayers) {
      const player = allPlayers.find((p) => p.id === pid)
      if (!player) continue

      const days = getDaysUntilBirthday(player.birthDate)

      // Birthday within 3 days
      if (days <= 3) {
        const label = days === 0 ? 'TODAY! 🎉' : `in ${days} day${days > 1 ? 's' : ''}`
        notifs.push({
          id: `bday-${pid}`,
          type: 'birthday',
          entityId: pid,
          entityType: 'player',
          entityName: player.name,
          title: days === 0 ? `Happy Birthday, ${player.name}!` : `${player.name}'s Birthday ${label}`,
          body:
            days === 0
              ? `${player.name} turns ${new Date().getFullYear() - player.birthYear} today! 🎂`
              : `${player.name} turns ${new Date().getFullYear() - player.birthYear} on ${label.replace('in ', 'in ')}. Don't miss it!`,
          importance: 'high',
          timestamp: hoursAgo(1),
          isRead: false,
          photo: player.photo,
        })
      }

      // Milestone notifications
      for (const ms of player.milestones) {
        if (ms.isCompleted) continue
        if (ms.targetValue && ms.currentValue) {
          const gap = ms.targetValue - ms.currentValue
          const pct = ms.currentValue / ms.targetValue
          if (pct >= 0.95 || gap <= 500) {
            notifs.push({
              id: `ms-${ms.id}`,
              type: 'milestone',
              entityId: pid,
              entityType: 'player',
              entityName: player.name,
              title: `${player.name} closing in on: ${ms.title}`,
              body: ms.description,
              importance: ms.importance,
              timestamp: hoursAgo(3),
              isRead: false,
              photo: player.photo,
            })
          }
        }
      }

      // Special Luka triple-double notification
      if (pid === 'luka-doncic') {
        notifs.push({
          id: 'luka-td-alert',
          type: 'record_broken',
          entityId: 'luka-doncic',
          entityType: 'player',
          entityName: 'Luka Dončić',
          title: 'Luka approaching 100 Career Triple-Doubles! 🔥',
          body: 'Only 3 triple-doubles away from the exclusive 100-TD club. One big night could do it!',
          importance: 'legendary',
          timestamp: hoursAgo(0.5),
          isRead: false,
          photo: '🇸🇮',
        })
      }

      // LeBron all-time points
      if (pid === 'lebron-james') {
        notifs.push({
          id: 'lebron-45k-chase',
          type: 'milestone',
          entityId: 'lebron-james',
          entityType: 'player',
          entityName: 'LeBron James',
          title: 'LeBron chasing 45,000 career points',
          body: 'The King has 42,380 points and is marching toward 45K — a number no one imagined possible.',
          importance: 'legendary',
          timestamp: hoursAgo(5),
          isRead: false,
          photo: '👑',
        })
      }

      // Curry 4000 threes
      if (pid === 'stephen-curry') {
        notifs.push({
          id: 'curry-4k-three',
          type: 'milestone',
          entityId: 'stephen-curry',
          entityType: 'player',
          entityName: 'Stephen Curry',
          title: 'Curry closing in on 4,000 three-pointers!',
          body: 'Chef Curry has hit 3,912 three-pointers. The 4,000 mark is tantalizingly close.',
          importance: 'legendary',
          timestamp: hoursAgo(8),
          isRead: false,
          photo: '🍛',
        })
      }
    }

    // Team notifications
    for (const tid of favoriteTeams) {
      const team = allTeams.find((t) => t.id === tid)
      if (!team) continue

      // Win streak notifications
      if (team.currentWinStreak >= 10) {
        notifs.push({
          id: `streak-${tid}`,
          type: 'win_streak',
          entityId: tid,
          entityType: 'team',
          entityName: `${team.city} ${team.name}`,
          title: `🔥🔥 ${team.city} ${team.name} on ${team.currentWinStreak}-game win streak!`,
          body: `The ${team.name} are absolutely DOMINANT — ${team.currentWinStreak} straight wins! They're ${team.record.wins}-${team.record.losses} on the season.`,
          importance: 'high',
          timestamp: hoursAgo(2),
          isRead: false,
          photo: team.logo,
        })
      } else if (team.currentWinStreak >= 5) {
        notifs.push({
          id: `streak-${tid}`,
          type: 'win_streak',
          entityId: tid,
          entityType: 'team',
          entityName: `${team.city} ${team.name}`,
          title: `🔥 ${team.city} ${team.name} rolling — ${team.currentWinStreak}-game streak`,
          body: `The ${team.name} are on a hot ${team.currentWinStreak}-game winning streak.`,
          importance: 'medium',
          timestamp: hoursAgo(4),
          isRead: false,
          photo: team.logo,
        })
      }

      // Org member birthdays
      for (const member of team.orgMembers) {
        const memberDays = getDaysUntilBirthday(member.birthDate)
        if (memberDays <= 3) {
          const label = memberDays === 0 ? 'today' : `in ${memberDays} day${memberDays > 1 ? 's' : ''}`
          notifs.push({
            id: `org-bday-${member.id}`,
            type: 'org_birthday',
            entityId: tid,
            entityType: 'team',
            entityName: `${team.city} ${team.name}`,
            title: `${member.name}'s Birthday ${label === 'today' ? '🎂 Today!' : `in ${memberDays} days`}`,
            body: `${member.role} ${member.name} of the ${team.name} ${memberDays === 0 ? 'celebrates their birthday today' : `has a birthday coming up ${label}`}!`,
            importance: memberDays === 0 ? 'high' : 'medium',
            timestamp: hoursAgo(6),
            isRead: memberDays > 1,
            photo: member.photo,
          })
        }
      }

      // Team milestones
      for (const ms of team.milestones) {
        if (!ms.isCompleted) {
          notifs.push({
            id: `team-ms-${ms.id}`,
            type: 'milestone',
            entityId: tid,
            entityType: 'team',
            entityName: `${team.city} ${team.name}`,
            title: `${team.city} ${team.name}: ${ms.title}`,
            body: ms.description,
            importance: ms.importance,
            timestamp: hoursAgo(10),
            isRead: ms.importance === 'low',
            photo: team.logo,
          })
        }
      }
    }

    // Sort: legendary first, then by time
    notifs.sort((a, b) => {
      const importanceOrder = { legendary: 0, high: 1, medium: 2, low: 3 }
      const iDiff = importanceOrder[a.importance] - importanceOrder[b.importance]
      if (iDiff !== 0) return iDiff
      return b.timestamp.getTime() - a.timestamp.getTime()
    })

    set({ notifications: notifs })
  },
}))
