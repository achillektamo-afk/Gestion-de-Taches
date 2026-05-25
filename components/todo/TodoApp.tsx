'use client';

import { useMemo, useState } from 'react';
import TodoHeader from './TodoHeader';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import useTodoManager from '@/hooks/useTodoManager';
import type { TodoFilter } from '@/types/todo';

const filters: TodoFilter[] = ['all', 'active', 'completed'];

export default function TodoApp() {
  const {
    todos,
    createTodo,
    updateTodo,
    removeTodo,
    toggleComplete,
    clearCompleted,
    activeCount,
  } = useTodoManager();

  const [filter, setFilter] = useState<TodoFilter>('all');
  const [editingId, setEditingId] = useState<string | null>(null);

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.done);
    if (filter === 'completed') return todos.filter((todo) => todo.done);
    return todos;
  }, [filter, todos]);

  return (
    <section className="space-y-8">
      <div className="surface-panel rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-soft backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/80">
        <TodoHeader activeCount={activeCount} filter={filter} filters={filters} onFilterChange={setFilter} />
        <div className="mt-8 space-y-6">
          <TodoInput onSubmit={createTodo} />
          <TodoList
            todos={filteredTodos}
            editingId={editingId}
            onEditStart={setEditingId}
            onComplete={toggleComplete}
            onDelete={removeTodo}
            onUpdate={updateTodo}
          />
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-slate-200/80 pt-6 text-sm text-slate-600 dark:border-slate-700/80 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <span>{activeCount} tâches en cours</span>
          <button
            type="button"
            onClick={clearCompleted}
            className="inline-flex items-center justify-center rounded-full border border-slate-200/80 bg-slate-50 px-4 py-2 text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-700"
          >
            Effacer terminées
          </button>
        </div>
      </div>
    </section>
  );
}
