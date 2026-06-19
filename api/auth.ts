import { api } from '~/api/index'
import type { ApiUser, LoginPayload, LoginResponse, RegisterPayload, RegisterResponse } from '~/types/types_claude'

const mockUsers = [
  { username: 'ady', password: '123', displayName: 'Ady' },
  { username: 'rudi', password: '123', displayName: 'Rudi' },
  { username: 'siti', password: '123', displayName: 'Siti' },
  { username: 'budi', password: '123', displayName: 'Budi' },
]

function generateId(): string {
  return Math.random().toString(36).substring(2, 10)
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

export const authApi = {
  login: (payload: LoginPayload) => api.post<LoginResponse>('/auth/login', payload),

  register: (payload: RegisterPayload) =>
    api.post<RegisterResponse>('/auth/register', payload),

  logout: () =>
    api.post<void>('/auth/logout'),

  getProfile: () =>
    api.get<ApiUser>('/auth/profile'),
}
