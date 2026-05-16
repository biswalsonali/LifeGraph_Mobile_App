import { router } from 'expo-router'
import { Text, TouchableOpacity, View } from 'react-native'
import { useAuth } from '../../hooks/use-auth'
import { signOut } from '../../services/supabase/auth'

export default function Profile() {
  const { user, loading } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    router.replace('/(auth)/login')
  }

  if (loading) return <Text>Loading...</Text>

  if (!user) return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18 }}>Guest mode</Text>
      <Text>Authentication is disabled for now.</Text>
    </View>
  )

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18 }}>Email: {user.email}</Text>
      <Text>Profile page - Add more user details here</Text>
      <TouchableOpacity onPress={handleSignOut} style={{ backgroundColor: 'red', padding: 16, marginTop: 16 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  )
}