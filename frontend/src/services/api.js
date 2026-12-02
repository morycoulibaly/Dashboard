import { API_URL } from "../config";

async function request(path, options) {
  const token = localStorage.getItem("dynamboard-access-token");
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options?.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith("/auth/")) {
      localStorage.removeItem("dynamboard-access-token");
      localStorage.removeItem("dynamboard-user");
      window.dispatchEvent(new Event("dynamboard:session-expired"));
    }
    const message = Array.isArray(data.message) ? data.message[0] : data.message;
    throw new Error(message || "La requête a échoué.");
  }
  return data;
}

export const api = {
  login: (payload) => request("/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
  register: (payload) => request("/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
  weather: (city) => request(`/weather?city=${encodeURIComponent(city)}`),
  metrics: () => request("/system/metrics"),
  rss: (sources) => request(`/rss?sources=${encodeURIComponent(sources.join(","))}`),
  rssSources: () => request("/rss/sources"),
  addRssSource: (payload) => request("/rss/sources", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }),
  removeRssSource: (id) => request(`/rss/sources/${encodeURIComponent(id)}`, { method: "DELETE" }),
};
