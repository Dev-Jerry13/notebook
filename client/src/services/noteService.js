const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/notes';

async function request(endpoint = '', options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Request failed');
  }

  if (response.status === 204) return null;
  return response.json();
}

export const noteService = {
  getNotes: () => request(),
  createNote: (payload) => request('', { method: 'POST', body: JSON.stringify(payload) }),
  updateNote: (id, payload) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteNote: (id) => request(`/${id}`, { method: 'DELETE' })
};
