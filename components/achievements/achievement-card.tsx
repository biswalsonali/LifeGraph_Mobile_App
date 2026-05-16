import React from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { Achievement } from '../../types'

interface AchievementCardProps {
  achievement: Achievement
  onPress?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  onPress,
  onEdit,
  onDelete,
}) => {
  const proofImages = achievement.proofImages ?? []

  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 16, borderWidth: 1, margin: 8 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{achievement.title}</Text>
      {!!achievement.description && <Text>{achievement.description}</Text>}
      <Text style={{ marginTop: 4 }}>Visibility: {achievement.visibility ?? (achievement.isPublic ? 'public' : 'private')}</Text>
      {proofImages.length > 0 && (
        <Image source={{ uri: proofImages[0] }} style={{ width: 100, height: 100 }} />
      )}
      <View style={{ flexDirection: 'row', gap: 16, marginTop: 8 }}>
        {onEdit && <TouchableOpacity onPress={onEdit}><Text>Edit</Text></TouchableOpacity>}
        {onDelete && <TouchableOpacity onPress={onDelete}><Text>Delete</Text></TouchableOpacity>}
      </View>
    </TouchableOpacity>
  )
}
