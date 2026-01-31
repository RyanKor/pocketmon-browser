'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { PokeballType } from '@/lib/types/pokemon';
import Navigation from '@/components/Navigation';

export default function InventoryPage() {
  const { inventory, player, addPokeballs, spendMoney, addMoney, saveGame } =
    useGameStore();

  useEffect(() => {
    saveGame();
  }, [saveGame]);

  const pokeballShop = [
    {
      type: PokeballType.POKEBALL,
      name: 'Poke Ball',
      price: 100,
      description: 'Standard Pokeball with 1x catch rate',
      emoji: '⚪',
    },
    {
      type: PokeballType.GREATBALL,
      name: 'Great Ball',
      price: 300,
      description: 'Enhanced Pokeball with 1.5x catch rate',
      emoji: '🔵',
    },
    {
      type: PokeballType.ULTRABALL,
      name: 'Ultra Ball',
      price: 600,
      description: 'Premium Pokeball with 2x catch rate',
      emoji: '🟡',
    },
    {
      type: PokeballType.MASTERBALL,
      name: 'Master Ball',
      price: 5000,
      description: 'Legendary ball that never fails',
      emoji: '🟣',
    },
  ];

  const handleBuy = (type: PokeballType, price: number) => {
    if (inventory.money < price) {
      alert('Not enough money!');
      return;
    }

    if (spendMoney(price)) {
      addPokeballs(type, 1);
      saveGame();
    }
  };

  const handleSellPokemon = () => {
    // Could implement selling Pokemon for money
    alert('Selling Pokemon coming soon!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🎒 Inventory
          </h1>
          <p className="text-xl text-gray-600">
            Manage your items and resources
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Money Display */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl shadow-2xl p-8 text-white sticky top-4">
              <h2 className="text-2xl font-bold mb-4">💰 Wallet</h2>
              <div className="text-5xl font-bold mb-6">
                ${inventory.money}
              </div>
              <p className="text-yellow-100">
                Earn money by catching Pokemon and completing challenges!
              </p>

              {/* Daily Bonus */}
              <button
                onClick={() => {
                  addMoney(100);
                  saveGame();
                  alert('Daily bonus claimed! +$100');
                }}
                className="mt-6 w-full bg-white text-yellow-600 font-bold py-3 px-6 rounded-lg hover:bg-yellow-50 transition-all"
              >
                🎁 Claim Daily Bonus
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Pokeballs */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Your Pokeballs
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {pokeballShop.map((ball) => (
                  <div
                    key={ball.type}
                    className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 text-center"
                  >
                    <div className="text-4xl mb-2">{ball.emoji}</div>
                    <div className="font-semibold text-gray-800 text-sm mb-1">
                      {ball.name}
                    </div>
                    <div className="text-3xl font-bold text-blue-600">
                      {inventory.pokeballs[ball.type]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shop */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                🏪 Poke Mart
              </h2>
              <div className="space-y-4">
                {pokeballShop.map((ball) => (
                  <div
                    key={ball.type}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{ball.emoji}</div>
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {ball.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {ball.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-2">
                        ${ball.price}
                      </div>
                      <button
                        onClick={() => handleBuy(ball.type, ball.price)}
                        disabled={inventory.money < ball.price}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-2 px-6 rounded-lg transition-all disabled:cursor-not-allowed"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Player Stats Summary */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                📊 Statistics
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <StatBox
                  label="Total Catches"
                  value={player.totalCatches}
                  icon="🎯"
                />
                <StatBox
                  label="Encounters"
                  value={player.totalEncounters}
                  icon="👀"
                />
                <StatBox
                  label="Success Rate"
                  value={
                    player.totalEncounters > 0
                      ? `${Math.round((player.totalCatches / player.totalEncounters) * 100)}%`
                      : '0%'
                  }
                  icon="📈"
                />
              </div>
            </div>

            {/* Badges */}
            {player.badges.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  🏆 Badges
                </h2>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  {player.badges.map((badge) => (
                    <div
                      key={badge.id}
                      className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl p-4 text-center shadow-lg"
                      title={badge.description}
                    >
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <div className="text-xs font-semibold text-white">
                        {badge.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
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
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 text-center">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-2xl font-bold text-gray-800 mb-1">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
