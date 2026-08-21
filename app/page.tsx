import Board from "@/components/Board";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
              Issue Tracker
            </h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Organize and track your work with a beautiful kanban board
            </p>
          </div>
          <ThemeToggle />
        </header>
        <Board />
      </div>
    </main>
  );
}
