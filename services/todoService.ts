export interface Todo {
  id: string;
  name: string;
  price: string;
  img: string;
  stock: boolean;
  status: boolean;
}

const API_URL = 'https://69665ad4f6de16bde44d210b.mockapi.io/students';

export const getTodos = async (): Promise<Todo[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to fetch todos');
  return res.json();
};

export const getTodo = async (id: string): Promise<Todo> => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error('Failed to fetch todo');
  return res.json();
};

export const addTodo = async (data: Partial<Todo>): Promise<Todo> => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to add todo');
  return res.json();
};

export const updateTodo = async (id: string, data: Partial<Todo>): Promise<Todo> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update todo');
  return res.json();
};

export const deleteTodo = async (id: string): Promise<Todo> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete todo');
  return res.json();
};
