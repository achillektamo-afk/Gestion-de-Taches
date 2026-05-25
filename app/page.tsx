import TodoApp from '@/components/todo/TodoApp';

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <TodoApp />
      </div>
    </main>
  );
}
