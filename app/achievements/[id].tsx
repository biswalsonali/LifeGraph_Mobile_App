import { useLocalSearchParams } from 'expo-router'
import { useAchievements } from '../../hooks/use-achievements'
import { AchievementCard } from '../../components/achievements/achievement-card'
import { Text } from 'react-native'
import { useAuth } from '../../hooks/use-auth'

export default function AchievementDetail() {
  const { id } = useLocalSearchParams()
  const { user } = useAuth()
  const { achievements } = useAchievements(user?.id ?? null)

  const achievement = achievements.find(a => a.id === id as string)

  if (!achievement) return <Text>Achievement not found</Text>

  return <AchievementCard achievement={achievement} />
}
