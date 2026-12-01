import api from './index.js';

export const adminApi = {
  login: async (username, password) => {
    const response = await api.post('/admin/login', { username, password });
    return response.data;
  },

  deleteMatch: async (matchId) => {
    // Token is automatically added by the interceptor from localStorage
    const response = await api.delete(`/admin/matches/${matchId}`);
    return response.data;
  }
};

export default adminApi;