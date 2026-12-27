import { TaskSummary } from "@/components/task-summary";

const SAMPLE_TASKS = [
  { id: "task-1", title: "Define shared Effect schemas", status: "done" },
  { id: "task-2", title: "Wire Convex backend functions", status: "in_progress" },
  { id: "task-3", title: "Connect web and native clients", status: "todo" },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 px-6 py-12">
      <header className="space-y-2">
        <p className="text-xs font-medium tracking-widest text-sky-400 uppercase">Turborepo</p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Next.js + Expo + Effect + Convex
        </h1>
        <p className="text-sm text-slate-400">
          Starter workspace sharing domain contracts from <code>@repo/shared</code>.
        </p>
      </header>
      <TaskSummary tasks={SAMPLE_TASKS} />
    </main>
  );
}
