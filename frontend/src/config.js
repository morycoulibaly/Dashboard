export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const RSS_SOURCES = [
  { name: "Frandroid", url: "https://www.frandroid.com/feed" },
  { name: "Phonandroid", url: "https://www.phonandroid.com/feed" },
  { name: "Clubic", url: "https://www.clubic.com/feed/news.rss" },
  { name: "Les Numériques", url: "https://www.lesnumeriques.com/rss.xml" },
];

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
