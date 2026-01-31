'use client';

import Image from 'next/image';
import { GamePokemon, CapturedPokemon, TYPE_COLORS } from '@/lib/types/pokemon';

interface PokemonCardProps {
  pokemon: GamePokemon | CapturedPokemon;
  onClick?: () => void;
  showStats?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function PokemonCard({
  pokemon,
  onClick,
  showStats = false,
  className = '',
  style,
}: PokemonCardProps) {
  const isShiny = 'isShiny' in pokemon && pokemon.isShiny;
  const nickname = 'nickname' in pokemon ? pokemon.nickname : undefined;

  const getRarityColor = () => {
    switch (pokemon.rarity) {
      case 'common':
        return 'from-gray-400 to-gray-500';
      case 'uncommon':
        return 'from-green-400 to-green-500';
      case 'rare':
        return 'from-blue-400 to-blue-500';
      case 'epic':
        return 'from-purple-400 to-purple-500';
      case 'legendary':
        return 'from-yellow-400 to-yellow-500';
      case 'mythical':
        return 'from-pink-400 to-pink-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  const getRarityBadge = () => {
    const badges: Record<string, string> = {
      common: '⚪',
      uncommon: '🟢',
      rare: '🔵',
      epic: '🟣',
      legendary: '🟡',
      mythical: '🌸',
    };
    return badges[pokemon.rarity] || '⚪';
  };

  return (
    <div
      onClick={onClick}
      style={style}
      className={`
        relative bg-white rounded-xl shadow-lg overflow-hidden
        transform transition-all duration-300 hover:scale-105 hover:shadow-2xl
        cursor-pointer pokemon-card-shadow
        ${className}
      `}
    >
      {/* Shiny Indicator */}
      {isShiny && (
        <div className="absolute top-2 right-2 z-10 text-2xl animate-pulse">
          ✨
        </div>
      )}

      {/* Rarity Badge */}
      <div className="absolute top-2 left-2 z-10 text-2xl">
        {getRarityBadge()}
      </div>

      {/* Pokemon Image */}
      <div className={`bg-gradient-to-br ${getRarityColor()} p-4 relative`}>
        <div className="aspect-square relative">
          {pokemon.sprite ? (
            <Image
              src={isShiny && pokemon.shinySprite ? pokemon.shinySprite : pokemon.sprite}
              alt={pokemon.name}
              fill
              className="object-contain pokemon-appear"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              ❓
            </div>
          )}
        </div>
      </div>

      {/* Pokemon Info */}
      <div className="p-4">
        {/* Name */}
        <div className="mb-2">
          <h3 className="text-lg font-bold capitalize text-gray-800">
            {nickname || pokemon.name}
          </h3>
          {nickname && (
            <p className="text-sm text-gray-500 capitalize">({pokemon.name})</p>
          )}
          <p className="text-xs text-gray-400">#{pokemon.id.toString().padStart(3, '0')}</p>
        </div>

        {/* Types */}
        <div className="flex gap-2 mb-3">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className="px-3 py-1 rounded-full text-white text-xs font-semibold uppercase"
              style={{
                backgroundColor: TYPE_COLORS[type] || '#888',
              }}
            >
              {type}
            </span>
          ))}
        </div>

        {/* Stats */}
        {showStats && (
          <div className="space-y-2 text-xs">
            <StatBar label="HP" value={pokemon.stats.hp} max={255} color="bg-red-500" />
            <StatBar
              label="ATK"
              value={pokemon.stats.attack}
              max={255}
              color="bg-orange-500"
            />
            <StatBar
              label="DEF"
              value={pokemon.stats.defense}
              max={255}
              color="bg-yellow-500"
            />
            <StatBar
              label="SPD"
              value={pokemon.stats.speed}
              max={255}
              color="bg-blue-500"
            />
          </div>
        )}

        {/* Captured Date */}
        {'capturedAt' in pokemon && (
          <p className="text-xs text-gray-400 mt-2">
            Caught: {new Date(pokemon.capturedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}

function StatBar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const percentage = (value / max) * 100;

  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-gray-600 font-medium">{label}</span>
        <span className="text-gray-800 font-bold">{value}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
