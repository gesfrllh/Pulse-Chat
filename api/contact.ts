import { api } from ".";
import type { User, ConnectionRequest, ContactResponse } from '~/types';

export const contactApi = {
  getConnections: () =>
    api.get<ContactResponse[]>('/connections'),

  getRequests: () =>
    api.get<ContactResponse[]>('/connections/requests'),

  sendRequest: (pin: string) =>
    api.post<ConnectionRequest>('/connections/request', { pin }),

  acceptRequest: (requestId: string) =>
    api.post<void>(`/connections/request/${requestId}/accept`),

  rejectRequest: (requestId: string) =>
    api.post<void>(`/connections/request/${requestId}/reject`),
}