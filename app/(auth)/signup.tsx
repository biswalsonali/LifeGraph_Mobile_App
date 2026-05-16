import { SignupForm } from '../../forms/signup-form'
import { router } from 'expo-router'

export default function Signup() {
  const handleSuccess = () => {
    router.replace('/')
  }

  return <SignupForm onSuccess={handleSuccess} />
}