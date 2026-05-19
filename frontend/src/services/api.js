import axios from 'axios';
import { resolveBackendUrl } from '../utils/formatters';

const BASE_URL = resolveBackendUrl();

export const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for auth token (mocked)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nexus_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchAIInsights = async (machineId) => {
  const response = await api.get(`/ai/insights/${machineId}`);
  return response.data;
};

export const sendCopilotPrompt = async (prompt, context) => {
  const response = await api.post(`/ai/copilot`, { prompt, context });
  return response.data;
};
