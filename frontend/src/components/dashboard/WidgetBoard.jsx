import { useState } from "react";
import WidgetCard from "./WidgetCard";

const WIDGET_TYPES = [
  { value: "weather", label: "Météo" },
  { value: "rss", label: "Flux RSS" },
  { value: "system", label: "Ressources système" },
];

export default function WidgetBoard({
  widgets,
  metrics,
  feed,
  onAdd,
  onDelete,
}) {
  const [type, setType] = useState("weather");
  const [city, setCity] = useState("");

  function submit(event) {
    event.preventDefault();
    const normalizedCity = city.trim();
    if (type === "weather" && !normalizedCity) return;

    onAdd({
      id: `widget-${Date.now()}`,
      type,
      city: type === "weather" ? normalizedCity : "",
    });
    setCity("");
  }

  return (
    <section className="mb-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Tableau personnalisé
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-700">
            Mes widgets
          </h2>
        </div>
        <span className="text-[10px] text-slate-400">
          Ajoutez uniquement les services utiles
        </span>
      </div>

      <form
        className="mt-3 grid gap-2 rounded-xl border border-dashed border-emerald-200 bg-emerald-50/50 p-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_auto]"
        onSubmit={submit}
      >
        <label className="grid gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Type de widget
          </span>
          <select
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-emerald-400"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            {WIDGET_TYPES.map((widgetType) => (
              <option key={widgetType.value} value={widgetType.value}>
                {widgetType.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Ville {type === "weather" ? "(obligatoire)" : "(facultatif)"}
          </span>
          <input
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none placeholder:text-slate-300 focus:border-emerald-400 disabled:bg-slate-100"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder={type === "weather" ? "Ex. Abidjan" : "Pas nécessaire pour ce service"}
            disabled={type !== "weather"}
          />
        </label>
        <button
          className="self-end rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
          type="submit"
          disabled={type === "weather" && !city.trim()}
        >
          + Ajouter
        </button>
      </form>

      {widgets.length ? (
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {widgets.map((widget) => (
            <WidgetCard
              key={widget.id}
              widget={widget}
              metrics={metrics}
              feed={feed}
              onDelete={() => onDelete(widget.id)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-8 text-center shadow-panel">
          <p className="text-sm font-semibold text-slate-600">
            Aucun widget personnalisé
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Choisissez un service et ajoutez-le à votre tableau de bord.
          </p>
        </div>
      )}
    </section>
  );
}
