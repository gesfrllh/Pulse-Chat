import { api } from '~/api/index'
import type { User } from '~/types/auth'
import type { UpdateProfilePayload } from '~/types/user'

interface ProfileResponse {

}

interface ProfilePayload {
  displayName: string,
  bio: string,
  mood: string,
  avatarUrl: string
}


export const profileApi = {
  getProfile: () =>
    api.get<ProfileResponse[]>('/profiles/me'),

  getUserByPin: (pin: string) =>
    api.get<ProfileResponse>(`/users/${pin}`),

  updateProfile: (payload: ProfilePayload) =>
    api.put<ProfileResponse>('/users/profile', payload),
}
