import { inferBiome } from '../src/features/hunt/huntLogic';

describe('inferBiome', () => {
  it('returns water near the equator', () => {
    expect(inferBiome(5, 10)).toBe('water');
  });

  it('returns urban for mid latitudes', () => {
    expect(inferBiome(20, 5)).toBe('urban');
  });

  it('returns forest or rural for temperate zones', () => {
    const biome = inferBiome(35, 11);
    expect(['forest', 'rural']).toContain(biome);
  });
});

