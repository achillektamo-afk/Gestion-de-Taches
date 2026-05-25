'use client';

import { useMemo } from 'react';
import useLocalStorage from './useLocalStorage';
import type { TodoItemType } from '@/types/todo';

const STORAGE_KEY = 'notion-todo-list';

export default function useTodoManager() {
  const [todos, setTodos] = useLocalStorage<TodoItemType[]>(STORAGE_KEY, []);

  const createTodo = (title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const nextTodo: TodoItemType = {
      id: crypto.randomUUID(),
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((current) => [nextTodo, ...current]);
  };

  const updateTodo = (id: string, title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, title: trimmed } : todo)),
    );
  };

  const removeTodo = (id: string) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTodos((current) => current.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  };

  const clearCompleted = () => {
    setTodos((current) => current.filter((todo) => !todo.done));
  };

  const activeCount = useMemo(() => todos.filter((todo) => !todo.done).length, [todos]);

  return {
    todos,
    createTodo,
    updateTodo,
    removeTodo,
    toggleComplete,
    clearCompleted,
    activeCount,
  };
}
