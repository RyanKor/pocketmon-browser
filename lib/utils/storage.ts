import { GameState, PokeballType } from '@/lib/types/pokemon';

const STORAGE_KEY = 'pokemon_quest_save';

/**
 * Get initial/default game state
 */
export function getDefaultGameState(): GameState {
  return {
    player: {
      level: 1,
      experience: 0,
      experienceToNextLevel: 100,
      totalCatches: 0,
      totalEncounters: 0,
      pokemonSeen: 0,
      pokemonCaught: 0,
      badges: [],
    },
    capturedPokemon: [],
    inventory: {
      pokeballs: {
        [PokeballType.POKEBALL]: 10,
        [PokeballType.GREATBALL]: 0,
        [PokeballType.ULTRABALL]: 0,
        [PokeballType.MASTERBALL]: 0,
      },
      items: [],
      money: 1000,
    },
    settings: {
      soundEnabled: true,
      musicEnabled: true,
    },
    lastSaved: Date.now(),
  };
}

/**
 * Save game state to localStorage
 */
export function saveGameState(state: GameState): boolean {
  try {
    const stateToSave = {
      ...state,
      lastSaved: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    return true;
  } catch (error) {
    console.error('Failed to save game state:', error);
    return false;
  }
}

/**
 * Load game state from localStorage
 */
export function loadGameState(): GameState | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return null;
    }
    return JSON.parse(saved) as GameState;
  } catch (error) {
    console.error('Failed to load game state:', error);
    return null;
  }
}

/**
 * Clear saved game state (reset game)
 */
export function clearGameState(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear game state:', error);
    return false;
  }
}

/**
 * Check if a save file exists
 */
export function hasSaveFile(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch (error) {
    return false;
  }
}

/**
 * Export save data as JSON (for backup)
 */
export function exportSaveData(): string | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved;
  } catch (error) {
    console.error('Failed to export save data:', error);
    return null;
  }
}

/**
 * Import save data from JSON (for restore)
 */
export function importSaveData(jsonData: string): boolean {
  try {
    // Validate JSON
    const parsed = JSON.parse(jsonData);
    // Basic validation
    if (!parsed.player || !parsed.inventory || !parsed.capturedPokemon) {
      throw new Error('Invalid save data format');
    }
    localStorage.setItem(STORAGE_KEY, jsonData);
    return true;
  } catch (error) {
    console.error('Failed to import save data:', error);
    return false;
  }
}
