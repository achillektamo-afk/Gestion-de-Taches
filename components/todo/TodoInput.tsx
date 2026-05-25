'use client';

import { FormEvent, useState } from 'react';

type TodoInputProps = {
  onSubmit: (title: string) => void;
};

export default function TodoInput({ onSubmit }: TodoInputProps) {
  const [title, setTitle] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    onSubmit(title);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-3xl border border-slate-200/80 bg-slate-50/90 p-5 shadow-soft dark:border-slate-700/80 dark:bg-slate-950/80 sm:flex-row sm:items-center">
      <label className="sr-only" htmlFor="todo-title">
        Ajouter une tâche
      </label>
      <input
        id="todo-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Ajouter une nouvelle tâche..."
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-200/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        Ajouter
      </button>
    </form>
  );
}
