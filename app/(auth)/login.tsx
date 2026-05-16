import { LoginForm } from '../../forms/login-form'
import { router } from 'expo-router'
import { View, Text, TouchableOpacity } from 'react-native'

export default function Login() {
  const handleSuccess = () => {
    router.replace('/')
  }

  return (
    <View style={{ flex: 1 }}>
      <LoginForm onSuccess={handleSuccess} />
      <View style={{ padding: 16, alignItems: 'center' }}>
        <Text style={{ marginBottom: 8 }}>Don’t have an account?</Text>
        <TouchableOpacity
          onPress={() => router.push('/(auth)/signup')}
          style={{ padding: 12, backgroundColor: '#007AFF', borderRadius: 8 }}
        >
          <Text style={{ color: 'white', fontWeight: '600' }}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}