'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import Navigation from '@/components/Navigation';
import PokedexGrid from '@/components/PokedexGrid';

export default function PokedexPage() {
  const { capturedPokemon, saveGame } = useGameStore();

  useEffect(() => {
    saveGame();
  }, [saveGame]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            📖 Your Pokedex
          </h1>
          <p className="text-xl text-gray-600">
            Your collection of captured Pokemon
          </p>
        </div>

        {/* Empty State */}
        {capturedPokemon.length === 0 ? (
          <div className="bg-white rounded-lg shadow-xl p-12 text-center max-w-2xl mx-auto">
            <div className="text-8xl mb-6">📖</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Your Pokedex is Empty!
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Start your journey by catching Pokemon! Head to the Hunt page to
              find your first Pokemon.
            </p>
            <a
              href="/game"
              className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              🌿 Start Hunting
            </a>
          </div>
        ) : (
          <PokedexGrid pokemon={capturedPokemon} />
        )}
      </div>
    </div>
  );
}
