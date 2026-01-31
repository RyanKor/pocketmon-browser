'use client';

import { useState, useEffect, useRef } from 'react';
import { GamePokemon, PokeballType } from '@/lib/types/pokemon';
import { useGameStore } from '@/store/gameStore';
import {
  calculateCatchProbability,
  attemptCatch,
  getCatchDifficulty,
  getRecommendedPokeball,
} from '@/lib/utils/catchCalculator';
import Image from 'next/image';

interface CatchingMiniGameProps {
  pokemon: GamePokemon;
  isShiny: boolean;
  onResult: (success: boolean) => void;
  onCancel: () => void;
}

export default function CatchingMiniGame({
  pokemon,
  isShiny,
  onResult,
  onCancel,
}: CatchingMiniGameProps) {
  const { inventory, usePokeball, capturePokemon } = useGameStore();
  const [selectedBall, setSelectedBall] = useState<PokeballType>(
    PokeballType.POKEBALL
  );
  const [gameState, setGameState] = useState<
    'selecting' | 'throwing' | 'shaking' | 'result'
  >('selecting');
  const [timing, setTiming] = useState(0);
  const [targetPosition, setTargetPosition] = useState(50);
  const [cursorPosition, setCursorPosition] = useState(0);
  const [shakeCount, setShakeCount] = useState(0);
  const [catchSuccess, setCatchSuccess] = useState(false);
  const [message, setMessage] = useState('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const movingRef = useRef(true);

  // Auto-select best available pokeball
  useEffect(() => {
    const recommended = getRecommendedPokeball(pokemon);
    if (inventory.pokeballs[recommended] > 0) {
      setSelectedBall(recommended);
    } else {
      // Find first available pokeball
      const available = Object.entries(inventory.pokeballs).find(
        ([_, count]) => count > 0
      );
      if (available) {
        setSelectedBall(available[0] as PokeballType);
      }
    }
  }, [pokemon, inventory.pokeballs]);

  // Moving target game
  useEffect(() => {
    if (gameState === 'throwing') {
      const interval = setInterval(() => {
        if (movingRef.current) {
          setCursorPosition((prev) => {
            const next = prev + 2;
            return next >= 100 ? 0 : next;
          });
        }
      }, 20);
      return () => clearInterval(interval);
    }
  }, [gameState]);

  const handleThrow = () => {
    if (!usePokeball(selectedBall)) {
      setMessage('No pokeballs left!');
      setTimeout(() => onCancel(), 1500);
      return;
    }

    // Random target position
    setTargetPosition(Math.random() * 80 + 10);
    setGameState('throwing');
  };

  const handleCatch = () => {
    if (gameState !== 'throwing') return;

    movingRef.current = false;

    // Calculate timing accuracy (0-1)
    const distance = Math.abs(cursorPosition - targetPosition);
    const accuracy = Math.max(0, 1 - distance / 50);
    setTiming(accuracy);

    // Attempt catch
    const result = attemptCatch(pokemon, selectedBall, accuracy);
    setShakeCount(result.shakeCount);
    setCatchSuccess(result.success);

    setGameState('shaking');

    // Animate shaking
    let shakes = 0;
    const shakeInterval = setInterval(() => {
      shakes++;
      if (shakes >= result.shakeCount) {
        clearInterval(shakeInterval);
        setTimeout(() => {
          setGameState('result');
          if (result.success) {
            setMessage('Gotcha! Pokemon was caught!');
            capturePokemon({
              ...pokemon,
              capturedAt: Date.now(),
              isShiny,
            });
            setTimeout(() => onResult(true), 2000);
          } else {
            setMessage('Oh no! The Pokemon broke free!');
            setTimeout(() => onResult(false), 2000);
          }
        }, 500);
      }
    }, 500);
  };

  const catchProbability = calculateCatchProbability(
    pokemon,
    selectedBall,
    0.5
  );
  const difficulty = getCatchDifficulty(catchProbability);

  const pokeballOptions: {
    type: PokeballType;
    name: string;
    emoji: string;
  }[] = [
    { type: PokeballType.POKEBALL, name: 'Poke Ball', emoji: '⚪' },
    { type: PokeballType.GREATBALL, name: 'Great Ball', emoji: '🔵' },
    { type: PokeballType.ULTRABALL, name: 'Ultra Ball', emoji: '🟡' },
    { type: PokeballType.MASTERBALL, name: 'Master Ball', emoji: '🟣' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Catch {pokemon.name}!
          </h2>
          <p className="text-sm text-gray-600">Difficulty: {difficulty}</p>
        </div>

        {/* Pokemon Display */}
        <div className="relative h-48 mb-6 bg-gradient-to-b from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
          {pokemon.sprite && (
            <div className="relative w-32 h-32">
              <Image
                src={isShiny && pokemon.shinySprite ? pokemon.shinySprite : pokemon.sprite}
                alt={pokemon.name}
                fill
                className={`object-contain ${gameState === 'shaking' ? 'shake' : ''}`}
                unoptimized
              />
            </div>
          )}
          {isShiny && (
            <div className="absolute top-2 right-2 text-3xl animate-pulse">
              ✨
            </div>
          )}
        </div>

        {/* Game States */}
        {gameState === 'selecting' && (
          <div className="space-y-6">
            {/* Pokeball Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                Choose Pokeball
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {pokeballOptions.map((ball) => {
                  const count = inventory.pokeballs[ball.type];
                  const isSelected = selectedBall === ball.type;
                  const isAvailable = count > 0;

                  return (
                    <button
                      key={ball.type}
                      onClick={() =>
                        isAvailable && setSelectedBall(ball.type)
                      }
                      disabled={!isAvailable}
                      className={`
                        p-4 rounded-lg border-2 transition-all
                        ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }
                        ${!isAvailable ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      <div className="text-3xl mb-2">{ball.emoji}</div>
                      <div className="font-semibold text-sm">{ball.name}</div>
                      <div className="text-xs text-gray-600">x{count}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Throw Button */}
            <button
              onClick={handleThrow}
              disabled={inventory.pokeballs[selectedBall] === 0}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Throw Pokeball!
            </button>

            <button
              onClick={onCancel}
              className="w-full bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg hover:bg-gray-400 transition-all"
            >
              Cancel
            </button>
          </div>
        )}

        {gameState === 'throwing' && (
          <div className="space-y-6">
            <div className="text-center mb-4">
              <p className="text-lg font-semibold text-gray-700">
                Click when the cursor hits the target!
              </p>
            </div>

            {/* Timing Bar */}
            <div className="relative h-12 bg-gray-200 rounded-lg overflow-hidden">
              {/* Target Zone */}
              <div
                className="absolute h-full bg-green-300 opacity-50"
                style={{
                  left: `${targetPosition - 5}%`,
                  width: '10%',
                }}
              />
              {/* Cursor */}
              <div
                className="absolute h-full w-1 bg-red-500 transition-all"
                style={{ left: `${cursorPosition}%` }}
              />
            </div>

            <button
              onClick={handleCatch}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200"
            >
              CATCH!
            </button>
          </div>
        )}

        {gameState === 'shaking' && (
          <div className="text-center py-8">
            <div className="text-6xl mb-4 shake">⚪</div>
            <p className="text-lg text-gray-600">
              Shaking... {shakeCount}/3
            </p>
          </div>
        )}

        {gameState === 'result' && (
          <div className="text-center py-8">
            <div className={`text-6xl mb-4 ${catchSuccess ? 'bounce' : ''}`}>
              {catchSuccess ? '🎉' : '💔'}
            </div>
            <p
              className={`text-xl font-bold ${
                catchSuccess ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {message}
            </p>
            {!catchSuccess && (
              <p className="text-sm text-gray-600 mt-2">
                Timing accuracy: {Math.round(timing * 100)}%
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
