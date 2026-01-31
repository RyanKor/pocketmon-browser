'use client';

import { useGameStore } from '@/store/gameStore';

export default function PlayerStats() {
  const { player, inventory } = useGameStore();

  const experiencePercentage =
    ((player.experience /
      (player.experience + player.experienceToNextLevel)) *
      100) || 0;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Trainer Stats</h2>
        <div className="text-3xl">👤</div>
      </div>

      {/* Level */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-lg font-semibold text-gray-700">Level</span>
          <span className="text-2xl font-bold text-purple-600">
            {player.level}
          </span>
        </div>

        {/* Experience Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${experiencePercentage}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 mt-1">
          {player.experienceToNextLevel} XP to next level
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          icon="🎯"
          label="Total Catches"
          value={player.totalCatches}
          color="text-green-600"
        />
        <StatCard
          icon="👀"
          label="Encounters"
          value={player.totalEncounters}
          color="text-blue-600"
        />
        <StatCard
          icon="📖"
          label="Seen"
          value={player.pokemonSeen}
          color="text-yellow-600"
        />
        <StatCard
          icon="✅"
          label="Caught"
          value={player.pokemonCaught}
          color="text-purple-600"
        />
      </div>

      {/* Money */}
      <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg p-4 flex items-center justify-between">
        <span className="text-lg font-semibold text-gray-700">Money</span>
        <span className="text-2xl font-bold text-yellow-700">
          💰 ${inventory.money}
        </span>
      </div>

      {/* Badges */}
      {player.badges.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Badges</h3>
          <div className="flex flex-wrap gap-2">
            {player.badges.map((badge) => (
              <div
                key={badge.id}
                className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full w-12 h-12 flex items-center justify-center text-2xl shadow-md"
                title={badge.name}
              >
                {badge.icon}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: string;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 flex flex-col items-center">
      <span className="text-3xl mb-2">{icon}</span>
      <span className="text-sm text-gray-600 mb-1">{label}</span>
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
    </div>
  );
}
