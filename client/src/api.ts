import { Task, ApiResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });
  return response.json();
}

export const api = {
  getTasks: () => fetchApi<Task[]>('/tasks'),

  getTask: (id: string) => fetchApi<Task>(`/tasks/${id}`),

  createTask: (data: { title: string; description?: string; priority?: Task['priority'] }) =>
    fetchApi<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateTask: (id: string, data: Partial<Pick<Task, 'title' | 'description' | 'status' | 'priority'>>) =>
    fetchApi<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteTask: (id: string) =>
    fetchApi<null>(`/tasks/${id}`, {
      method: 'DELETE',
    }),

  resetTasks: () =>
    fetchApi<Task[]>('/tasks/reset', {
      method: 'POST',
    }),
};
