import { api } from '~/api/index'
import type { User } from '~/types/auth'
import type { UpdateProfilePayload } from '~/types/user'

export const userApi = {
  getUsers: () =>
    api.get<User[]>('/users'),

  getUserById: (id: string) =>
    api.get<User>(`/users/${id}`),

  updateProfile: (payload: UpdateProfilePayload) =>
    api.put<User>('/users/profile', payload),
}
