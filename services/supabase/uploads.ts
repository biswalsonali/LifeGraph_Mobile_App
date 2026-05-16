import { supabase } from '../../lib/supabase'

export const uploadProofImage = async (file: any, userId: string, fileName: string) => {
  const fileExt = fileName.split('.').pop()
  const filePath = `${userId}/${Date.now()}.${fileExt}`
  const { data, error } = await supabase.storage
    .from('proofs')
    .upload(filePath, file)
  if (error) throw error
  const { data: { publicUrl } } = supabase.storage
    .from('proofs')
    .getPublicUrl(filePath)
  return publicUrl
}

export const uploadProofFile = async (file: any, userId: string, fileName: string) => {
  const filePath = `${userId}/files/${Date.now()}-${fileName}`
  const { data, error } = await supabase.storage
    .from('proofs')
    .upload(filePath, file)
  if (error) throw error
  const { data: { publicUrl } } = supabase.storage
    .from('proofs')
    .getPublicUrl(filePath)
  return publicUrl
}