import { useState } from "react";
import { api } from "../../services/api";

const fieldClass =
  "h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-50";

export default function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmation: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const registering = mode === "register";
  const update = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));
  async function submit(event) {
    event.preventDefault();
    setError("");
    if (registering && form.password !== form.confirmation)
      return setError("Les mots de passe ne correspondent pas.");
    setLoading(true);
    try {
      const result = registering
        ? await api.register({
            username: form.username.trim(),
            email: form.email.trim(),
            password: form.password,
            confirmer: form.confirmation,
          })
        : await api.login({
            email: form.email.trim(),
            password: form.password,
          });
      onAuthenticated(
        result.access_token,
        result.user || { email: form.email.trim() },
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="grid min-h-screen grid-cols-1 bg-emerald-50 lg:grid-cols-2">
      <section className="flex min-h-screen flex-col bg-white px-6 py-7 sm:px-12 lg:px-24">
        <a
          className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-emerald-950"
          href="#login"
        >
          <span className="grid rotate-[-8deg] grid-cols-2 gap-1">
            <i className="h-2 w-2 rounded-sm bg-emerald-500" />
            <i className="h-2 w-2 rounded-sm bg-emerald-400" />
            <i className="h-2 w-2 rounded-sm bg-emerald-300" />
            <i className="h-2 w-2 rounded-sm bg-amber-400" />
          </span>
          DynamBoard<span className="text-emerald-500">.</span>
        </a>
        <div className="mx-auto my-auto w-full max-w-md py-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-emerald-700">
            Espace personnel
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-800">
            {registering ? "Créer votre espace." : "Bon retour."}
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500">
            {registering
              ? "Réunissez vos services et vos informations au même endroit."
              : "Retrouvez vos tâches, vos notes et vos services connectés."}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              className={`rounded-md px-3 py-2.5 text-xs font-semibold transition ${!registering ? "bg-white text-emerald-700 shadow-sm" : "text-slate-400"}`}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Connexion
            </button>
            <button
              type="button"
              className={`rounded-md px-3 py-2.5 text-xs font-semibold transition ${registering ? "bg-white text-emerald-700 shadow-sm" : "text-slate-400"}`}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              Créer un compte
            </button>
          </div>
          <form className="mt-5 grid gap-4" onSubmit={submit}>
            {registering && (
              <label className="grid gap-2 text-xs font-semibold text-slate-600">
                Nom
                <input
                  className={fieldClass}
                  value={form.username}
                  onChange={(event) => update("username", event.target.value)}
                  autoComplete="name"
                  required
                />
              </label>
            )}
            <label className="grid gap-2 text-xs font-semibold text-slate-600">
              E-mail
              <input
                className={fieldClass}
                type="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                autoComplete="email"
                required
              />
            </label>
            <label className="grid gap-2 text-xs font-semibold text-slate-600">
              Mot de passe
              <input
                className={fieldClass}
                type="password"
                value={form.password}
                onChange={(event) => update("password", event.target.value)}
                autoComplete={registering ? "new-password" : "current-password"}
                minLength={registering ? 8 : 1}
                required
              />
            </label>
            {registering && (
              <label className="grid gap-2 text-xs font-semibold text-slate-600">
                Confirmation
                <input
                  className={fieldClass}
                  type="password"
                  value={form.confirmation}
                  onChange={(event) =>
                    update("confirmation", event.target.value)
                  }
                  autoComplete="new-password"
                  minLength="8"
                  required
                />
              </label>
            )}
            {error && (
              <div
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700"
                role="alert"
              >
                {error}
              </div>
            )}
            <button
              className="mt-1 h-11 rounded-lg bg-emerald-700 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
              disabled={loading}
            >
              {loading
                ? "Connexion…"
                : registering
                  ? "Créer mon compte"
                  : "Se connecter"}{" "}
              <span>→</span>
            </button>
          </form>
        </div>
        <small className="text-xs text-slate-400">
          © {new Date().getFullYear()} DynamBoard
        </small>
      </section>
      <aside className="hidden flex-col justify-center overflow-hidden bg-gradient-to-br from-emerald-100 to-amber-50 px-12 lg:flex lg:px-24">
        <div className="mb-12 grid h-32 w-32 place-items-center rounded-full bg-amber-300 text-5xl text-amber-50 shadow-[0_0_0_18px_#e2ecdf,0_18px_45px_rgba(100,90,50,.15)]">
          ✦
        </div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-emerald-700">
          Un espace clair
        </p>
        <h2 className="font-display text-5xl font-medium leading-tight tracking-tight text-emerald-950">
          Tout ce qui compte,
          <br />
          <em className="not-italic text-emerald-600">au même endroit.</em>
        </h2>
        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
          Tâches, notes, météo, RSS et état de votre machine dans une interface
          unique.
        </p>
      </aside>
    </main>
  );
}
