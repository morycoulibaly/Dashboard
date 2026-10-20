export default function Overview({ pendingTasks, completed, notes, onView }) {
  const cards = [
    [
      "tasks",
      "✓",
      "Tâches en cours",
      pendingTasks.length,
      `${completed} terminée${completed > 1 ? "s" : ""}`,
      "bg-emerald-50 text-emerald-700",
    ],
    [
      "notes",
      "▤",
      "Notes",
      notes.length,
      "Dans votre espace",
      "bg-amber-50 text-amber-700",
    ],
    [
      "system",
      "⌁",
      "Système",
      "Live",
      "CPU et RAM",
      "bg-violet-50 text-violet-700",
    ],
  ];
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {cards.map(([view, icon, label, value, detail, color]) => (
        <button
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-panel transition hover:-translate-y-0.5 hover:border-emerald-200"
          key={view}
          onClick={() => onView(view)}
        >
          <span
            className={`grid h-10 w-10 place-items-center rounded-lg text-lg ${color}`}
          >
            {icon}
          </span>
          <span className="grid gap-1">
            <small className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {label}
            </small>
            <strong className="font-display text-xl text-slate-700">
              {value}
            </strong>
            <em className="text-[10px] not-italic text-slate-400">{detail}</em>
          </span>
          <b className="ml-auto text-lg font-normal text-emerald-400">→</b>
        </button>
      ))}
    </div>
  );
}
