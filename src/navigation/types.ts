export type PokedexStackParamList = {
  Pokedex: undefined;
  PokemonDetail: {
    id: number;
    name: string;
    image?: string | null;
  };
};

export type ARStackParamList = {
  ARExplorer: undefined;
  Habitat360: undefined;
};

export type RootTabParamList = {
  PokedexTab: undefined;
  HuntTab: undefined;
  CaptureTab: undefined;
  ARTab: undefined;
  ProfileTab: undefined;
};

