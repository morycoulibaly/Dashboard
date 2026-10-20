export default function TasksPanel({
  tasks,
  pendingTasks,
  taskTitle,
  setTaskTitle,
  priority,
  setPriority,
  onAdd,
  onToggle,
  onEdit,
  onDelete,
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Gestion
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-700">
            Mes tâches{" "}
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">
              {pendingTasks.length}
            </span>
          </h2>
        </div>
        <span className="text-xs text-slate-400">{tasks.length} au total</span>
      </div>
      <form
        className="mt-6 grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2 md:grid-cols-[1fr_120px_auto]"
        onSubmit={onAdd}
      >
        <input
          id="new-task"
          className="min-w-0 bg-transparent px-2 text-xs outline-none"
          value={taskTitle}
          onChange={(event) => setTaskTitle(event.target.value)}
          placeholder="Ajouter une tâche…"
        />
        <select
          className="rounded-md border-0 bg-transparent px-2 text-xs text-slate-600 outline-none"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option>Normale</option>
          <option>Haute</option>
          <option>Basse</option>
        </select>
        <button
          type="submit"
          className="rounded-md bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-800"
        >
          Ajouter
        </button>
      </form>
      <div>
        {tasks.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-400">
            Aucune tâche. Ajoutez votre première tâche ci-dessus.
          </div>
        ) : (
          tasks.map((task) => (
            <div
              className={
                task.done
                  ? "grid grid-cols-[28px_minmax(0,1fr)_auto_auto_auto] items-center gap-2 border-t border-slate-100 py-3 text-slate-400"
                  : "grid grid-cols-[28px_minmax(0,1fr)_auto_auto_auto] items-center gap-2 border-t border-slate-100 py-3 text-slate-600"
              }
              key={task.id}
            >
              <button
                type="button"
                className={
                  task.done
                    ? "grid h-5 w-5 place-items-center rounded border border-emerald-500 bg-emerald-500 text-xs text-white"
                    : "grid h-5 w-5 place-items-center rounded border border-slate-300 bg-white text-xs"
                }
                onClick={() => onToggle(task.id)}
                aria-label={
                  task.done ? "Rouvrir la tâche" : "Terminer la tâche"
                }
              >
                {task.done ? "✓" : ""}
              </button>
              <span
                className={
                  task.done
                    ? "truncate text-xs line-through"
                    : "truncate text-xs"
                }
              >
                {task.title}
              </span>
              <span
                className={
                  task.priority === "Haute"
                    ? "rounded-full bg-red-50 px-2 py-1 text-[10px] text-red-600"
                    : task.priority === "Basse"
                      ? "rounded-full bg-violet-50 px-2 py-1 text-[10px] text-violet-600"
                      : "rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-500"
                }
              >
                {task.priority}
              </span>
              <button
                type="button"
                className="text-[10px] text-emerald-700 hover:underline"
                onClick={() => onEdit(task)}
              >
                Modifier
              </button>
              <button
                type="button"
                className="text-[10px] text-red-500 hover:underline"
                onClick={() => onDelete(task.id)}
              >
                Supprimer
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
