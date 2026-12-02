import { useState } from "react";

export default function RssPanel({
  feed,
  message,
  sources,
  selectedSources,
  onToggleSource,
  onAddSource,
  onRemoveSource,
  sourceMessage,
}) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [saving, setSaving] = useState(false);

  async function submitSource(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await onAddSource({ name, url });
      setName("");
      setUrl("");
    } catch {
      // The parent displays the validation or network error beside the form.
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Veille</p>
          <h2 className="font-display text-lg font-semibold text-slate-700">{feed?.title || "Flux RSS"}</h2>
        </div>
        <span className="max-w-[50%] text-right text-[10px] text-slate-400">{message}</span>
      </div>

      <form onSubmit={submitSource} className="mt-5 grid gap-3 border-t border-slate-100 pt-4 md:grid-cols-[1fr_2fr_auto]">
        <label className="grid gap-1 text-xs font-semibold text-slate-500">
          Nom du site
          <input value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} placeholder="Ex : Frandroid" className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-emerald-600" />
        </label>
        <label className="grid gap-1 text-xs font-semibold text-slate-500">
          Adresse du flux RSS / Atom
          <input type="url" value={url} onChange={(event) => setUrl(event.target.value)} required placeholder="https://…/rss.xml" className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-emerald-600" />
        </label>
        <button disabled={saving} className="self-end rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
          {saving ? "Vérification…" : "Ajouter le flux"}
        </button>
        {sourceMessage && <p role="status" className="text-xs text-slate-500 md:col-span-3">{sourceMessage}</p>}
      </form>

      <fieldset className="mt-5 border-t border-slate-100 pt-4">
        <legend className="mb-3 text-xs font-semibold text-slate-500">Mes sites (décochez pour masquer les articles)</legend>
        {sources.length ? (
          <div className="flex flex-wrap gap-2">
            {sources.map((source) => (
              <span key={source.id} className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs text-slate-600">
                <input type="checkbox" checked={selectedSources.includes(source.id)} onChange={() => onToggleSource(source.id)} className="accent-emerald-700" aria-label={`Afficher les articles de ${source.name}`} />
                {source.name}
                <button type="button" onClick={() => onRemoveSource(source.id)} className="ml-1 text-slate-400 hover:text-red-600" aria-label={`Supprimer ${source.name}`}>×</button>
              </span>
            ))}
          </div>
        ) : <p className="text-xs text-slate-400">Ajoutez un flux pour commencer votre veille.</p>}
      </fieldset>

      {feed?.items?.length ? (
        <div className="mt-5 grid">
          {feed.items.map((item) => (
            <a className="grid gap-1 border-t border-slate-100 py-4 md:grid-cols-[110px_auto_1fr_auto] md:items-center md:gap-4" href={item.link || "#"} target="_blank" rel="noreferrer" key={item.link || item.title}>
              <span className="text-[10px] text-slate-400">{item.isoDate ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(item.isoDate)) : "Article"}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-emerald-600 md:order-last">{item.source}</span>
              <strong className="text-sm font-semibold text-slate-600 hover:text-emerald-700">{item.title}</strong>
              <b className="text-xs text-emerald-600">Lire ↗</b>
            </a>
          ))}
        </div>
      ) : <div className="py-10 text-center text-xs text-slate-400">{message}</div>}
    </section>
  );
}
