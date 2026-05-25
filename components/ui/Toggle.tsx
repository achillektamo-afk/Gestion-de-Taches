'use client';

type ToggleProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};

export default function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-700"
    >
      <span className="h-5 w-5 rounded-full border border-slate-300 bg-white shadow-sm transition duration-300 dark:border-slate-600 dark:bg-slate-900">
        <span
          className={`block h-full w-full rounded-full bg-sky-500 transition-transform duration-300 ${checked ? 'translate-x-full' : 'translate-x-0'}`}
        />
      </span>
      <span>{label}</span>
    </button>
  );
}
