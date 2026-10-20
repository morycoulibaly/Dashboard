export default function NotesPanel({ notes, onAdd, onEdit, onDelete }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Espace personnel
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-700">
            Mes notes
          </h2>
        </div>
        <button
          className="rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800"
          onClick={onAdd}
        >
          + Nouvelle note
        </button>
      </div>
      {notes.length === 0 ? (
        <section className="rounded-xl border border-slate-200 bg-white p-10 text-center text-xs text-slate-400">
          Aucune note. Créez votre première note.
        </section>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {notes.map((note) => (
            <article
              className="flex min-h-44 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-panel"
              key={note.id}
            >
              <div>
                <h3 className="font-display text-base font-semibold text-slate-700">
                  {note.title}
                </h3>
                <p className="mt-3 whitespace-pre-wrap text-xs leading-6 text-slate-500">
                  {note.content}
                </p>
              </div>
              <footer className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <small className="text-[10px] text-slate-400">
                  Modifiée le{" "}
                  {new Intl.DateTimeFormat("fr-FR", {
                    dateStyle: "medium",
                  }).format(new Date(note.updatedAt))}
                </small>
                <span className="flex gap-2">
                  <button
                    className="text-[10px] text-emerald-700 hover:underline"
                    onClick={() => onEdit(note)}
                  >
                    Modifier
                  </button>
                  <button
                    className="text-[10px] text-red-500 hover:underline"
                    onClick={() => onDelete(note.id)}
                  >
                    Supprimer
                  </button>
                </span>
              </footer>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
