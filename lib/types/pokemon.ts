// Pokemon Type Definitions

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
  front_female: string | null;
  front_shiny_female: string | null;
  back_default: string | null;
  back_shiny: string | null;
  back_female: string | null;
  back_shiny_female: string | null;
  other?: {
    'official-artwork'?: {
      front_default: string | null;
      front_shiny: string | null;
    };
    home?: {
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

// Main Pokemon interface from PokeAPI
export interface Pokemon {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  is_default: boolean;
  order: number;
  sprites: PokemonSprites;
  stats: PokemonStat[];
  types: PokemonType[];
  abilities: PokemonAbility[];
}

// Simplified Pokemon for our game
export interface GamePokemon {
  id: number;
  name: string;
  types: string[];
  sprite: string;
  shinySprite?: string;
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  baseExperience: number;
  height: number;
  weight: number;
  abilities: string[];
  rarity: PokemonRarity;
}

export enum PokemonRarity {
  COMMON = 'common',
  UNCOMMON = 'uncommon',
  RARE = 'rare',
  EPIC = 'epic',
  LEGENDARY = 'legendary',
  MYTHICAL = 'mythical',
}

export interface CapturedPokemon extends GamePokemon {
  capturedAt: number; // timestamp
  isShiny: boolean;
  nickname?: string;
}

// Pokeball Types
export enum PokeballType {
  POKEBALL = 'pokeball',
  GREATBALL = 'greatball',
  ULTRABALL = 'ultraball',
  MASTERBALL = 'masterball',
}

export interface Pokeball {
  type: PokeballType;
  name: string;
  catchRate: number; // multiplier for catch calculation
  price: number;
  icon: string;
}

// Item Types
export interface Item {
  id: string;
  name: string;
  description: string;
  type: 'pokeball' | 'potion' | 'bait' | 'special';
  quantity: number;
  effect?: string;
}

// Player/Game State Types
export interface PlayerStats {
  level: number;
  experience: number;
  experienceToNextLevel: number;
  totalCatches: number;
  totalEncounters: number;
  pokemonSeen: number;
  pokemonCaught: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: number; // timestamp
}

export interface GameState {
  player: PlayerStats;
  capturedPokemon: CapturedPokemon[];
  inventory: {
    pokeballs: Record<PokeballType, number>;
    items: Item[];
    money: number;
  };
  settings: {
    soundEnabled: boolean;
    musicEnabled: boolean;
  };
  lastSaved: number; // timestamp
}

// Encounter Types
export interface EncounterResult {
  pokemon: GamePokemon;
  isShiny: boolean;
  canFlee: boolean;
}

export interface CatchAttempt {
  pokemon: GamePokemon;
  pokeballUsed: PokeballType;
  timing: number; // 0-1, how accurate the timing was
  success: boolean;
  catchRate: number; // calculated probability
  shakeCount: number; // 0-3, how many times the ball shook
}

// API Response Types
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
}

export interface PokemonSpecies {
  id: number;
  name: string;
  is_legendary: boolean;
  is_mythical: boolean;
  capture_rate: number;
  base_happiness: number;
  growth_rate: {
    name: string;
    url: string;
  };
  flavor_text_entries: {
    flavor_text: string;
    language: {
      name: string;
      url: string;
    };
    version: {
      name: string;
      url: string;
    };
  }[];
}

// Utility Types
export type PokemonTypeColor = {
  [key: string]: string;
};

export const TYPE_COLORS: PokemonTypeColor = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

// Constants
export const LEGENDARY_POKEMON_IDS = [
  144, 145, 146, // Articuno, Zapdos, Moltres
  150, 151, // Mewtwo, Mew
  243, 244, 245, // Raikou, Entei, Suicune
  249, 250, 251, // Lugia, Ho-Oh, Celebi
  377, 378, 379, 380, 381, 382, 383, 384, 385, 386, // Gen 3 legendaries
  480, 481, 482, 483, 484, 485, 486, 487, 488, 489, 490, 491, 492, 493, // Gen 4 legendaries
  494, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649, // Gen 5 legendaries
  716, 717, 718, 719, 720, 721, // Gen 6 legendaries
  772, 773, 785, 786, 787, 788, 789, 790, 791, 792, 800, 801, 802, 807, 808, 809, // Gen 7 legendaries
];

export const MYTHICAL_POKEMON_IDS = [
  151, // Mew
  251, // Celebi
  385, 386, // Jirachi, Deoxys
  489, 490, 491, 492, 493, // Gen 4 mythicals
  494, 647, 648, 649, // Gen 5 mythicals
  719, 720, 721, // Gen 6 mythicals
  801, 802, 807, 808, 809, // Gen 7 mythicals
];
