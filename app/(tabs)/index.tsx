import { router } from 'expo-router'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { AchievementCard } from '../../components/achievements/achievement-card'
import { Loading } from '../../components/common/loading'
import { useAchievements } from '../../hooks/use-achievements'
import { useAuth } from '../../hooks/use-auth'

export default function Home() {
  const { user, loading } = useAuth()
  const { achievements, loading: achievementsLoading, error, refetch } = useAchievements(user?.id || null)

  if (loading || achievementsLoading) return <Loading />

  if (error) return <Text>Error: {error}</Text>

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity
        onPress={() => router.push('/achievements/create')}
        style={{ padding: 16, backgroundColor: 'green', margin: 16, borderRadius: 8 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Create Achievement</Text>
      </TouchableOpacity>
      <FlatList
        data={achievements}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AchievementCard
            achievement={item}
            onPress={() => router.push(`/achievements/${item.id}`)}
            onEdit={() => router.push(`/achievements/${item.id}/edit`)}
            onDelete={async () => {
              alert('Delete not implemented yet')
            }}
          />
        )}
        onRefresh={refetch}
        refreshing={achievementsLoading}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  )
}

