import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { useLocalCollection } from "../hooks/useLocalCollection";
import { useRemoteResource } from "../hooks/useRemoteResource";
import { readStorage } from "../lib/storage";
import { VIEW_LABELS } from "../config";
import ConnectedServices from "../components/dashboard/ConnectedServices";
import Overview from "../components/dashboard/Overview";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import WeatherPanel from "../components/services/WeatherPanel";
import SystemPanel from "../components/services/SystemPanel";
import RssPanel from "../components/services/RssPanel";
import TasksPanel from "../components/tasks/TasksPanel";
import TaskModal from "../components/tasks/TaskModal";
import NotesPanel from "../components/notes/NotesPanel";
import NoteModal from "../components/notes/NoteModal";
import WidgetBoard from "../components/dashboard/WidgetBoard";

const defaultWeather = {
  city: "Paris",
  temperature: null,
  description: "Indisponible",
  humidity: null,
  wind: null,
};
const defaultTasks = [
  {
    id: "task-1",
    title: "Préparer le point de la semaine",
    done: false,
    priority: "Normale",
  },
  {
    id: "task-2",
    title: "Envoyer le dossier à Camille",
    done: false,
    priority: "Haute",
  },
];
const defaultNotes = [
  {
    id: "note-1",
    title: "Bienvenue dans DynamBoard",
    content:
      "Ajoutez vos idées ici et retrouvez-les quand vous en avez besoin.",
    updatedAt: new Date().toISOString(),
  },
];

