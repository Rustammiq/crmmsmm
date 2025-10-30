const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

async function fetchApi(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new ApiError(error.error || 'API request failed', response.status);
    }
    
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Network error', 0);
  }
}

// Klanten API
export const klantenAPI = {
  getAll: () => fetchApi('/klanten'),
  getById: (id) => fetchApi(`/klanten/${id}`),
  create: (data) => fetchApi('/klanten', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchApi(`/klanten/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchApi(`/klanten/${id}`, { method: 'DELETE' }),
};

// Leads API
export const leadsAPI = {
  getAll: () => fetchApi('/leads'),
  getById: (id) => fetchApi(`/leads/${id}`),
  create: (data) => fetchApi('/leads', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchApi(`/leads/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchApi(`/leads/${id}`, { method: 'DELETE' }),
};

// Opportunities API
export const opportunitiesAPI = {
  getAll: () => fetchApi('/opportunities'),
  getById: (id) => fetchApi(`/opportunities/${id}`),
  create: (data) => fetchApi('/opportunities', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchApi(`/opportunities/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchApi(`/opportunities/${id}`, { method: 'DELETE' }),
};

// Facturen API
export const facturenAPI = {
  getAll: () => fetchApi('/facturen'),
  getById: (id) => fetchApi(`/facturen/${id}`),
  create: (data) => fetchApi('/facturen', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchApi(`/facturen/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchApi(`/facturen/${id}`, { method: 'DELETE' }),
};

// Contracten API
export const contractenAPI = {
  getAll: () => fetchApi('/contracten'),
  getById: (id) => fetchApi(`/contracten/${id}`),
  create: (data) => fetchApi('/contracten', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchApi(`/contracten/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchApi(`/contracten/${id}`, { method: 'DELETE' }),
};

// Producten API
export const productenAPI = {
  getAll: () => fetchApi('/producten'),
  getById: (id) => fetchApi(`/producten/${id}`),
  create: (data) => fetchApi('/producten', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchApi(`/producten/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchApi(`/producten/${id}`, { method: 'DELETE' }),
};

// AI Agents API
export const aiAgentsAPI = {
  getAll: () => fetchApi('/ai-agents'),
  getById: (id) => fetchApi(`/ai-agents/${id}`),
  create: (data) => fetchApi('/ai-agents', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchApi(`/ai-agents/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchApi(`/ai-agents/${id}`, { method: 'DELETE' }),
  chat: (id, message, context) => fetchApi(`/ai-agents/${id}/chat`, { 
    method: 'POST', 
    body: JSON.stringify({ message, context }) 
  }),
  processTask: (id, task, data) => fetchApi(`/ai-agents/${id}/process`, { 
    method: 'POST', 
    body: JSON.stringify({ task, data }) 
  }),
};

export { ApiError };

