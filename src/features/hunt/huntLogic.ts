import { PokemonListItem, fetchPokemonDetail } from '../../api/pokeApi';

export type Biome = 'urban' | 'rural' | 'water' | 'forest' | 'mountain';

const biomeTypeMap: Record<Biome, string[]> = {
  urban: ['electric', 'steel', 'normal'],
  rural: ['grass', 'bug', 'ground'],
  water: ['water', 'ice'],
  forest: ['grass', 'fairy', 'poison'],
  mountain: ['rock', 'fire', 'dragon'],
};

const getRandom = <T>(items: T[]) => items[Math.floor(Math.random() * items.length)];

export const inferBiome = (lat: number, lon: number): Biome => {
  const absoluteLat = Math.abs(lat);
  if (absoluteLat < 15) {
    return 'water';
  }
  if (absoluteLat < 30) {
    return 'urban';
  }
  if (absoluteLat < 45) {
    return lon % 2 === 0 ? 'forest' : 'rural';
  }
  return lon % 2 === 0 ? 'mountain' : 'forest';
};

export const generateRandomEncounter = async (biome: Biome): Promise<PokemonListItem> => {
  const candidateType = getRandom(biomeTypeMap[biome]);
  const typeResponse = await fetch(`https://pokeapi.co/api/v2/type/${candidateType}`);
  if (!typeResponse.ok) {
    throw new Error('Unable to find Pokémon for this biome');
  }
  const typeData = await typeResponse.json();
  const pool = typeData.pokemon.slice(0, 50);
  const pick = getRandom(pool);
  const detail = await fetchPokemonDetail(pick.pokemon.url);
  return {
    id: detail.id,
    name: detail.name,
    image:
      detail.sprites.other?.['official-artwork']?.front_default ?? detail.sprites.front_default ?? null,
    types: detail.types.map((item) => item.type.name),
  };
};