export default function DashboardPage({ user, onLogout }) {
  const scope = user?.id || user?.email || "guest";
  const [view, setView] = useState("overview");
  const rssPreferenceKey = "dynamboard-rss-sources:" + scope;
  const [selectedRssSources, setSelectedRssSources] = useState(() => readStorage(rssPreferenceKey, null));
  const [rssSourceMessage, setRssSourceMessage] = useState("");
  const rssSources = useRemoteResource({
    loader: useCallback(() => api.rssSources(), []),
    interval: 86400000,
    initialData: [],
  });
  const activeRssSources = useMemo(() =>
    (selectedRssSources || rssSources.data.map((source) => source.id))
      .filter((id) => rssSources.data.some((source) => source.id === id)),
    [selectedRssSources, rssSources.data],
  );
  useEffect(() => {
    if (selectedRssSources) localStorage.setItem(rssPreferenceKey, JSON.stringify(selectedRssSources));
  }, [rssPreferenceKey, selectedRssSources]);
  const [tasks, setTasks] = useLocalCollection(
    "dynamboard-tasks:" + scope,
    readStorage("dynamboard-tasks:" + scope, defaultTasks),
  );
  const [notes, setNotes] = useLocalCollection(
    "dynamboard-notes:" + scope,
    readStorage("dynamboard-notes:" + scope, defaultNotes),
  );
  const [widgets, setWidgets] = useLocalCollection(
    "dynamboard-widgets:" + scope,
    [],
  );
  const [taskForm, setTaskForm] = useState({ title: "", priority: "Normale" });
  const [editingTask, setEditingTask] = useState(null);
  const [noteDraft, setNoteDraft] = useState(null);
  const [city, setCity] = useState("Paris");
  const [weather, setWeather] = useState(defaultWeather);
  const [weatherMessage, setWeatherMessage] = useState("Recherchez une ville");
  const metrics = useRemoteResource({
    loader: useCallback(() => api.metrics(), []),
    interval: 5000,
    initialData: { cpu: null, memory: null },
  });
  const feed = useRemoteResource({
    loader: useCallback(() => api.rss(activeRssSources), [activeRssSources]),
    interval: 86400000,
  });
  const pendingTasks = useMemo(
    () => tasks.filter((task) => !task.done),
    [tasks],
  );
  async function loadWeather(event) {
    event?.preventDefault();
    if (!city.trim()) return;
    setWeatherMessage("Chargement…");
    try {
      const data = await api.weather(city.trim());
      setWeather({
        ...data,
        temperature: Math.round(data.temperature),
        wind: Math.round(data.wind * 3.6),
      });
      setWeatherMessage("Données fournies par le backend");
    } catch (error) {
      setWeather({ ...defaultWeather, city });
      setWeatherMessage(error.message);
    }
  }
  function addTask(event) {
    event.preventDefault();
    if (!taskForm.title.trim()) return;
    setTasks((items) => [
      {
        id: "task-" + Date.now(),
        title: taskForm.title.trim(),
        done: false,
        priority: taskForm.priority,
      },
      ...items,
    ]);
    setTaskForm({ title: "", priority: "Normale" });
  }
  function saveTask(event) {
    event.preventDefault();
    if (!editingTask.title.trim()) return;
    setTasks((items) =>
      items.map((task) =>
        task.id === editingTask.id
          ? { ...editingTask, title: editingTask.title.trim() }
          : task,
      ),
    );
    setEditingTask(null);
  }
  function saveNote(event) {
    event.preventDefault();
    if (!noteDraft.title.trim() && !noteDraft.content.trim()) return;
    const note = {
      ...noteDraft,
      title: noteDraft.title.trim() || "Note sans titre",
      updatedAt: new Date().toISOString(),
    };
    setNotes((items) =>
      items.some((item) => item.id === note.id)
        ? items.map((item) => (item.id === note.id ? note : item))
        : [note, ...items],
    );
    setNoteDraft(null);
  }
  function newNote() {
    setNoteDraft({
      id: "note-" + Date.now(),
      title: "",
      content: "",
      updatedAt: new Date().toISOString(),
    });
  }
  function viewContent() {
    if (view === "weather")
      return (
        <WeatherPanel
          weather={weather}
          city={city}
          setCity={setCity}
          status={weatherMessage}
          onSubmit={loadWeather}
        />
      );
    if (view === "tasks")
      return (
        <TasksPanel
          tasks={tasks}
          pendingTasks={pendingTasks}
          taskTitle={taskForm.title}
          setTaskTitle={(title) => setTaskForm((form) => ({ ...form, title }))}
          priority={taskForm.priority}
          setPriority={(priority) =>
            setTaskForm((form) => ({ ...form, priority }))
          }
          onAdd={addTask}
          onToggle={(id) =>
            setTasks((items) =>
              items.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task,
              ),
            )
          }
          onEdit={setEditingTask}
          onDelete={(id) =>
            setTasks((items) => items.filter((task) => task.id !== id))
          }
        />
      );
    if (view === "notes")
      return (
        <NotesPanel
          notes={notes}
          onAdd={newNote}
          onEdit={setNoteDraft}
          onDelete={(id) =>
            setNotes((items) => items.filter((note) => note.id !== id))
          }
        />
      );
    if (view === "rss")
      return (
        <RssPanel
          feed={feed.data}
          message={feed.message}
          sources={rssSources.data}
          selectedSources={activeRssSources}
          onToggleSource={(sourceId) =>
            setSelectedRssSources((selected) => {
              const current = selected || rssSources.data.map((source) => source.id);
              return current.includes(sourceId)
                ? current.filter((id) => id !== sourceId)
                : [...current, sourceId];
            })
          }
          sourceMessage={rssSourceMessage}
          onAddSource={async (payload) => {
            setRssSourceMessage("Vérification du flux…");
            try {
              const updated = await api.addRssSource(payload);
              await rssSources.reload();
              setSelectedRssSources((selected) => [...new Set([...(selected || rssSources.data.map((source) => source.id)), updated.at(-1)?.id].filter(Boolean))]);
              setRssSourceMessage("Flux ajouté. Les articles vont apparaître.");
              await feed.reload();
            } catch (error) {
              setRssSourceMessage(error.message);
              throw error;
            }
          }}
          onRemoveSource={async (sourceId) => {
            try {
              await api.removeRssSource(sourceId);
              rssSources.reload();
              setSelectedRssSources((selected) => selected?.filter((id) => id !== sourceId) || null);
              setRssSourceMessage("Flux supprimé.");
              feed.reload();
            } catch (error) {
              setRssSourceMessage(error.message);
            }
          }}
        />
      );
    if (view === "system")
      return <SystemPanel metrics={metrics.data} message={metrics.message} />;
    return (
      <Overview
        pendingTasks={pendingTasks}
        completed={tasks.length - pendingTasks.length}
        notes={notes}
        onView={setView}
      />
    );
  }
  return (
    <div className="min-h-screen bg-mist">
      <Sidebar
        user={user}
        view={view}
        pendingCount={pendingTasks.length}
        backendConnected={metrics.message.startsWith("Connecté")}
        onView={setView}
        onLogout={onLogout}
      />
      <main className="min-h-screen pt-32 lg:ml-64 lg:pt-0">
        <Topbar view={view} user={user} />
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
          <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs capitalize text-slate-400">
                {new Intl.DateTimeFormat("fr-FR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                }).format(new Date())}
              </p>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-800">
                {VIEW_LABELS[view]}
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Un espace simple pour vos services et vos informations utiles.
              </p>
            </div>
            {view === "tasks" && (
              <button
                className="rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
                onClick={() => document.getElementById("new-task")?.focus()}
              >
                + Nouvelle tâche
              </button>
            )}
            {view === "notes" && (
              <button
                className="rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
                onClick={newNote}
              >
                + Nouvelle note
              </button>
            )}
          </div>
          {view === "overview" && (
            <>
              <WidgetBoard
                widgets={widgets}
                metrics={metrics.data || {}}
                feed={feed.data}
                onAdd={(widget) => setWidgets((items) => [widget, ...items])}
                onDelete={(id) =>
                  setWidgets((items) => items.filter((item) => item.id !== id))
                }
              />
              <ConnectedServices
                metrics={metrics.data || {}}
                metricsMessage={metrics.message}
                feed={feed.data}
                feedMessage={feed.message}
              />
            </>
          )}
          <div>{viewContent()}</div>
        </div>
      </main>
      {editingTask && (
        <TaskModal
          task={editingTask}
          setTask={setEditingTask}
          onSave={saveTask}
          onClose={() => setEditingTask(null)}
        />
      )}{" "}
      {noteDraft && (
        <NoteModal
          note={noteDraft}
          setNote={setNoteDraft}
          onSave={saveNote}
          onClose={() => setNoteDraft(null)}
        />
      )}
    </div>
  );
}
