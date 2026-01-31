# ⚡ Pokemon Quest

A full-featured Pokemon collection game built with Next.js 14, TypeScript, and PokeAPI!

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🎮 Features

### Core Gameplay
- **Pokemon Encounters** - Search for wild Pokemon in tall grass
- **Catching Mini-Game** - Timing-based catching mechanic with different Pokeballs
- **Pokedex System** - Complete collection of all Pokemon you've caught
- **Level & Experience** - Gain experience, level up, and unlock new Pokemon generations
- **Inventory Management** - Buy and manage different types of Pokeballs
- **Auto-Save** - Your progress is automatically saved to localStorage

### Pokemon System
- **898 Pokemon** - Access to Pokemon from Gen 1-8
- **Shiny Pokemon** - Rare shiny variants with special animations
- **Rarity System** - Common, Uncommon, Rare, Epic, Legendary, and Mythical
- **Type System** - Full Pokemon type system with color-coded badges
- **Real Data** - Uses PokeAPI for authentic Pokemon stats and sprites

### Game Mechanics
- **Dynamic Catch Rates** - Based on Pokemon rarity, Pokeball type, and timing
- **Progressive Unlocking** - Higher levels unlock more Pokemon generations
- **Multiple Pokeballs** - Poke Ball, Great Ball, Ultra Ball, and Master Ball
- **Stats Tracking** - Track encounters, catches, success rate, and more

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🎯 How to Play

### Starting the Game
1. Visit the home page and click "Start Adventure"
2. You'll start at Level 1 with 10 Poke Balls and $1000

### Catching Pokemon
1. Go to the "Hunt" page
2. Click "Search for Pokemon" to encounter a wild Pokemon
3. View the Pokemon's stats and rarity
4. Choose a Pokeball (better balls = higher catch rate)
5. Play the timing mini-game - click when the cursor hits the target!
6. Successfully caught Pokemon are added to your Pokedex

### Managing Your Collection
- **Pokedex**: View all caught Pokemon, filter by type, search by name
- **Inventory**: Buy more Pokeballs with money earned from catching Pokemon
- **Stats**: Track your progress, level, and achievements

### Leveling Up
- Catch Pokemon to gain experience
- Level up to unlock new Pokemon generations:
  - Level 1-9: Gen 1 (Kanto)
  - Level 10-19: Gen 2 (Johto)
  - Level 20-29: Gen 3 (Hoenn)
  - Level 30+: Gen 4-8

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Source**: PokeAPI
- **Storage**: Browser localStorage

## 📁 Project Structure

```
poketmon/
├── app/                      # Next.js pages
│   ├── page.tsx             # Home
│   ├── game/page.tsx        # Pokemon hunting
│   ├── pokedex/page.tsx     # Collection
│   └── inventory/page.tsx   # Items & shop
├── components/               # React components
├── lib/                     # Utilities & API
├── store/                   # State management
└── public/                  # Static assets
```

## 🎨 Key Features

### Catch Rate Calculation
```typescript
catchRate = baseCatchRate × pokeballMultiplier × timingAccuracy
```

### Shiny Pokemon
- 1 in 512 chance (~0.2%)
- Uses alternate shiny sprites
- Special ✨ sparkle effect

## 📄 License

Educational project. Pokemon is trademark of Nintendo/Game Freak.

## 🙏 Credits

- **Pokemon Data**: [PokeAPI](https://pokeapi.co)
- **Framework**: [Next.js](https://nextjs.org)
- **UI**: [Tailwind CSS](https://tailwindcss.com)

---

**Gotta Catch 'Em All!** ⚡
