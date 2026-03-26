// All date utilities use MM-DD format for recurring yearly birthdays

function parseMD(birthDate: string): { month: number; day: number } {
  const [m, d] = birthDate.split('-').map(Number)
  return { month: m, day: d }
}

export function getDaysUntilBirthday(birthDate: string): number {
  const today = new Date()
  const { month, day } = parseMD(birthDate)
  const next = new Date(today.getFullYear(), month - 1, day)
  if (next < today) {
    next.setFullYear(today.getFullYear() + 1)
  }
  const diff = Math.round((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  return diff
}

export function isBirthdayToday(birthDate: string): boolean {
  const today = new Date()
  const { month, day } = parseMD(birthDate)
  return today.getMonth() + 1 === month && today.getDate() === day
}

export function isBirthdayThisWeek(birthDate: string): boolean {
  return getDaysUntilBirthday(birthDate) <= 7
}

export function formatBirthday(birthDate: string, birthYear: number): string {
  const { month, day } = parseMD(birthDate)
  const date = new Date(birthYear, month - 1, day)
  const age = new Date().getFullYear() - birthYear
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + ` (Age ${age})`
}

export function getAgeOnNextBirthday(birthDate: string, birthYear: number): number {
  const { month } = parseMD(birthDate)
  const today = new Date()
  const thisYear = today.getFullYear()
  const nextBirthdayYear = today.getMonth() + 1 > month ? thisYear + 1 : thisYear
  return nextBirthdayYear - birthYear
}

export function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
