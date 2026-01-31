'use client';

import { useState } from 'react';
import { GamePokemon } from '@/lib/types/pokemon';
import PokemonCard from './PokemonCard';
import CatchingMiniGame from './CatchingMiniGame';

interface PokemonEncounterProps {
  pokemon: GamePokemon;
  isShiny: boolean;
  onCatchAttempt: (success: boolean) => void;
  onFlee: () => void;
}

export default function PokemonEncounter({
  pokemon,
  isShiny,
  onCatchAttempt,
  onFlee,
}: PokemonEncounterProps) {
  const [showCatchGame, setShowCatchGame] = useState(false);

  const handleCatchClick = () => {
    setShowCatchGame(true);
  };

  const handleCatchResult = (success: boolean) => {
    setShowCatchGame(false);
    onCatchAttempt(success);
  };

  if (showCatchGame) {
    return (
      <CatchingMiniGame
        pokemon={pokemon}
        isShiny={isShiny}
        onResult={handleCatchResult}
        onCancel={() => setShowCatchGame(false)}
      />
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Wild Pokemon Appeared */}
      <div className="text-center mb-6 animate-bounce">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          A wild {pokemon.name} appeared!
        </h2>
        {isShiny && (
          <p className="text-xl text-yellow-500 font-bold animate-pulse">
            ✨ IT'S SHINY! ✨
          </p>
        )}
      </div>

      {/* Pokemon Card */}
      <div className="mb-6 pokemon-appear">
        <PokemonCard
          pokemon={{ ...pokemon, isShiny } as any}
          showStats={true}
        />
      </div>

      {/* Pokemon Info */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <InfoItem label="Height" value={`${pokemon.height / 10} m`} />
          <InfoItem label="Weight" value={`${pokemon.weight / 10} kg`} />
          <InfoItem label="Base EXP" value={pokemon.baseExperience.toString()} />
          <InfoItem
            label="Rarity"
            value={pokemon.rarity.toUpperCase()}
            className={getRarityColorClass(pokemon.rarity)}
          />
        </div>

        {/* Abilities */}
        <div className="mt-4">
          <p className="font-semibold text-gray-700 mb-2">Abilities:</p>
          <div className="flex flex-wrap gap-2">
            {pokemon.abilities.map((ability, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm capitalize"
              >
                {ability.replace('-', ' ')}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleCatchClick}
          className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200"
        >
          🎯 Catch Pokemon
        </button>
        <button
          onClick={onFlee}
          className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200"
        >
          🏃 Run Away
        </button>
      </div>
    </div>
  );
}

function InfoItem({
  label,
  value,
  className = '',
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-600">{label}:</span>
      <span className={`font-bold ${className || 'text-gray-800'}`}>
        {value}
      </span>
    </div>
  );
}

function getRarityColorClass(rarity: string): string {
  const colors: Record<string, string> = {
    common: 'text-gray-600',
    uncommon: 'text-green-600',
    rare: 'text-blue-600',
    epic: 'text-purple-600',
    legendary: 'text-yellow-600',
    mythical: 'text-pink-600',
  };
  return colors[rarity] || 'text-gray-600';
}
