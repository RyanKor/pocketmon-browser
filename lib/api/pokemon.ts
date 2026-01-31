import {
  Pokemon,
  GamePokemon,
  PokemonRarity,
  PokemonSpecies,
  LEGENDARY_POKEMON_IDS,
  MYTHICAL_POKEMON_IDS,
} from '@/lib/types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';
const MAX_POKEMON_ID = 898; // Up to Gen 8

// Cache to avoid repeated API calls
const pokemonCache = new Map<number, GamePokemon>();
const speciesCache = new Map<number, PokemonSpecies>();

/**
 * Fetch a Pokemon by ID from PokeAPI
 */
export async function fetchPokemonById(id: number): Promise<Pokemon> {
  const response = await fetch(`${BASE_URL}/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon with ID ${id}`);
  }
  return response.json();
}

/**
 * Fetch Pokemon species data (for legendary/mythical status, etc.)
 */
export async function fetchPokemonSpecies(id: number): Promise<PokemonSpecies> {
  // Check cache first
  if (speciesCache.has(id)) {
    return speciesCache.get(id)!;
  }

  const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon species with ID ${id}`);
  }
  const species = await response.json();
  speciesCache.set(id, species);
  return species;
}

/**
 * Determine Pokemon rarity based on various factors
 */
export function determinePokemonRarity(
  id: number,
  isLegendary: boolean,
  isMythical: boolean,
  baseExperience: number
): PokemonRarity {
  if (isMythical || MYTHICAL_POKEMON_IDS.includes(id)) {
    return PokemonRarity.MYTHICAL;
  }
  if (isLegendary || LEGENDARY_POKEMON_IDS.includes(id)) {
    return PokemonRarity.LEGENDARY;
  }
  if (baseExperience >= 250) {
    return PokemonRarity.EPIC;
  }
  if (baseExperience >= 150) {
    return PokemonRarity.RARE;
  }
  if (baseExperience >= 100) {
    return PokemonRarity.UNCOMMON;
  }
  return PokemonRarity.COMMON;
}

/**
 * Convert PokeAPI Pokemon to our simplified GamePokemon format
 */
export async function convertToGamePokemon(pokemon: Pokemon): Promise<GamePokemon> {
  // Try to get species data for rarity calculation
  let isLegendary = false;
  let isMythical = false;

  try {
    const species = await fetchPokemonSpecies(pokemon.id);
    isLegendary = species.is_legendary;
    isMythical = species.is_mythical;
  } catch (error) {
    // If species fetch fails, use ID-based fallback
    console.warn(`Could not fetch species for ${pokemon.name}, using fallback`);
  }

  const rarity = determinePokemonRarity(
    pokemon.id,
    isLegendary,
    isMythical,
    pokemon.base_experience || 0
  );

  // Get the best available sprite
  const sprite =
    pokemon.sprites.other?.['official-artwork']?.front_default ||
    pokemon.sprites.front_default ||
    '';

  const shinySprite =
    pokemon.sprites.other?.['official-artwork']?.front_shiny ||
    pokemon.sprites.front_shiny ||
    undefined;

  return {
    id: pokemon.id,
    name: pokemon.name,
    types: pokemon.types.map((t) => t.type.name),
    sprite,
    shinySprite,
    stats: {
      hp: pokemon.stats[0]?.base_stat || 0,
      attack: pokemon.stats[1]?.base_stat || 0,
      defense: pokemon.stats[2]?.base_stat || 0,
      specialAttack: pokemon.stats[3]?.base_stat || 0,
      specialDefense: pokemon.stats[4]?.base_stat || 0,
      speed: pokemon.stats[5]?.base_stat || 0,
    },
    baseExperience: pokemon.base_experience || 0,
    height: pokemon.height,
    weight: pokemon.weight,
    abilities: pokemon.abilities.map((a) => a.ability.name),
    rarity,
  };
}

/**
 * Get a random Pokemon (for encounters)
 */
export async function getRandomPokemon(
  playerLevel: number = 1
): Promise<GamePokemon> {
  // Determine max Pokemon ID based on player level
  // Higher levels unlock more generations
  let maxId = Math.min(151, MAX_POKEMON_ID); // Start with Gen 1

  if (playerLevel >= 10) maxId = Math.min(251, MAX_POKEMON_ID); // Gen 2
  if (playerLevel >= 20) maxId = Math.min(386, MAX_POKEMON_ID); // Gen 3
  if (playerLevel >= 30) maxId = Math.min(493, MAX_POKEMON_ID); // Gen 4
  if (playerLevel >= 40) maxId = Math.min(649, MAX_POKEMON_ID); // Gen 5
  if (playerLevel >= 50) maxId = Math.min(721, MAX_POKEMON_ID); // Gen 6
  if (playerLevel >= 60) maxId = Math.min(809, MAX_POKEMON_ID); // Gen 7
  if (playerLevel >= 70) maxId = MAX_POKEMON_ID; // Gen 8

  // Generate random ID, with weighted chance for rarer Pokemon at higher levels
  const randomId = getWeightedRandomPokemonId(maxId, playerLevel);

  // Check cache first
  if (pokemonCache.has(randomId)) {
    return pokemonCache.get(randomId)!;
  }

  try {
    const pokemon = await fetchPokemonById(randomId);
    const gamePokemon = await convertToGamePokemon(pokemon);
    pokemonCache.set(randomId, gamePokemon);
    return gamePokemon;
  } catch (error) {
    console.error(`Error fetching Pokemon ${randomId}:`, error);
    // Fallback to a simple Pokemon if fetch fails
    return getRandomPokemon(playerLevel);
  }
}

/**
 * Get weighted random Pokemon ID based on player level
 * Higher levels have slightly better chance of encountering rare Pokemon
 */
function getWeightedRandomPokemonId(maxId: number, playerLevel: number): number {
  const legendaryChance = Math.min(0.01 + playerLevel * 0.0005, 0.05); // Max 5%
  const random = Math.random();

  // Small chance for legendary/mythical
  if (random < legendaryChance) {
    const availableLegendaries = LEGENDARY_POKEMON_IDS.filter(
      (id) => id <= maxId
    );
    if (availableLegendaries.length > 0) {
      return availableLegendaries[
        Math.floor(Math.random() * availableLegendaries.length)
      ];
    }
  }

  // Otherwise, random Pokemon within range
  return Math.floor(Math.random() * maxId) + 1;
}

/**
 * Get Pokemon by ID (with caching)
 */
export async function getPokemonById(id: number): Promise<GamePokemon> {
  if (pokemonCache.has(id)) {
    return pokemonCache.get(id)!;
  }

  const pokemon = await fetchPokemonById(id);
  const gamePokemon = await convertToGamePokemon(pokemon);
  pokemonCache.set(id, gamePokemon);
  return gamePokemon;
}

/**
 * Check if a Pokemon is shiny (random chance)
 */
export function rollForShiny(): boolean {
  const SHINY_CHANCE = 1 / 512; // ~0.2% chance (classic odds)
  return Math.random() < SHINY_CHANCE;
}

/**
 * Get multiple random Pokemon (for bulk loading)
 */
export async function getMultipleRandomPokemon(
  count: number,
  playerLevel: number = 1
): Promise<GamePokemon[]> {
  const promises = Array.from({ length: count }, () =>
    getRandomPokemon(playerLevel)
  );
  return Promise.all(promises);
}

/**
 * Search Pokemon by name
 */
export async function searchPokemonByName(name: string): Promise<GamePokemon> {
  const response = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`);
  if (!response.ok) {
    throw new Error(`Pokemon "${name}" not found`);
  }
  const pokemon = await response.json();
  return convertToGamePokemon(pokemon);
}

/**
 * Get Pokemon flavor text (description)
 */
export async function getPokemonDescription(id: number): Promise<string> {
  try {
    const species = await fetchPokemonSpecies(id);
    const englishEntry = species.flavor_text_entries.find(
      (entry) => entry.language.name === 'en'
    );
    return (
      englishEntry?.flavor_text.replace(/\f/g, ' ') ||
      'A mysterious Pokemon.'
    );
  } catch (error) {
    return 'A mysterious Pokemon.';
  }
}
