// src/lib/api.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = {
  // Auth endpoints
  register: (data: { email: string; password: string; name: string; companyName?: string; role?: string }) =>
    fetch(`${API_URL}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),

  login: (data: { email: string; password: string }) =>
    fetch(`${API_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),

  getProfile: (token: string) =>
    fetch(`${API_URL}/auth/profile`, { headers: { Authorization: `Bearer ${token}` } }),

  // Deal endpoints
  getDeals: (filters?: { category?: string; accessLevel?: string; search?: string }) => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.accessLevel) params.append('accessLevel', filters.accessLevel);
    if (filters?.search) params.append('search', filters.search);
    return fetch(`${API_URL}/deals?${params.toString()}`);
  },

  getDealById: (id: string) =>
    fetch(`${API_URL}/deals/${id}`),

  // Claim endpoints
  claimDeal: (dealId: string, token: string) =>
    fetch(`${API_URL}/claims`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ dealId })
    }),

  getUserClaims: (token: string, status?: string) => {
    const params = status ? `?status=${status}` : '';
    return fetch(`${API_URL}/claims${params}`, { headers: { Authorization: `Bearer ${token}` } });
  },

  getClaimById: (claimId: string, token: string) =>
    fetch(`${API_URL}/claims/${claimId}`, { headers: { Authorization: `Bearer ${token}` } })
};

export const parseResponse = async (response: Response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'API request failed');
  }
  return data;
};
