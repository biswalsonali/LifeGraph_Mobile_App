import create from 'zustand'
import { User } from '../types'

interface AppState {
  user: User | null
  setUser: (user: User | null) => void
  achievements: any[]
  setAchievements: (achievements: any[]) => void
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  achievements: [],
  setAchievements: (achievements) => set({ achievements }),
}))