import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    Authorization: `Bearer ${token}`,
  };
};

// Auth Services
export const authService = {
  register: (name, email, password, confirmPassword) =>
    axios.post(`${API_URL}/auth/register`, { name, email, password, confirmPassword }),

  login: (email, password) =>
    axios.post(`${API_URL}/auth/login`, { email, password }),

  getMe: () =>
    axios.get(`${API_URL}/auth/me`, { headers: getHeaders() }),
};

// User Services
export const userService = {
  getProfile: () =>
    axios.get(`${API_URL}/users/profile`, { headers: getHeaders() }),

  updateProfile: (name, email) =>
    axios.put(`${API_URL}/users/profile`, { name, email }, { headers: getHeaders() }),

  uploadProfileImage: (file) => {
    const formData = new FormData();
    formData.append('profileImage', file);
    return axios.post(`${API_URL}/users/upload-image`, formData, {
      headers: { ...getHeaders(), 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Idea Services
export const ideaService = {
  createIdea: (title, description, domain, tags) =>
    axios.post(`${API_URL}/ideas`, { title, description, domain, tags }, { headers: getHeaders() }),

  getIdeas: (domain = '', search = '', page = 1, limit = 10, sort = '-createdAt') =>
    axios.get(`${API_URL}/ideas`, {
      params: { domain, search, page, limit, sort },
    }),

  getIdeaById: (id) =>
    axios.get(`${API_URL}/ideas/${id}`),

  getUserIdeas: (userId) =>
    axios.get(`${API_URL}/ideas/user/${userId}`),

  updateIdea: (id, title, description, domain, tags) =>
    axios.put(
      `${API_URL}/ideas/${id}`,
      { title, description, domain, tags },
      { headers: getHeaders() }
    ),

  deleteIdea: (id) =>
    axios.delete(`${API_URL}/ideas/${id}`, { headers: getHeaders() }),

  likeIdea: (id) =>
    axios.put(`${API_URL}/ideas/like/${id}`, {}, { headers: getHeaders() }),

  addComment: (id, text) =>
    axios.post(`${API_URL}/ideas/comment/${id}`, { text }, { headers: getHeaders() }),

  requestCollaboration: (id) =>
    axios.post(`${API_URL}/ideas/collaborate/${id}`, {}, { headers: getHeaders() }),

  respondToCollaboration: (ideaId, requestId, status) =>
    axios.put(
      `${API_URL}/ideas/collaborate/respond/${ideaId}/${requestId}`,
      { status },
      { headers: getHeaders() }
    ),
};

// Admin Services
export const adminService = {
  getAllIdeas: (page = 1, limit = 10, status = '', domain = '') =>
    axios.get(`${API_URL}/admin/ideas`, {
      params: { page, limit, status, domain },
      headers: getHeaders(),
    }),

  approveIdea: (id) =>
    axios.put(`${API_URL}/admin/approve/${id}`, {}, { headers: getHeaders() }),

  rejectIdea: (id) =>
    axios.put(`${API_URL}/admin/reject/${id}`, {}, { headers: getHeaders() }),

  deleteIdea: (id) =>
    axios.delete(`${API_URL}/admin/delete/${id}`, { headers: getHeaders() }),

  getDashboardStats: () =>
    axios.get(`${API_URL}/admin/stats`, { headers: getHeaders() }),
};
