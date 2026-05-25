'use client';

import useDarkMode from '@/hooks/useDarkMode';
import Toggle from '@/components/ui/Toggle';
import type { TodoFilter } from '@/types/todo';

type TodoHeaderProps = {
  activeCount: number;
  filter: TodoFilter;
  filters: TodoFilter[];
  onFilterChange: (filter: TodoFilter) => void;
};

export default function TodoHeader({ activeCount, filter, filters, onFilterChange }: TodoHeaderProps) {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <header className="space-y-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-sky-600 dark:text-sky-400">Tâches</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Todo moderne
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Organise tes tâches comme dans Notion avec filtres rapides, dark mode et sauvegarde locale instantanée.
          </p>
        </div>

        <Toggle label={isDarkMode ? 'Dark' : 'Light'} checked={isDarkMode} onChange={toggleDarkMode} />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onFilterChange(item)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === item
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-300/20 dark:bg-slate-200 dark:text-slate-950'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {item === 'all' ? 'Toutes' : item === 'active' ? 'Actives' : 'Terminées'}
          </button>
        ))}
      </div>
    </header>
  );
}
