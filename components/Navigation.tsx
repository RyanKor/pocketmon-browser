'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';

export default function Navigation() {
  const pathname = usePathname();
  const { player, inventory, capturedPokemon } = useGameStore();

  const navItems = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/game', label: 'Hunt', icon: '🎮' },
    { href: '/pokedex', label: 'Pokedex', icon: '📖' },
    { href: '/inventory', label: 'Items', icon: '🎒' },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl">⚡</span>
              <span className="text-white font-bold text-xl hidden sm:block">
                Pokemon Quest
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-1 sm:space-x-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? 'bg-white text-purple-600 shadow-lg'
                        : 'text-white hover:bg-white/20'
                    }
                  `}
                >
                  <span className="mr-1">{item.icon}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Player Stats */}
          <div className="hidden md:flex items-center space-x-4 text-white text-sm">
            <div className="bg-white/20 px-3 py-1 rounded-full">
              <span className="font-bold">Lv. {player.level}</span>
            </div>
            <div className="bg-white/20 px-3 py-1 rounded-full">
              <span>💰 ${inventory.money}</span>
            </div>
            <div className="bg-white/20 px-3 py-1 rounded-full">
              <span>
                📦 {capturedPokemon.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Stats Bar */}
      <div className="md:hidden bg-black/20 px-4 py-2">
        <div className="flex justify-around text-white text-xs">
          <span>Lv. {player.level}</span>
          <span>💰 ${inventory.money}</span>
          <span>📦 {capturedPokemon.length}</span>
        </div>
      </div>
    </nav>
  );
}
