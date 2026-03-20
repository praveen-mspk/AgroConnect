const API_HOSTNAME = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
const API_BASE = import.meta.env.VITE_API_BASE || `http://${API_HOSTNAME}:8080/api`;
const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || `http://${API_HOSTNAME}:8080`;

export const getAuthHeader = () => {
  // We are currently using session-based auth with JSESSIONID cookies.
  // Bearer token logic is kept here for future JWT support.
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export default API_BASE;

export const assetUrl = (path) => {
  if (!path) return path;
  return path.startsWith("http") ? path : API_ORIGIN + path;
};

export const apiFetch = async (endpoint, options = {}) => {
  const headers = {
    ...getAuthHeader(),
    ...options.headers,
  };

  // If body is FormData, let browser set Content-Type with boundary
  if (options.body instanceof FormData) {
    delete headers["Content-Type"];
  } else if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(API_BASE + endpoint, {
    ...options,
    headers,
    credentials: 'include', // 🔥 Critical for cross-origin session cookies
  });

  if (!response.ok) {
    const text = await response.text();
    let msg = text || "Request failed";
    try {
      const json = JSON.parse(text);
      if (json?.message) msg = json.message;
    } catch {}
    throw new Error(msg);
  }

  const contentType = response.headers.get("content-type");

  if (contentType?.includes("application/json")) {
    return await response.json();
  }

  return await response.text();
};