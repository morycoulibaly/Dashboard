export default function RssPanel({ feed, message }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Veille
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-700">
            {feed?.title || "Flux RSS"}
          </h2>
        </div>
        <span className="max-w-[50%] text-right text-[10px] text-slate-400">
          {message}
        </span>
      </div>
      {feed?.items?.length ? (
        <div className="mt-5 grid">
          {feed.items.map((item) => (
            <a
              className="grid gap-1 border-t border-slate-100 py-4 md:grid-cols-[110px_1fr_auto] md:items-center md:gap-4"
              href={item.link || "#"}
              target="_blank"
              rel="noreferrer"
              key={item.link || item.title}
            >
              <span className="text-[10px] text-slate-400">
                {item.isoDate
                  ? new Intl.DateTimeFormat("fr-FR", {
                      dateStyle: "medium",
                    }).format(new Date(item.isoDate))
                  : "Article"}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-emerald-600 md:order-last">
                {item.source}
              </span>
              <strong className="text-sm font-semibold text-slate-600 hover:text-emerald-700">
                {item.title}
              </strong>
              <b className="text-xs text-emerald-600">Lire ↗</b>
            </a>
          ))}
        </div>
      ) : (
        <div className="py-10 text-center text-xs text-slate-400">
          {message}
        </div>
      )}
    </section>
  );
}
