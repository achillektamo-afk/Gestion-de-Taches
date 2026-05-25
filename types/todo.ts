export type TodoFilter = 'all' | 'active' | 'completed';

export type TodoItemType = {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
};
