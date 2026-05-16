import { useEffect, useState } from 'react'
import { getAchievements } from '../services/supabase/achievements'
import { Achievement } from '../types'

export const useAchievements = (userId: string | null) => {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchAchievements = async () => {
    if (!userId) {
      setAchievements([])
      setError(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)
    try {
      const data = await getAchievements(userId)
      setAchievements(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch achievements')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAchievements()
  }, [userId])

  return { achievements, loading, error, refetch: fetchAchievements }
}