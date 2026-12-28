/** Scan history stays on this phone only (AsyncStorage): we never upload what people scan. */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

export type Scanned = { id: string; data: string; at: number; host?: string; verdict?: string };

const KEY = "endureqr.history";
const MAX = 100;

export async function readHistory(): Promise<Scanned[]> {
  try {
    return JSON.parse((await AsyncStorage.getItem(KEY)) ?? "[]") as Scanned[];
  } catch {
    return [];
  }
}

export async function addHistory(item: Omit<Scanned, "id" | "at">): Promise<string> {
  const list = await readHistory();
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  // the same code scanned again moves to the top
  const next = [{ ...item, id, at: Date.now() }, ...list.filter((x) => x.data !== item.data)].slice(0, MAX);
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return id;
}

export async function updateHistory(data: string, patch: Partial<Scanned>) {
  const list = await readHistory();
  await AsyncStorage.setItem(KEY, JSON.stringify(list.map((x) => (x.data === data ? { ...x, ...patch } : x))));
}

export async function clearHistory() {
  await AsyncStorage.removeItem(KEY);
}

export function useHistory() {
  const [items, setItems] = useState<Scanned[] | null>(null);
  const reload = useCallback(() => {
    readHistory().then(setItems);
  }, []);
  useEffect(reload, [reload]);
  return { items, reload };
}
