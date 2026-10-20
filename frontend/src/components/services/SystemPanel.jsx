function Metric({ label, value, color }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs text-slate-500">{label}</span>
        <strong className="font-display text-2xl text-emerald-700">
          {value == null ? "—" : `${value}%`}
        </strong>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <i
          className={`block h-full rounded-full ${color}`}
          style={{ width: `${value || 0}%` }}
        />
      </div>
    </div>
  );
}
export default function SystemPanel({ metrics, message }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Monitoring
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-700">
            Ressources système
          </h2>
        </div>
        <span className="max-w-[50%] text-right text-[10px] text-slate-400">
          {message}
        </span>
      </div>
      <div className="my-10 grid gap-8 md:grid-cols-2">
        <Metric
          label="Processeur"
          value={metrics?.cpu}
          color="bg-emerald-500"
        />
        <Metric
          label="Mémoire RAM"
          value={metrics?.memory}
          color="bg-amber-400"
        />
      </div>
      <p className="m-0 text-xs text-slate-400">
        Rafraîchissement automatique toutes les 5 secondes.
      </p>
    </section>
  );
}
