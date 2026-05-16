export type AchievementVisibility = 'public' | 'private'

export interface Achievement {
  id: string
  user_id: string
  title: string
  type: string | null
  description: string | null
  date: string | null
  visibility: AchievementVisibility
  proof_url: string | null
  proof_visibility: AchievementVisibility
  created_at: string

  // Backward-compatible optional fields used by some UI components.
  proofImages?: string[]
  proofFiles?: string[]
  isPublic?: boolean
  createdAt?: string
  updatedAt?: string
  userId?: string
}

export interface CreateAchievementData {
  title: string
  description?: string
  type?: string
  date?: string
  isPublic?: boolean
  proof_url?: string | null
  proof_visibility?: AchievementVisibility
  proofImages?: string[]
  proofFiles?: string[]
}
