'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useGameStore } from '@/store/gameStore';
import { hasSaveFile } from '@/lib/utils/storage';

export default function HomePage() {
  const { initializeGame, resetGame, player, capturedPokemon } = useGameStore();
  const hasSave = hasSaveFile();

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const handleNewGame = () => {
    if (
      hasSave &&
      !confirm(
        'Starting a new game will delete your current progress. Are you sure?'
      )
    ) {
      return;
    }
    resetGame();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-lg">
            ⚡ Pokemon Quest ⚡
          </h1>
          <p className="text-2xl md:text-3xl text-white mb-8 drop-shadow-md">
            Catch 'Em All!
          </p>
          <div className="text-lg text-white/90 max-w-2xl mx-auto">
            Explore the world of Pokemon! Encounter wild Pokemon, catch them with
            Pokeballs, and complete your Pokedex. Level up your trainer and
            become a Pokemon Master!
          </div>
        </div>

        {/* Game Stats (if save exists) */}
        {hasSave && (
          <div className="max-w-4xl mx-auto mb-12 bg-white/20 backdrop-blur-md rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Your Progress
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard icon="🎯" label="Level" value={player.level} />
              <StatCard
                icon="📦"
                label="Caught"
                value={capturedPokemon.length}
              />
              <StatCard icon="👀" label="Seen" value={player.pokemonSeen} />
              <StatCard
                icon="🎮"
                label="Encounters"
                value={player.totalEncounters}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="max-w-md mx-auto space-y-4">
          <Link
            href="/game"
            className="block w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-6 px-8 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200 text-center text-xl"
          >
            {hasSave ? '🎮 Continue Adventure' : '🎮 Start Adventure'}
          </Link>

          {hasSave && (
            <>
              <Link
                href="/pokedex"
                className="block w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-6 px-8 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200 text-center text-xl"
              >
                📖 View Pokedex
              </Link>

              <Link
                href="/inventory"
                className="block w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 px-8 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200 text-center text-xl"
              >
                🎒 Inventory
              </Link>
            </>
          )}

          <button
            onClick={handleNewGame}
            className="block w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-4 px-8 rounded-xl shadow-xl transform hover:scale-105 transition-all duration-200 text-center"
          >
            🔄 New Game
          </button>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon="🎯"
            title="Catch Pokemon"
            description="Encounter wild Pokemon and test your skills in catching them with different types of Pokeballs!"
          />
          <FeatureCard
            icon="📖"
            title="Complete Pokedex"
            description="Collect all Pokemon across multiple generations and fill your Pokedex with rare finds!"
          />
          <FeatureCard
            icon="⭐"
            title="Level Up"
            description="Gain experience, level up your trainer, and unlock access to more Pokemon!"
          />
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-white/70 text-sm">
          <p>Built with Next.js and PokeAPI</p>
          <p className="mt-2">
            Pokemon and all respective names are trademark of Nintendo/Game Freak
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: number;
}) {
  return (
    <div className="text-center">
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-sm opacity-90">{label}</div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white/20 backdrop-blur-md rounded-xl p-6 text-white text-center transform hover:scale-105 transition-all duration-200">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-white/90">{description}</p>
    </div>
  );
}
