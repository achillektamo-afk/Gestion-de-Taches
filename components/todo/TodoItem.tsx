'use client';

import { useEffect, useState } from 'react';
import type { TodoItemType } from '@/types/todo';

type TodoItemProps = {
  todo: TodoItemType;
  isEditing: boolean;
  onEditStart: (id: string | null) => void;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
};

export default function TodoItem({ todo, isEditing, onEditStart, onComplete, onDelete, onUpdate }: TodoItemProps) {
  const [draft, setDraft] = useState(todo.title);

  useEffect(() => {
    if (isEditing) {
      setDraft(todo.title);
    }
  }, [isEditing, todo.title]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onUpdate(todo.id, draft);
    onEditStart(null);
  };

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-700/80 dark:bg-slate-900/75">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => onComplete(todo.id)}
              className="peer sr-only"
            />
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition peer-checked:border-sky-500 peer-checked:bg-sky-600 peer-checked:text-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
              ✓
            </span>
          </label>
          <div>
            <p className={`text-lg font-medium transition ${todo.done ? 'text-slate-400 line-through dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
              {todo.title}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Ajoutée le {new Date(todo.createdAt).toLocaleDateString('fr-FR')}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isEditing ? (
            <button
              type="button"
              onClick={() => onEditStart(null)}
              className="rounded-full border border-slate-200/80 bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Annuler
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onEditStart(todo.id)}
              className="rounded-full border border-slate-200/80 bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Modifier
            </button>
          )}
          <button
            type="button"
            onClick={() => onDelete(todo.id)}
            className="rounded-full border border-rose-200/90 bg-rose-50 px-4 py-2 text-sm text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/20 dark:bg-rose-900/40 dark:text-rose-200 dark:hover:bg-rose-900"
          >
            Supprimer
          </button>
        </div>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-200/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
          />
          <button
            type="submit"
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
          >
            Sauvegarder
          </button>
        </form>
      )}
    </article>
  );
}
