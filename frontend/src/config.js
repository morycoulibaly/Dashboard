export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const VIEW_LABELS = {
  overview: "Vue d’ensemble",
  weather: "Météo",
  tasks: "Tâches",
  notes: "Notes",
  rss: "Flux RSS",
  system: "Système",
};

export const NAV_ITEMS = [
  ["overview", "⌂", "Vue d’ensemble"],
  ["weather", "☼", "Météo"],
  ["tasks", "✓", "Tâches"],
  ["notes", "▤", "Notes"],
  ["rss", "↗", "Flux RSS"],
  ["system", "⌁", "Système"],
];
