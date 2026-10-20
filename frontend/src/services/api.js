import { API_URL } from "../config";

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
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
  rss: () => request("/rss"),
};
