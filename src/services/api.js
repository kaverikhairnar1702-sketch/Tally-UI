export const BASE = import.meta.env.VITE_API_URL || "http://192.168.3.4:8000";

const TOKEN_KEY = "tally_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const setToken = (token) =>
  token
    ? localStorage.setItem(TOKEN_KEY, token)
    : localStorage.removeItem(TOKEN_KEY);

export async function api(path, options = {}) {
  const token = getToken();

  const res = await fetch(`${BASE}${path}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: options.body
      ? JSON.stringify(options.body)
      : undefined,
  });

  if (res.status === 401) {
    setToken(null);
    window.dispatchEvent(new Event("auth-expired"));
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));

    const msg = Array.isArray(err.detail)
      ? err.detail.map((d) => d.msg).join(", ")
      : err.detail;

    throw new Error(msg || `Request failed (${res.status})`);
  }

  return res.json();
}