import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PokemonListItem } from '../api/pokeApi';

const RECENT_SEARCHES_KEY = 'kodex_recent_searches';
const CAPTURES_KEY = 'kodex_captures';
const PROGRESSION_KEY = 'kodex_progression';

export type CachedSearch = {
  query: string;
  timestamp: number;
  results: PokemonListItem[];
};

export type CaptureEntry = {
  id: string;
  pokemonName: string;
  spriteUri: string | null;
  photoUri: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  capturedAt: number;
};

export type ProgressionState = {
  points: number;
  badges: string[];
  dailyChallengeCompletedAt?: number;
};

const read = async <T>(key: string, fallback: T) => {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`Storage read failed for ${key}`, error);
    return fallback;
  }
};

const write = async (key: string, value: unknown) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Storage write failed for ${key}`, error);
  }
};

export const getRecentSearches = () => read<CachedSearch[]>(RECENT_SEARCHES_KEY, []);

export const cacheSearchResults = async (query: string, results: PokemonListItem[]) => {
  const history = await getRecentSearches();
  const newEntry: CachedSearch = {
    query,
    timestamp: Date.now(),
    results,
  };
  const updated = [newEntry, ...history.filter((item) => item.query !== query)].slice(0, 10);
  await write(RECENT_SEARCHES_KEY, updated);
  return updated;
};

export const getCachedResultsForQuery = async (query: string) => {
  const history = await getRecentSearches();
  return history.find((entry) => entry.query.toLowerCase() === query.toLowerCase())?.results ?? [];
};

export const getCaptures = () => read<CaptureEntry[]>(CAPTURES_KEY, []);

export const addCapture = async (capture: CaptureEntry) => {
  const captures = await getCaptures();
  const updated = [capture, ...captures].slice(0, 25);
  await write(CAPTURES_KEY, updated);
  return updated;
};

export const getProgressionState = () =>
  read<ProgressionState>(PROGRESSION_KEY, { points: 0, badges: [] });

export const updateProgressionState = async (updater: (current: ProgressionState) => ProgressionState) => {
  const current = await getProgressionState();
  const updated = updater(current);
  await write(PROGRESSION_KEY, updated);
  return updated;
};

