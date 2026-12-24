const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
let authToken = localStorage.getItem('study_token') || '';
export function setAuthToken(token) { authToken = token || ''; }

export async function apiRequest(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
  return data;
}
