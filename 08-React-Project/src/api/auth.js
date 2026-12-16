import { api } from './client';

export async function login({ username, password }) {
  const response = await api.post('/user/login', {
    username,
    password,
    expiresInMins: 30,
  });
  return response.data;
}
