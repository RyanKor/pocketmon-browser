import {
  GamePokemon,
  PokeballType,
  PokemonRarity,
  CatchAttempt,
} from '@/lib/types/pokemon';

/**
 * Pokeball catch rate multipliers
 */
const POKEBALL_MULTIPLIERS: Record<PokeballType, number> = {
  [PokeballType.POKEBALL]: 1.0,
  [PokeballType.GREATBALL]: 1.5,
  [PokeballType.ULTRABALL]: 2.0,
  [PokeballType.MASTERBALL]: 255, // Always catches (except for special cases)
};

/**
 * Base catch rates for different rarities
 */
const RARITY_CATCH_RATES: Record<PokemonRarity, number> = {
  [PokemonRarity.COMMON]: 0.6, // 60% base
  [PokemonRarity.UNCOMMON]: 0.45, // 45% base
  [PokemonRarity.RARE]: 0.3, // 30% base
  [PokemonRarity.EPIC]: 0.15, // 15% base
  [PokemonRarity.LEGENDARY]: 0.05, // 5% base
  [PokemonRarity.MYTHICAL]: 0.03, // 3% base
};

/**
 * Calculate catch probability
 * @param pokemon - The Pokemon being caught
 * @param pokeballType - Type of Pokeball used
 * @param timing - Timing accuracy (0-1), where 1 is perfect
 * @returns Probability of successful catch (0-1)
 */
export function calculateCatchProbability(
  pokemon: GamePokemon,
  pokeballType: PokeballType,
  timing: number = 0.5
): number {
  // Master Ball always catches (99.9% to allow for dramatic effect)
  if (pokeballType === PokeballType.MASTERBALL) {
    return 0.999;
  }

  // Base catch rate from rarity
  const baseCatchRate = RARITY_CATCH_RATES[pokemon.rarity];

  // Pokeball multiplier
  const pokeballMultiplier = POKEBALL_MULTIPLIERS[pokeballType];

  // Timing bonus (0.8x to 1.2x based on timing)
  const timingMultiplier = 0.8 + timing * 0.4;

  // Calculate final probability
  let probability = baseCatchRate * pokeballMultiplier * timingMultiplier;

  // Cap at 95% (never guaranteed except Master Ball)
  probability = Math.min(probability, 0.95);

  // Minimum 1% chance
  probability = Math.max(probability, 0.01);

  return probability;
}

/**
 * Simulate a catch attempt
 * @param pokemon - The Pokemon being caught
 * @param pokeballType - Type of Pokeball used
 * @param timing - Timing accuracy (0-1)
 * @returns CatchAttempt result
 */
export function attemptCatch(
  pokemon: GamePokemon,
  pokeballType: PokeballType,
  timing: number = 0.5
): CatchAttempt {
  const catchRate = calculateCatchProbability(pokemon, pokeballType, timing);
  const roll = Math.random();
  const success = roll < catchRate;

  // Determine shake count (0-3)
  // More shakes = closer to success
  let shakeCount = 0;
  if (roll < catchRate * 1.5) shakeCount = 1;
  if (roll < catchRate * 1.25) shakeCount = 2;
  if (roll < catchRate * 1.1) shakeCount = 3;
  if (success) shakeCount = 3; // Successful catches always shake 3 times

  return {
    pokemon,
    pokeballUsed: pokeballType,
    timing,
    success,
    catchRate,
    shakeCount,
  };
}

/**
 * Calculate experience gained from catching a Pokemon
 * @param pokemon - The Pokemon that was caught
 * @param isFirstCatch - Whether this is the first time catching this species
 * @returns Experience points earned
 */
export function calculateCatchExperience(
  pokemon: GamePokemon,
  isFirstCatch: boolean = false
): number {
  let experience = pokemon.baseExperience;

  // Bonus for first catch
  if (isFirstCatch) {
    experience *= 1.5;
  }

  // Rarity bonuses
  const rarityMultipliers: Record<PokemonRarity, number> = {
    [PokemonRarity.COMMON]: 1.0,
    [PokemonRarity.UNCOMMON]: 1.2,
    [PokemonRarity.RARE]: 1.5,
    [PokemonRarity.EPIC]: 2.0,
    [PokemonRarity.LEGENDARY]: 3.0,
    [PokemonRarity.MYTHICAL]: 4.0,
  };

  experience *= rarityMultipliers[pokemon.rarity];

  return Math.floor(experience);
}

/**
 * Calculate experience needed for next level
 * @param currentLevel - Player's current level
 * @returns Experience points needed to reach next level
 */
export function calculateExperienceForNextLevel(currentLevel: number): number {
  // Exponential curve: 100 * (level^1.5)
  return Math.floor(100 * Math.pow(currentLevel, 1.5));
}

/**
 * Calculate player level from total experience
 * @param totalExperience - Total experience points
 * @returns Current level and experience to next level
 */
export function calculateLevel(totalExperience: number): {
  level: number;
  experienceToNextLevel: number;
} {
  let level = 1;
  let experienceUsed = 0;

  while (true) {
    const expNeeded = calculateExperienceForNextLevel(level);
    if (experienceUsed + expNeeded > totalExperience) {
      break;
    }
    experienceUsed += expNeeded;
    level++;
  }

  const experienceToNextLevel =
    calculateExperienceForNextLevel(level) - (totalExperience - experienceUsed);

  return { level, experienceToNextLevel };
}

/**
 * Get catch difficulty description
 * @param probability - Catch probability (0-1)
 * @returns Human-readable difficulty
 */
export function getCatchDifficulty(probability: number): string {
  if (probability >= 0.8) return 'Very Easy';
  if (probability >= 0.6) return 'Easy';
  if (probability >= 0.4) return 'Medium';
  if (probability >= 0.2) return 'Hard';
  if (probability >= 0.1) return 'Very Hard';
  return 'Extremely Difficult';
}

/**
 * Get recommended Pokeball for a Pokemon
 * @param pokemon - The Pokemon to catch
 * @returns Recommended Pokeball type
 */
export function getRecommendedPokeball(pokemon: GamePokemon): PokeballType {
  switch (pokemon.rarity) {
    case PokemonRarity.COMMON:
    case PokemonRarity.UNCOMMON:
      return PokeballType.POKEBALL;
    case PokemonRarity.RARE:
      return PokeballType.GREATBALL;
    case PokemonRarity.EPIC:
      return PokeballType.ULTRABALL;
    case PokemonRarity.LEGENDARY:
    case PokemonRarity.MYTHICAL:
      return PokeballType.MASTERBALL;
    default:
      return PokeballType.POKEBALL;
  }
}
