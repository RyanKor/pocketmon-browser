import { create } from 'zustand';
import {
  GameState,
  CapturedPokemon,
  PokeballType,
  GamePokemon,
  Badge,
} from '@/lib/types/pokemon';
import {
  saveGameState,
  loadGameState,
  getDefaultGameState,
} from '@/lib/utils/storage';
import {
  calculateCatchExperience,
  calculateLevel,
} from '@/lib/utils/catchCalculator';

interface GameStore extends GameState {
  // Actions
  initializeGame: () => void;
  resetGame: () => void;
  saveGame: () => void;
  
  // Pokemon actions
  capturePokemon: (pokemon: CapturedPokemon) => void;
  releasePokemon: (pokemonId: number, capturedAt: number) => void;
  renamePokemon: (pokemonId: number, capturedAt: number, nickname: string) => void;
  
  // Inventory actions
  addPokeballs: (type: PokeballType, count: number) => void;
  usePokeball: (type: PokeballType) => boolean;
  addMoney: (amount: number) => void;
  spendMoney: (amount: number) => boolean;
  
  // Player actions
  addExperience: (amount: number) => void;
  incrementEncounters: () => void;
  incrementCatches: () => void;
  addBadge: (badge: Badge) => void;
  
  // Settings
  toggleSound: () => void;
  toggleMusic: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  ...getDefaultGameState(),

  // Initialize game (load from storage or create new)
  initializeGame: () => {
    const savedState = loadGameState();
    if (savedState) {
      set(savedState);
    } else {
      set(getDefaultGameState());
    }
  },

  // Reset game to default state
  resetGame: () => {
    set(getDefaultGameState());
    saveGameState(getDefaultGameState());
  },

  // Save current state
  saveGame: () => {
    const state = get();
    saveGameState(state);
  },

  // Capture a Pokemon
  capturePokemon: (pokemon: CapturedPokemon) => {
    set((state) => {
      const newCapturedPokemon = [...state.capturedPokemon, pokemon];
      
      // Check if this is first time catching this species
      const isFirstCatch = !state.capturedPokemon.some(
        (p) => p.id === pokemon.id
      );

      // Calculate experience
      const expGained = calculateCatchExperience(pokemon, isFirstCatch);

      // Update player stats
      const newExperience = state.player.experience + expGained;
      const levelInfo = calculateLevel(newExperience);

      const newState = {
        ...state,
        capturedPokemon: newCapturedPokemon,
        player: {
          ...state.player,
          experience: newExperience,
          level: levelInfo.level,
          experienceToNextLevel: levelInfo.experienceToNextLevel,
          totalCatches: state.player.totalCatches + 1,
          pokemonCaught: isFirstCatch
            ? state.player.pokemonCaught + 1
            : state.player.pokemonCaught,
          pokemonSeen: isFirstCatch
            ? state.player.pokemonSeen + 1
            : state.player.pokemonSeen,
        },
      };

      // Auto-save after catch
      setTimeout(() => saveGameState(newState), 100);

      return newState;
    });
  },

  // Release a Pokemon
  releasePokemon: (pokemonId: number, capturedAt: number) => {
    set((state) => ({
      ...state,
      capturedPokemon: state.capturedPokemon.filter(
        (p) => !(p.id === pokemonId && p.capturedAt === capturedAt)
      ),
    }));
  },

  // Rename a Pokemon
  renamePokemon: (pokemonId: number, capturedAt: number, nickname: string) => {
    set((state) => ({
      ...state,
      capturedPokemon: state.capturedPokemon.map((p) =>
        p.id === pokemonId && p.capturedAt === capturedAt
          ? { ...p, nickname }
          : p
      ),
    }));
  },

  // Add pokeballs to inventory
  addPokeballs: (type: PokeballType, count: number) => {
    set((state) => ({
      ...state,
      inventory: {
        ...state.inventory,
        pokeballs: {
          ...state.inventory.pokeballs,
          [type]: state.inventory.pokeballs[type] + count,
        },
      },
    }));
  },

  // Use a pokeball (returns false if none available)
  usePokeball: (type: PokeballType) => {
    const state = get();
    if (state.inventory.pokeballs[type] <= 0) {
      return false;
    }

    set((state) => ({
      ...state,
      inventory: {
        ...state.inventory,
        pokeballs: {
          ...state.inventory.pokeballs,
          [type]: state.inventory.pokeballs[type] - 1,
        },
      },
    }));

    return true;
  },

  // Add money
  addMoney: (amount: number) => {
    set((state) => ({
      ...state,
      inventory: {
        ...state.inventory,
        money: state.inventory.money + amount,
      },
    }));
  },

  // Spend money (returns false if not enough)
  spendMoney: (amount: number) => {
    const state = get();
    if (state.inventory.money < amount) {
      return false;
    }

    set((state) => ({
      ...state,
      inventory: {
        ...state.inventory,
        money: state.inventory.money - amount,
      },
    }));

    return true;
  },

  // Add experience to player
  addExperience: (amount: number) => {
    set((state) => {
      const newExperience = state.player.experience + amount;
      const levelInfo = calculateLevel(newExperience);

      return {
        ...state,
        player: {
          ...state.player,
          experience: newExperience,
          level: levelInfo.level,
          experienceToNextLevel: levelInfo.experienceToNextLevel,
        },
      };
    });
  },

  // Increment encounter count
  incrementEncounters: () => {
    set((state) => ({
      ...state,
      player: {
        ...state.player,
        totalEncounters: state.player.totalEncounters + 1,
      },
    }));
  },

  // Increment catch count
  incrementCatches: () => {
    set((state) => ({
      ...state,
      player: {
        ...state.player,
        totalCatches: state.player.totalCatches + 1,
      },
    }));
  },

  // Add a badge
  addBadge: (badge: Badge) => {
    set((state) => {
      // Don't add duplicate badges
      if (state.player.badges.some((b) => b.id === badge.id)) {
        return state;
      }

      return {
        ...state,
        player: {
          ...state.player,
          badges: [...state.player.badges, badge],
        },
      };
    });
  },

  // Toggle sound
  toggleSound: () => {
    set((state) => ({
      ...state,
      settings: {
        ...state.settings,
        soundEnabled: !state.settings.soundEnabled,
      },
    }));
  },

  // Toggle music
  toggleMusic: () => {
    set((state) => ({
      ...state,
      settings: {
        ...state.settings,
        musicEnabled: !state.settings.musicEnabled,
      },
    }));
  },
}));
