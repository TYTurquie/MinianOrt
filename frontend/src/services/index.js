import apiClient from './api'

export const authService = {
  login: (email, password) =>
    apiClient.post('/auth/login', { email, password }),

  me: () =>
    apiClient.get('/auth/me'),

  createAdmin: (adminData) =>
    apiClient.post('/auth/admin', adminData),

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('admin')
  }
}

export const bannerService = {
  getAll: () =>
    apiClient.get('/banners'),

  getById: (id) =>
    apiClient.get(`/banners/${id}`),

  create: (data) => {
    const formData = new FormData()
    Object.keys(data).forEach(key => {
      formData.append(key, data[key])
    })
    return apiClient.post('/banners', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  update: (id, data) => {
    const formData = new FormData()
    Object.keys(data).forEach(key => {
      formData.append(key, data[key])
    })
    return apiClient.put(`/banners/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  delete: (id) =>
    apiClient.delete(`/banners/${id}`)
}

export const videoService = {
  getAll: () =>
    apiClient.get('/videos'),

  getById: (id) =>
    apiClient.get(`/videos/${id}`),

  create: (data) =>
    apiClient.post('/videos', data),

  update: (id, data) =>
    apiClient.put(`/videos/${id}`, data),

  delete: (id) =>
    apiClient.delete(`/videos/${id}`)
}

export const newsService = {
  getAll: () =>
    apiClient.get('/news'),

  getFeatured: () =>
    apiClient.get('/news/featured'),

  getById: (id) =>
    apiClient.get(`/news/${id}`),

  create: (data) => {
    const formData = new FormData()
    Object.keys(data).forEach(key => {
      formData.append(key, data[key])
    })
    return apiClient.post('/news', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  update: (id, data) => {
    const formData = new FormData()
    Object.keys(data).forEach(key => {
      formData.append(key, data[key])
    })
    return apiClient.put(`/news/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  delete: (id) =>
    apiClient.delete(`/news/${id}`)
}

export const hebcalService = {
  getCalendar: () =>
    apiClient.get('/hebcal/calendar'),

  getConfig: () =>
    apiClient.get('/hebcal/config'),

  updateConfig: (config) =>
    apiClient.put('/hebcal/config', config)
}
