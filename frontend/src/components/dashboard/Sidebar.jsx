import Icon from "../Icon";
import { NAV_ITEMS } from "../../config";

export default function Sidebar({
  user,
  view,
  pendingCount,
  backendConnected,
  onView,
  onLogout,
}) {
  const initial = (user?.username || user?.email || "D")[0].toUpperCase();
  return (
    <aside className="fixed inset-x-0 top-0 z-10 flex w-full flex-col border-b border-slate-200 bg-white p-4 lg:inset-y-0 lg:right-auto lg:w-64 lg:border-b-0 lg:border-r lg:p-6">
      <a
        className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-emerald-950"
        href="#top"
        onClick={() => onView("overview")}
      >
        <span className="grid rotate-[-8deg] grid-cols-2 gap-1">
          <i className="h-2 w-2 rounded-sm bg-emerald-500" />
          <i className="h-2 w-2 rounded-sm bg-emerald-400" />
          <i className="h-2 w-2 rounded-sm bg-emerald-300" />
          <i className="h-2 w-2 rounded-sm bg-amber-400" />
        </span>
        DynamBoard<span className="text-emerald-500">.</span>
      </a>
      <div className="mt-6 hidden items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 lg:flex">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-100 text-xs font-bold text-emerald-700">
          {initial}
        </span>
        <div className="grid min-w-0 gap-1">
          <strong className="truncate text-xs text-slate-700">
            {user?.username || "Mon espace"}
          </strong>
          <small className="truncate text-[10px] text-slate-400">
            {user?.email || "Espace personnel"}
          </small>
        </div>
      </div>
      <p className="mb-2 mt-6 hidden text-[10px] font-bold uppercase tracking-widest text-slate-400 lg:block">
        Navigation
      </p>
      <nav className="mt-4 flex gap-1 overflow-x-auto lg:mt-0 lg:grid lg:gap-1">
        {NAV_ITEMS.map(([key, icon, label]) => (
          <button
            key={key}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs transition ${view === key ? "bg-emerald-50 font-bold text-emerald-700" : "text-slate-500 hover:bg-slate-50 hover:text-emerald-700"}`}
            onClick={() => onView(key)}
          >
            <Icon>{icon}</Icon>
            <span>{label}</span>
            {key === "tasks" && pendingCount > 0 && (
              <b className="ml-auto rounded-full bg-white px-2 py-0.5 text-[10px] text-emerald-600">
                {pendingCount}
              </b>
            )}
          </button>
        ))}
      </nav>
      <div className="mt-auto hidden gap-4 lg:grid">
        <div className="flex items-center gap-2 border-t border-slate-100 pt-4 text-[10px] text-slate-400">
          <span
            className={`h-1.5 w-1.5 rounded-full ${backendConnected ? "bg-emerald-500" : "bg-amber-400"}`}
          />
          {backendConnected ? "Backend connecté" : "Backend à vérifier"}
        </div>
        <button
          className="flex items-center gap-2 text-left text-xs text-red-400"
          onClick={onLogout}
        >
          <Icon>↪</Icon>Se déconnecter
        </button>
      </div>
    </aside>
  );
}
