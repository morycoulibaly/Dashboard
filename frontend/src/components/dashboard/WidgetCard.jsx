import { useEffect, useState } from "react";
import { api } from "../../services/api";

const WIDGET_META = {
  weather: { label: "Météo", icon: "☼", color: "bg-emerald-50 text-emerald-700" },
  rss: { label: "Flux RSS", icon: "↗", color: "bg-amber-50 text-amber-700" },
  system: { label: "Système", icon: "⌁", color: "bg-violet-50 text-violet-700" },
};

function CardHeader({ widget, onDelete }) {
  const meta = WIDGET_META[widget.type] || WIDGET_META.system;
  return (
    <div className="flex items-start gap-3">
      <span className={`grid h-9 w-9 place-items-center rounded-lg text-lg ${meta.color}`}>
        {meta.icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          {meta.label}
        </p>
        <h3 className="truncate text-sm font-semibold text-slate-700">
          {widget.type === "weather" ? widget.city : meta.label}
        </h3>
      </div>
      <button
        className="rounded-md px-2 py-1 text-xs text-slate-400 transition hover:bg-red-50 hover:text-red-500"
        type="button"
        aria-label={`Supprimer le widget ${meta.label}`}
        title="Supprimer ce widget"
        onClick={onDelete}
      >
        ×
      </button>
    </div>
  );
}

function WeatherContent({ city }) {
  const [weather, setWeather] = useState(null);
  const [message, setMessage] = useState("Chargement…");

  useEffect(() => {
    let active = true;
    api
      .weather(city)
      .then((data) => {
        if (!active) return;
        setWeather(data);
        setMessage("Données fournies par le backend");
      })
      .catch((error) => {
        if (active) setMessage(error.message || "Service indisponible");
      });
    return () => {
      active = false;
    };
  }, [city]);

  return (
    <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
      <div>
        <strong className="font-display text-4xl font-medium text-emerald-700">
          {weather?.temperature == null ? "—" : `${Math.round(weather.temperature)}°`}
        </strong>
        <p className="mt-1 text-xs capitalize text-slate-400">
          {weather?.description || message}
        </p>
      </div>
      <div className="text-right text-xs text-slate-400">
        <p>{weather?.humidity == null ? "—" : `${weather.humidity}%`} humidité</p>
        <p>{weather?.wind == null ? "—" : `${Math.round(weather.wind * 3.6)} km/h`} vent</p>
      </div>
    </div>
  );
}

function RssContent({ feed }) {
  return feed?.items?.length ? (
    <div className="mt-4 grid">
      {feed.items.slice(0, 3).map((item) => (
        <a
          className="truncate border-t border-slate-100 py-2 text-xs text-slate-600 hover:text-emerald-700"
          href={item.link || "#"}
          target="_blank"
          rel="noreferrer"
          key={item.link || item.title}
        >
          <span className="block truncate">{item.title}</span>
          <span className="text-[10px] text-emerald-600">{item.source}</span>
        </a>
      ))}
    </div>
  ) : (
    <p className="mt-5 text-xs text-slate-400">Flux indisponible</p>
  );
}

function SystemContent({ metrics }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">CPU</span>
        <strong className="mt-1 block font-display text-2xl text-emerald-700">
          {metrics?.cpu == null ? "—" : `${metrics.cpu}%`}
        </strong>
      </div>
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">RAM</span>
        <strong className="mt-1 block font-display text-2xl text-amber-500">
          {metrics?.memory == null ? "—" : `${metrics.memory}%`}
        </strong>
      </div>
    </div>
  );
}

export default function WidgetCard({ widget, metrics, feed, onDelete }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-panel">
      <CardHeader widget={widget} onDelete={onDelete} />
      {widget.type === "weather" && <WeatherContent city={widget.city} />}
      {widget.type === "rss" && <RssContent feed={feed} />}
      {widget.type === "system" && <SystemContent metrics={metrics} />}
    </article>
  );
}
