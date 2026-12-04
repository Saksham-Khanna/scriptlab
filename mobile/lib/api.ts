import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export class ApiClientError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const TOKEN_KEY = "scriptlab_token";
export const tokenStore = {
  get: async () => {
    try {
      return await AsyncStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set: async (t: string) => {
    try {
      await AsyncStorage.setItem(TOKEN_KEY, t);
    } catch {}
  },
  clear: async () => {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY);
    } catch {}
  },
};

// Use 10.0.2.2 for Android emulator to reach host machine, localhost for web/iOS simulator
const API_BASE = Platform.OS === "android" ? "http://10.0.2.2:5000/api" : "http://localhost:5000/api";

export async function api<T = unknown>(path: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const method = (init.method || "GET").toUpperCase();
  const url = path.startsWith("http") ? path : `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;

  const headers: Record<string, string> = { ...(init.headers as Record<string, string>) };
  if (init.json !== undefined) headers["Content-Type"] = "application/json";
  
  const token = await tokenStore.get();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(url, {
    ...init,
    method,
    headers,
    body: init.json !== undefined ? JSON.stringify(init.json) : init.body,
  });

  let payload: { success: boolean; data?: T; error?: string } | null = null;
  try {
    payload = await res.json();
  } catch {
    /* no body */
  }

  if (!res.ok || !payload?.success) {
    throw new ApiClientError(res.status, payload?.error ?? `Request failed (${res.status})`);
  }

  return payload.data as T;
}
