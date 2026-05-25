'use client';

import type { TodoItemType } from '@/types/todo';
import TodoItem from './TodoItem';

type TodoListProps = {
  todos: TodoItemType[];
  editingId: string | null;
  onEditStart: (id: string | null) => void;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
};

export default function TodoList({ todos, editingId, onEditStart, onComplete, onDelete, onUpdate }: TodoListProps) {
  if (!todos.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200/80 bg-slate-50/80 p-10 text-center text-slate-500 shadow-soft dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-400">
        Aucune tâche trouvée. Ajoute ta première tâche pour commencer.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isEditing={editingId === todo.id}
          onEditStart={onEditStart}
          onComplete={onComplete}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}
