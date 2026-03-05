import axios from 'axios';
import type {
  Todo,
  CreateTodoPayload,
  UpdateTodoPayload,
} from '../types/todo.types';

const client = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-type': 'application/json',
  },
});

interface ApiResponse<T> {
  status: string;
  data: T;
}

export const todosApi = {
  getAll: async (): Promise<Todo[]> => {
    const { data } = await client.get<ApiResponse<Todo[]>>('/todos');
    return data.data;
  },

  create: async (payload: CreateTodoPayload): Promise<Todo> => {
    const { data } = await client.post<ApiResponse<Todo>>('/todos', payload);
    return data.data;
  },

  update: async (id: string, payload: UpdateTodoPayload): Promise<Todo> => {
    const { data } = await client.put<ApiResponse<Todo>>(
      `/todos/${id}`,
      payload
    );
    return data.data;
  },

  toggleDone: async (id: string): Promise<Todo> => {
    const { data } = await client.patch<ApiResponse<Todo>>(`/todos/${id}/done`);
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await client.delete(`/todos/${id}`);
  },
};
