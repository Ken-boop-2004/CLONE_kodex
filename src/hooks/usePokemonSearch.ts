import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchInitialPokemon,
  PokemonListItem,
  searchByNameTypeOrId,
} from '../api/pokeApi';
import {
  cacheSearchResults,
  getCachedResultsForQuery,
  getRecentSearches,
  type CachedSearch,
} from '../services/cacheService';

const TYPES = [
  'normal',
  'fire',
  'water',
  'grass',
  'electric',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dark',
  'dragon',
  'steel',
  'fairy',
];

const limitToUnique = (items: PokemonListItem[]) => {
  const map = new Map<number, PokemonListItem>();
  items.forEach((item) => {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  });
  return Array.from(map.values());
};

export const usePokemonSearch = () => {
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [results, setResults] = useState<PokemonListItem[]>([]);
  const [recent, setRecent] = useState<CachedSearch[]>([]);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        setLoading(true);
        const initial = await fetchInitialPokemon();
        setAllPokemon(initial);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load Pokémon.');
      } finally {
        setLoading(false);
      }
    };

    const loadHistory = async () => {
      const history = await getRecentSearches();
      setRecent(history);
    };

    bootstrap();
    loadHistory();
  }, []);

  const search = useCallback(
    async (query: string, typeFilter?: string | null) => {
      setSearchQuery(query);
      setSelectedType(typeFilter ?? null);

      if (!query && !typeFilter) {
        setResults([]);
        return;
      }

      setSearching(true);
      setError(null);
      try {
        let payload: PokemonListItem[] = [];
        if (typeFilter) {
          payload = await searchByNameTypeOrId(typeFilter);
        } else {
          payload = await searchByNameTypeOrId(query);
        }

        if (!payload.length) {
          const cached = await getCachedResultsForQuery(query || typeFilter || '');
          payload = cached;
        } else {
          const updatedHistory = await cacheSearchResults(query || typeFilter || '', payload);
          setRecent(updatedHistory);
        }
        setResults(limitToUnique(payload));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed.');
      } finally {
        setSearching(false);
      }
    },
    [],
  );

  const typeFilteredPokemon = useMemo(() => {
    if (!selectedType) {
      return results.length ? results : allPokemon;
    }
    const baseline = results.length ? results : allPokemon;
    return baseline.filter((pokemon) => pokemon.types.includes(selectedType));
  }, [results, allPokemon, selectedType]);

  const availableTypes = useMemo(() => {
    const derived = new Set(allPokemon.flatMap((pokemon) => pokemon.types));
    TYPES.forEach((type) => derived.add(type));
    return Array.from(derived);
  }, [allPokemon]);

  return {
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedType,
    setSelectedType,
    pokemon: typeFilteredPokemon,
    search,
    searching,
    recent,
    availableTypes,
  };
};

