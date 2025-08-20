// API Service for LinguaConnect
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
};

// Language API
export const languageAPI = {
  // Get all languages with statistics
  getAll: async () => {
    const response = await fetch(`${API_BASE}/languages`);
    return handleResponse(response);
  },

  // Get popular languages
  getPopular: async () => {
    const response = await fetch(`${API_BASE}/languages/popular`);
    return handleResponse(response);
  }
};

// Room API
export const roomAPI = {
  // Get all rooms with filtering
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    
    // Add filters to query params
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });

    const response = await fetch(`${API_BASE}/rooms?${params.toString()}`);
    return handleResponse(response);
  },

  // Create a new room
  create: async (roomData, hostUsername) => {
    const params = new URLSearchParams({ host_username: hostUsername });
    const response = await fetch(`${API_BASE}/rooms?${params.toString()}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(roomData)
    });
    return handleResponse(response);
  },

  // Join a room
  join: async (roomId, username) => {
    const params = new URLSearchParams({ username });
    const response = await fetch(`${API_BASE}/rooms/${roomId}/join?${params.toString()}`, {
      method: 'POST',
    });
    return handleResponse(response);
  },

  // Leave a room
  leave: async (roomId, username) => {
    const params = new URLSearchParams({ username });
    const response = await fetch(`${API_BASE}/rooms/${roomId}/leave?${params.toString()}`, {
      method: 'POST',
    });
    return handleResponse(response);
  }
};

// User API
export const userAPI = {
  // Get all users
  getAll: async (limit = 50) => {
    const response = await fetch(`${API_BASE}/users?limit=${limit}`);
    return handleResponse(response);
  },

  // Create a new user
  create: async (userData) => {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    return handleResponse(response);
  }
};

// Health check
export const healthAPI = {
  check: async () => {
    const response = await fetch(`${API_BASE}/health`);
    return handleResponse(response);
  }
};