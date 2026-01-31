'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { getRandomPokemon, rollForShiny } from '@/lib/api/pokemon';
import { GamePokemon } from '@/lib/types/pokemon';
import Navigation from '@/components/Navigation';
import PokemonEncounter from '@/components/PokemonEncounter';
import PlayerStats from '@/components/PlayerStats';

export default function GamePage() {
  const { player, incrementEncounters, saveGame } = useGameStore();
  const [currentPokemon, setCurrentPokemon] = useState<GamePokemon | null>(
    null
  );
  const [isShiny, setIsShiny] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'info' | 'error'>(
    'info'
  );

  useEffect(() => {
    saveGame();
  }, [saveGame]);

  const handleSearch = async () => {
    setIsLoading(true);
    setMessage(null);
    try {
      const pokemon = await getRandomPokemon(player.level);
      const shiny = rollForShiny();
      setCurrentPokemon(pokemon);
      setIsShiny(shiny);
      incrementEncounters();

      if (shiny) {
        setMessage('✨ A SHINY Pokemon appeared!');
        setMessageType('success');
      }
    } catch (error) {
      console.error('Error fetching Pokemon:', error);
      setMessage('Failed to find a Pokemon. Try again!');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCatchAttempt = (success: boolean) => {
    if (success) {
      setMessage('🎉 Pokemon caught successfully!');
      setMessageType('success');
      setCurrentPokemon(null);
      saveGame();
    } else {
      setMessage('💔 The Pokemon broke free! Try again?');
      setMessageType('error');
    }

    // Clear message after a few seconds
    setTimeout(() => setMessage(null), 3000);
  };

  const handleFlee = () => {
    setMessage('You ran away safely!');
    setMessageType('info');
    setCurrentPokemon(null);
    setTimeout(() => setMessage(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Game Area */}
          <div className="lg:col-span-2">
            {/* Message Display */}
            {message && (
              <div
                className={`
                  mb-6 p-4 rounded-lg text-center font-semibold text-white
                  ${
                    messageType === 'success'
                      ? 'bg-green-500'
                      : messageType === 'error'
                      ? 'bg-red-500'
                      : 'bg-blue-500'
                  }
                `}
              >
                {message}
              </div>
            )}

            {/* Current Encounter */}
            {currentPokemon ? (
              <PokemonEncounter
                pokemon={currentPokemon}
                isShiny={isShiny}
                onCatchAttempt={handleCatchAttempt}
                onFlee={handleFlee}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-xl p-12 text-center">
                <div className="text-6xl mb-6">🔍</div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Search for Wild Pokemon
                </h2>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Venture into the tall grass and encounter wild Pokemon! Your
                  level determines which Pokemon you can find.
                </p>

                <button
                  onClick={handleSearch}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-12 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 disabled:scale-100 disabled:cursor-not-allowed text-xl"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-3">
                      <div className="animate-spin h-6 w-6 border-4 border-white border-t-transparent rounded-full" />
                      Searching...
                    </span>
                  ) : (
                    '🌿 Search for Pokemon'
                  )}
                </button>

                {/* Tips */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <TipCard
                    icon="⭐"
                    title="Level Up"
                    description="Higher levels unlock more Pokemon"
                  />
                  <TipCard
                    icon="✨"
                    title="Shiny Hunt"
                    description="Rare shiny Pokemon can appear"
                  />
                  <TipCard
                    icon="🎯"
                    title="Timing"
                    description="Perfect timing increases catch rate"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Player Stats */}
          <div className="lg:col-span-1">
            <PlayerStats />

            {/* Quick Tips */}
            <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                💡 Quick Tips
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-lg">🎮</span>
                  <span>
                    Click "Search for Pokemon" to encounter wild Pokemon
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg">⚪</span>
                  <span>
                    Choose the right Pokeball based on Pokemon rarity
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg">🎯</span>
                  <span>
                    Time your catch perfectly for better success rate
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg">💾</span>
                  <span>Game progress is saved automatically</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TipCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 text-center">
      <div className="text-3xl mb-2">{icon}</div>
      <h4 className="font-semibold text-gray-800 mb-1">{title}</h4>
      <p className="text-gray-600 text-xs">{description}</p>
    </div>
  );
}
