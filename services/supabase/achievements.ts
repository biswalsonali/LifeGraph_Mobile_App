import { supabase } from '../../lib/supabase'
import { Achievement, CreateAchievementData } from '../../types'

const mapAchievement = (row: any): Achievement => ({
  ...row,
  isPublic: row.visibility === 'public',
  userId: row.user_id,
  createdAt: row.created_at,
  proofImages: row.proof_url ? [row.proof_url] : [],
  proofFiles: [],
})

export const getAchievements = async (userId: string) => {
  if (!userId) throw new Error('User is not logged in')

  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  console.log('GET ACHIEVEMENTS DATA:', data)
  console.log('GET ACHIEVEMENTS ERROR:', error)

  if (error) throw new Error(error.message)
  return (data ?? []).map(mapAchievement)
}

export const getPublicAchievements = async (userId: string) => {
  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .eq('user_id', userId)
    .eq('visibility', 'public')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return (data ?? []).map(mapAchievement)
}

export const createAchievement = async (achievement: CreateAchievementData, userId: string | null) => {
  if (!userId) throw new Error('You must be logged in to create an achievement')

  const isPublic = achievement.isPublic ?? true

  const { data, error } = await supabase
    .from('achievements')
    .insert({
      user_id: userId,
      title: achievement.title?.trim(),
      description: achievement.description?.trim() || null,
      type: achievement.type || 'general',
      date: achievement.date || new Date().toISOString().slice(0, 10),
      visibility: isPublic ? 'public' : 'private',
      proof_url: achievement.proof_url || achievement.proofImages?.[0] || null,
      proof_visibility: achievement.proof_visibility || (isPublic ? 'public' : 'private'),
    })
    .select('*')
    .single()

  console.log('CREATE ACHIEVEMENT DATA:', data)
  console.log('CREATE ACHIEVEMENT ERROR:', error)

  if (error) throw new Error(error.message)
  return mapAchievement(data)
}

export const updateAchievement = async (id: string, updates: Partial<CreateAchievementData>) => {
  const updateData: Record<string, unknown> = {}

  if (updates.title !== undefined) updateData.title = updates.title.trim()
  if (updates.description !== undefined) updateData.description = updates.description?.trim() || null
  if (updates.type !== undefined) updateData.type = updates.type || 'general'
  if (updates.date !== undefined) updateData.date = updates.date
  if (updates.isPublic !== undefined) {
    updateData.visibility = updates.isPublic ? 'public' : 'private'
    updateData.proof_visibility = updates.isPublic ? 'public' : 'private'
  }
  if (updates.proof_url !== undefined) updateData.proof_url = updates.proof_url

  const { data, error } = await supabase
    .from('achievements')
    .update(updateData)
    .eq('id', id)
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  return mapAchievement(data)
}

export const deleteAchievement = async (id: string) => {
  const { error } = await supabase
    .from('achievements')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}
