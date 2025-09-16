import axios from 'axios';

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
const GATEWAY = process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:4000';

export const api = {
  predict: async (body: any) => (await axios.post(`${BACKEND}/predict`, body)).data,
  soilHistory: async (farmerId: string) => (await axios.get(`${BACKEND}/soil/${farmerId}`)).data,
  weather: async (lat: number, lon: number) => (await axios.get(`${GATEWAY}/weather`, { params: { lat, lon } })).data,
  market: async (crop: string) => (await axios.get(`${GATEWAY}/market`, { params: { crop } })).data,
  login: async (username: string, password: string) => (await axios.post(`${GATEWAY}/auth/login`, { username, password })).data,
};
