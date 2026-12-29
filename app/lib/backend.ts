const baseUrl = process.env.BACKEND_API_URL?.replace(/\/$/, "");

export function backendConfigured() {
  return Boolean(baseUrl);
}

export async function backendFetch(path: string, init: RequestInit = {}) {
  if (!baseUrl) {
    throw new Error("Live backend is not configured");
  }
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (process.env.BACKEND_API_TOKEN) headers.set("Authorization", `Bearer ${process.env.BACKEND_API_TOKEN}`);
  const response = await fetch(`${baseUrl}${path}`, { ...init, headers, cache: "no-store" });
  const text = await response.text();
  let data: unknown = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    const message = typeof data === "object" && data && "message" in data ? String(data.message) : `Backend request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}
