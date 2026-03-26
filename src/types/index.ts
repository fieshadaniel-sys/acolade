export type AcoladeType =
  | 'birthday'
  | 'record_broken'
  | 'milestone'
  | 'win_streak'
  | 'org_birthday'
  | 'anniversary'

export interface Player {
  id: string
  name: string
  team: string
  teamId: string
  position: string
  number: number
  birthDate: string // MM-DD format for recurring yearly
  birthYear: number
  photo: string // emoji placeholder
  nationality: string
  stats: {
    pointsPerGame: number
    assistsPerGame: number
    reboundsPerGame: number
    careerPoints: number
    tripleDoubles: number
    championships: number
  }
  milestones: Milestone[]
  accolades: string[]
}

export interface OrgMember {
  id: string
  name: string
  role: string
  birthDate: string // MM-DD
  birthYear: number
  photo: string
}

export interface Team {
  id: string
  name: string
  city: string
  abbreviation: string
  conference: 'East' | 'West'
  division: string
  founded: number
  logo: string // emoji placeholder
  primaryColor: string
  currentWinStreak: number
  currentLossStreak: number
  record: { wins: number; losses: number }
  championships: number
  lastChampionship: number | null
  orgMembers: OrgMember[]
  milestones: Milestone[]
}

export interface Milestone {
  id: string
  type: AcoladeType
  title: string
  description: string
  targetValue?: number
  currentValue?: number
  date?: string // MM-DD for birthday/anniversary type
  isCompleted: boolean
  importance: 'low' | 'medium' | 'high' | 'legendary'
}

export interface Notification {
  id: string
  type: AcoladeType
  entityId: string
  entityType: 'player' | 'team'
  entityName: string
  title: string
  body: string
  importance: 'low' | 'medium' | 'high' | 'legendary'
  timestamp: Date
  isRead: boolean
  photo: string
}
