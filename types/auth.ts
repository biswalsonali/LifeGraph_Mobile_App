export interface AuthState {
  user: User | null
  loading: boolean
}

export interface LoginData {
  email: string
  password: string
}

export interface SignupData {
  email: string
  password: string
  name?: string
}