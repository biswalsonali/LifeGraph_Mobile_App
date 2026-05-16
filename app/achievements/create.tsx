import { router } from 'expo-router'
import { AchievementForm } from '../../forms/achievement-form'
import { useAuth } from '../../hooks/use-auth'
import { createAchievement } from '../../services/supabase/achievements'

export default function CreateAchievement() {
  const { user } = useAuth()

  const handleSubmit = async (data: any) => {
    try {
      await createAchievement(data, user?.id ?? null)
      router.back()
    } catch (error) {
      alert('Failed to create achievement: ' + (error as Error).message)
    }
  }

  return <AchievementForm onSubmit={handleSubmit} />
}