import React from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { signIn } from '../services/supabase/auth'
import { LoginData } from '../types'

interface LoginFormProps {
  onSuccess: () => void
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const { control, handleSubmit, formState: { errors } } = useForm<LoginData>()

  const onSubmit = async (data: LoginData) => {
    try {
      await signIn(data.email, data.password)
      onSuccess()
    } catch (error) {
      alert('Login failed: ' + (error as Error).message)
    }
  }

  return (
    <View style={{ padding: 16 }}>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Email"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            keyboardType="email-address"
            style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
          />
        )}
        name="email"
      />
      {errors.email && <Text style={{ color: 'red' }}>Email is required</Text>}
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Password"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            secureTextEntry
            style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
          />
        )}
        name="password"
      />
      {errors.password && <Text style={{ color: 'red' }}>Password is required</Text>}
      <TouchableOpacity onPress={handleSubmit(onSubmit)} style={{ backgroundColor: 'blue', padding: 16 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Login</Text>
      </TouchableOpacity>
    </View>
  )
}