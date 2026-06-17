import { api } from ".";
import type { User, ConnectionRequest } from '~/types';

export const contactApi = {
  getConnections: () =>
    api.get<User[]>('/connections'),

  getRequests: () =>
    api.get<User[]>('/connections/requests'),

  sendRequest: (pin: string) =>
    api.post<ConnectionRequest>('/connections/request', { pin }),

  acceptRequest: (requestId: string) =>
    api.post<void>(`/connections/request/${requestId}/accept`),

  rejectRequest: (requestId: string) =>
    api.post<void>(`/connections/request/${requestId}/reject`),
}