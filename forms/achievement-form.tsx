import React from 'react'
import { View, Text, TextInput, Switch, TouchableOpacity } from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { CreateAchievementData } from '../types'

interface AchievementFormProps {
  onSubmit: (data: CreateAchievementData) => void
  initialData?: Partial<CreateAchievementData>
}

export const AchievementForm: React.FC<AchievementFormProps> = ({ onSubmit, initialData }) => {
  const { control, handleSubmit, formState: { errors } } = useForm<CreateAchievementData>({
    defaultValues: {
      title: '',
      description: '',
      type: 'general',
      date: new Date().toISOString().slice(0, 10),
      isPublic: true,
      ...initialData,
    },
  })

  return (
    <View style={{ padding: 16 }}>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Title"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
          />
        )}
        name="title"
      />
      {errors.title && <Text>Title is required</Text>}

      <Controller
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Description"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            multiline
            style={{ borderWidth: 1, padding: 8, marginBottom: 8, height: 100 }}
          />
        )}
        name="description"
      />

      <Controller
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Type e.g. award, education, project"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
          />
        )}
        name="type"
      />

      <Controller
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Date YYYY-MM-DD"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
          />
        )}
        name="date"
      />

      <Controller
        control={control}
        render={({ field: { onChange, value } }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Text>Public</Text>
            <Switch onValueChange={onChange} value={!!value} />
          </View>
        )}
        name="isPublic"
      />

      <TouchableOpacity onPress={handleSubmit(onSubmit)} style={{ backgroundColor: 'blue', padding: 16 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Submit</Text>
      </TouchableOpacity>
    </View>
  )
}
