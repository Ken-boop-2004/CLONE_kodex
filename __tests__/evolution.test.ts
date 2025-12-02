import { flattenEvolutionChain } from '../src/api/pokeApi';

describe('flattenEvolutionChain', () => {
  it('flattens nested evolution nodes', () => {
    const chain = {
      species: { name: 'bulbasaur' },
      evolves_to: [
        {
          species: { name: 'ivysaur' },
          evolves_to: [
            {
              species: { name: 'venusaur' },
              evolves_to: [],
            },
          ],
        },
      ],
    };

    expect(flattenEvolutionChain(chain)).toEqual(['bulbasaur', 'ivysaur', 'venusaur']);
  });
});

