export default function NoteModal({ note, setNote, onSave, onClose }) {
  const input =
    "rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-400";
  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-slate-900/30 p-5">
      <form
        className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6 shadow-xl"
        onSubmit={onSave}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-slate-700">
            Modifier la note
          </h2>
          <button
            type="button"
            className="text-2xl text-slate-400"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <label className="grid gap-2 text-xs font-semibold text-slate-600">
          Titre
          <input
            className={input}
            autoFocus
            value={note.title}
            onChange={(event) =>
              setNote({ ...note, title: event.target.value })
            }
            placeholder="Titre de la note"
          />
        </label>
        <label className="grid gap-2 text-xs font-semibold text-slate-600">
          Contenu
          <textarea
            className={input + " min-h-32 resize-y"}
            rows="7"
            value={note.content}
            onChange={(event) =>
              setNote({ ...note, content: event.target.value })
            }
            placeholder="Écrivez votre note…"
          />
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="px-3 py-2 text-xs text-slate-500"
            onClick={onClose}
          >
            Annuler
          </button>
          <button className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white">
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
