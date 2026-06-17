export interface User {
  id: string
  email: string
  googleId: string | null
  createdAt: string
  updatedAt: string
  profile: Profile
}

export interface Profile {
  id: string
  userId: string
  displayName: string
  username: string
  pin: string
  avatarUrl: string | null
  bio: string | null
  mood: string | null
  createdAt: string
  updatedAt: string
}

export interface LoginPayload {
  email?: string
  pin?: string
  password: string
}

export interface LoginResponse {
  user: User
  accessToken: string
  refreshToken: string
}

export interface RegisterPayload {
  email: string
  password: string
  displayName: string
  username: string
}

export interface RegisterResponse {
  user: User
  accessToken: string
  refreshToken: string
}
