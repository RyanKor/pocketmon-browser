'use client';

import { useState } from 'react';
import { CapturedPokemon } from '@/lib/types/pokemon';
import PokemonCard from './PokemonCard';

interface PokedexGridProps {
  pokemon: CapturedPokemon[];
}

export default function PokedexGrid({ pokemon }: PokedexGridProps) {
  const [filter, setFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'id' | 'name' | 'date' | 'rarity'>('id');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState<CapturedPokemon | null>(null);

  // Get unique types from all captured pokemon
  const allTypes = Array.from(
    new Set(pokemon.flatMap((p) => p.types))
  ).sort();

  // Filter and sort pokemon
  const filteredPokemon = pokemon
    .filter((p) => {
      if (filter !== 'all' && !p.types.includes(filter)) return false;
      if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'id':
          return a.id - b.id;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'date':
          return b.capturedAt - a.capturedAt;
        case 'rarity':
          const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythical'];
          return rarityOrder.indexOf(b.rarity) - rarityOrder.indexOf(a.rarity);
        default:
          return 0;
      }
    });

  const shinyCount = pokemon.filter((p) => p.isShiny).length;

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBox label="Total Caught" value={pokemon.length} icon="📦" />
        <StatBox
          label="Unique Species"
          value={new Set(pokemon.map((p) => p.id)).size}
          icon="🔢"
        />
        <StatBox label="Shiny Pokemon" value={shinyCount} icon="✨" />
        <StatBox
          label="Completion"
          value={`${Math.round((new Set(pokemon.map((p) => p.id)).size / 151) * 100)}%`}
          icon="🎯"
        />
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-lg p-4 space-y-4">
        {/* Search */}
        <div>
          <input
            type="text"
            placeholder="Search Pokemon..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Filter and Sort */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Type
            </label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              {allTypes.map((type) => (
                <option key={type} value={type} className="capitalize">
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="id">Pokedex Number</option>
              <option value="name">Name</option>
              <option value="date">Date Caught</option>
              <option value="rarity">Rarity</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-center text-gray-600">
        Showing {filteredPokemon.length} of {pokemon.length} Pokemon
      </div>

      {/* Pokemon Grid */}
      {filteredPokemon.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-2xl text-gray-400 mb-2">No Pokemon Found</p>
          <p className="text-gray-500">Try adjusting your filters or catch more Pokemon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPokemon.map((poke, index) => (
            <PokemonCard
              key={`${poke.id}-${poke.capturedAt}`}
              pokemon={poke}
              showStats={true}
              onClick={() => setSelectedPokemon(poke)}
              className="pokemon-appear"
              style={{ animationDelay: `${index * 0.05}s` } as any}
            />
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedPokemon && (
        <PokemonDetailModal
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </div>
  );
}

function StatBox({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 text-center">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-2xl font-bold text-gray-800">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

function PokemonDetailModal({
  pokemon,
  onClose,
}: {
  pokemon: CapturedPokemon;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <PokemonCard pokemon={pokemon} showStats={true} />

        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Height:</span>
              <span className="ml-2 font-semibold">{pokemon.height / 10} m</span>
            </div>
            <div>
              <span className="text-gray-600">Weight:</span>
              <span className="ml-2 font-semibold">{pokemon.weight / 10} kg</span>
            </div>
            <div>
              <span className="text-gray-600">Base EXP:</span>
              <span className="ml-2 font-semibold">{pokemon.baseExperience}</span>
            </div>
            <div>
              <span className="text-gray-600">Rarity:</span>
              <span className="ml-2 font-semibold capitalize">{pokemon.rarity}</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Abilities:</h3>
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

          <div>
            <span className="text-gray-600 text-sm">Caught on:</span>
            <span className="ml-2 font-semibold text-sm">
              {new Date(pokemon.capturedAt).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
