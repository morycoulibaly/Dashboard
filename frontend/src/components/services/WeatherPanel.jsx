export default function WeatherPanel({
  weather,
  city,
  setCity,
  status,
  onSubmit,
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Service connecté
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-700">
            Météo
          </h2>
        </div>
        <span className="max-w-[50%] text-right text-[10px] text-slate-400">
          {status}
        </span>
      </div>
      <form
        className="mt-6 flex gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1"
        onSubmit={onSubmit}
      >
        <input
          className="min-w-0 flex-1 bg-transparent px-2 text-xs text-slate-700 outline-none"
          aria-label="Ville"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Rechercher une ville"
        />
        <button
          className="rounded-md bg-emerald-50 px-3 text-xs font-bold text-emerald-700"
          type="submit"
        >
          Afficher
        </button>
      </form>
      <div className="flex items-center justify-between border-b border-slate-100 px-2 py-5">
        <div>
          <span className="text-sm text-slate-400">{weather.city}</span>
          <strong className="my-2 block font-display text-6xl font-medium tracking-tighter text-emerald-700">
            {weather.temperature == null ? "—" : `${weather.temperature}°`}
          </strong>
          <p className="m-0 text-xs capitalize text-slate-400">
            {weather.description}
          </p>
        </div>
        <div className="text-7xl text-amber-400">☼</div>
      </div>
      <div className="mt-5 grid grid-cols-2">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-slate-400">
            HUMIDITÉ
          </span>
          <strong className="mt-1 block font-display text-base text-slate-600">
            {weather.humidity == null ? "—" : `${weather.humidity}%`}
          </strong>
        </div>
        <div className="border-l border-slate-100 pl-5">
          <span className="text-[10px] font-bold tracking-wider text-slate-400">
            VENT
          </span>
          <strong className="mt-1 block font-display text-base text-slate-600">
            {weather.wind == null ? "—" : `${weather.wind} km/h`}
          </strong>
        </div>
      </div>
    </section>
  );
}
