import { VIEW_LABELS } from "../../config";

export default function Topbar({ view, user }) {
  const initial = (user?.username || user?.email || "D")[0].toUpperCase();
  return (
    <header className="sticky top-0 z-[5] flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur lg:px-10">
      <div className="flex items-center gap-2 text-xs">
        <span className="font-bold text-emerald-700">DynamBoard</span>
        <span className="text-slate-300">/</span>
        <strong className="text-slate-600">{VIEW_LABELS[view]}</strong>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-slate-400">
          {new Intl.DateTimeFormat("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date())}
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
          {initial}
        </span>
      </div>
    </header>
  );
}
