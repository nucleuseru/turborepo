import type { TaskStatus } from "@repo/shared";
import { summarizeTasks, TASK_STATUS_LABELS } from "@repo/shared";

interface TaskSummaryProps {
  tasks: ReadonlyArray<{ id: string; title: string; status: TaskStatus }>;
}

export function TaskSummary({ tasks }: TaskSummaryProps) {
  const counts = summarizeTasks(tasks);

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold text-white">Task Overview</h2>
        <span className="text-sm text-slate-400">{counts.total} total</span>
      </div>

      <dl className="mb-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-slate-950 p-3">
          <dt className="text-xs text-slate-400">{TASK_STATUS_LABELS.todo}</dt>
          <dd className="mt-1 text-xl font-semibold text-slate-100">{counts.todo}</dd>
        </div>
        <div className="rounded-lg bg-slate-950 p-3">
          <dt className="text-xs text-slate-400">{TASK_STATUS_LABELS.in_progress}</dt>
          <dd className="mt-1 text-xl font-semibold text-amber-300">{counts.inProgress}</dd>
        </div>
        <div className="rounded-lg bg-slate-950 p-3">
          <dt className="text-xs text-slate-400">{TASK_STATUS_LABELS.done}</dt>
          <dd className="mt-1 text-xl font-semibold text-emerald-300">{counts.done}</dd>
        </div>
      </dl>

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between rounded-lg border border-slate-800 px-3 py-2 text-sm"
          >
            <span className="text-slate-100">{task.title}</span>
            <span className="text-xs text-slate-400">{TASK_STATUS_LABELS[task.status]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
