export default function ConnectedServices({
  metrics,
  metricsMessage,
  feed,
  feedMessage,
}) {
  return (
    <section className="mb-7">
      <div className="flex items-end justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Services connectés
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-700">
            État de vos services
          </h2>
        </div>
        <span className="text-[10px] text-slate-400">Données du backend</span>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-panel">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-lg text-emerald-600">
              ⌁
            </span>
            <div className="grid gap-1">
              <strong className="text-xs text-slate-700">
                Ressources système
              </strong>
              <small className="text-[10px] text-slate-400">
                {metricsMessage}
              </small>
            </div>
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="my-5 grid grid-cols-2 gap-3">
            <div className="flex items-baseline justify-between border-b border-slate-100 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                CPU
              </span>
              <strong className="font-display text-lg text-emerald-700">
                {metrics?.cpu == null ? "—" : `${metrics.cpu}%`}
              </strong>
            </div>
            <div className="flex items-baseline justify-between border-b border-slate-100 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                RAM
              </span>
              <strong className="font-display text-lg text-emerald-700">
                {metrics?.memory == null ? "—" : `${metrics.memory}%`}
              </strong>
            </div>
          </div>
          <div className="grid h-1.5 grid-cols-2 gap-1 overflow-hidden rounded-full bg-slate-100">
            <i
              className="block rounded-full bg-emerald-500"
              style={{ width: `${metrics?.cpu || 0}%` }}
            />
            <i
              className="block rounded-full bg-amber-400"
              style={{ width: `${metrics?.memory || 0}%` }}
            />
          </div>
          <small className="mt-2 block text-[10px] text-slate-400">
            Actualisation toutes les 5 secondes
          </small>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-panel">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-50 text-lg text-amber-600">
              ↗
            </span>
            <div className="grid min-w-0 gap-1">
              <strong className="truncate text-xs text-slate-700">
                {feed?.title || "Flux RSS"}
              </strong>
              <small className="truncate text-[10px] text-slate-400">
                {feedMessage}
              </small>
            </div>
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          {feed?.items?.length ? (
            <div className="mt-3 grid">
              {feed.items.slice(0, 2).map((item) => (
                <a
                  className="flex gap-2 border-t border-slate-100 py-2 text-xs text-slate-600 hover:text-emerald-700"
                  href={item.link || "#"}
                  target="_blank"
                  rel="noreferrer"
                  key={item.link || item.title}
                >
                  {item.title}
                  <span className="ml-auto shrink-0 text-[10px]">{item.source || "↗"}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="my-5 text-xs text-slate-400">{feedMessage}</p>
          )}
          <small className="mt-2 block text-[10px] text-slate-400">
            Actualisation quotidienne
          </small>
        </article>
      </div>
    </section>
  );
}
