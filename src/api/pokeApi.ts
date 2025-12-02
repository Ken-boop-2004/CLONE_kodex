const BASE_URL = 'https://pokeapi.co/api/v2';
const LIMIT = 150;

export type PokemonListItem = {
  id: number;
  name: string;
  image: string | null;
  types: string[];
};

export type PokemonStat = {
  name: string;
  value: number;
};

export type PokemonDetail = {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: {
      ['official-artwork']?: {
        front_default: string | null;
      };
    };
  };
  height: number;
  weight: number;
  abilities: { ability: { name: string } }[];
  types: { type: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
};

export type PokemonSpecies = {
  flavor_text_entries: { flavor_text: string; language: { name: string } }[];
  evolution_chain: { url: string };
  habitat?: { name: string };
};

export type EvolutionNode = {
  species: { name: string };
  evolves_to: EvolutionNode[];
};

const handleResponse = async <T>(response: Response) => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Unable to reach PokéAPI');
  }
  return (await response.json()) as T;
};

const getImageFromDetail = (detail: PokemonDetail) =>
  detail.sprites.other?.['official-artwork']?.front_default ?? detail.sprites.front_default ?? null;

export const fetchInitialPokemon = async () => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${LIMIT}&offset=0`);
  const data = await handleResponse<{ results: { name: string; url: string }[] }>(response);

  const enriched = await Promise.all(
    data.results.map(async ({ url }) => {
      const detail = await fetchPokemonDetail(url);
      return {
        id: detail.id,
        name: detail.name,
        image: getImageFromDetail(detail),
        types: detail.types.map((item) => item.type.name),
      } satisfies PokemonListItem;
    }),
  );

  return enriched;
};

export const fetchPokemonDetail = async (idOrUrl: string | number) => {
  const isUrl = typeof idOrUrl === 'string' && idOrUrl.startsWith('http');
  const resource = isUrl ? idOrUrl : `${BASE_URL}/pokemon/${idOrUrl}`;
  const response = await fetch(resource);
  return handleResponse<PokemonDetail>(response);
};

export const fetchSpecies = async (id: number | string) => {
  const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  return handleResponse<PokemonSpecies>(response);
};

export const fetchEvolutionChain = async (url: string) => {
  const response = await fetch(url);
  return handleResponse<{ chain: EvolutionNode }>(response);
};

export const searchByNameTypeOrId = async (query: string) => {
  if (!query) {
    return [];
  }
  const normalized = query.toLowerCase();

  if (Number.isInteger(Number(normalized)) || normalized.match(/^[a-z\-]+$/)) {
    try {
      const detail = await fetchPokemonDetail(normalized);
      return [
        {
          id: detail.id,
          name: detail.name,
          image: getImageFromDetail(detail),
          types: detail.types.map((item) => item.type.name),
        },
      ];
    } catch (err) {
      // Continue to type search if direct lookup fails
    }
  }

  const typeResponse = await fetch(`${BASE_URL}/type/${normalized}`);
  if (!typeResponse.ok) {
    return [];
  }
  const typeData = await typeResponse.json();
  const pokemon = typeData.pokemon.slice(0, 30);
  const enriched = await Promise.all(
    pokemon.map(async (item: { pokemon: { name: string; url: string } }) => {
      const detail = await fetchPokemonDetail(item.pokemon.url);
      return {
        id: detail.id,
        name: detail.name,
        image: getImageFromDetail(detail),
        types: detail.types.map((type) => type.type.name),
      };
    }),
  );
  return enriched;
};

export const getFlavorText = (species: PokemonSpecies) => {
  const entry = species.flavor_text_entries.find((item) => item.language.name === 'en');
  if (!entry) {
    return 'No Pokédex entry found.';
  }
  return entry.flavor_text.replace(/\n|\f/g, ' ');
};

export const flattenEvolutionChain = (node: EvolutionNode, acc: string[] = []) => {
  acc.push(node.species.name);
  if (node.evolves_to && node.evolves_to.length) {
    node.evolves_to.forEach((child) => flattenEvolutionChain(child, acc));
  }
  return acc;
};

