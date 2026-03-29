# Track 2 Plan - Game Modules (ID: `game-modules`)

## Objective
Implement the modular core logic for all 8 casino games using ES6 modules (if possible) or direct script loading. Focus on randomness, suspense, and modularity.

## Key Files & Context
- `js/game1_moneda.js`: Moneda simulation logic.
- `js/game2_dados.js`: Dice roll logic.
- `js/game3_ruleta.js`: Roulette logic.
- `js/game4_cartas.js`: Card extraction logic.
- `js/game5_tragamonedas.js`: Slots logic.
- `js/game6_blackjack.js`: Blackjack simulation logic.
- `js/game7_patrones.js`: Pattern analysis (base for Chart.js).
- `js/game8_mitos.js`: Statistics and myth-busting logic.

## Implementation Steps
### 1. View Architecture
- Create individual `<section>` elements in `index.html` for each game (initially hidden).
- Update `lobby.js` to handle script loading and view switching more robustly.

### 2. Core Game Mechanics (The "Saber Hacer")
- **Moneda (J1):** Implement `Math.random() < 0.5` for results and `setTimeout` (1-2s) for spinning suspense.
- **Dados (J2):** Implement multiple dice rolls and result summation.
- **Ruleta (J3):** Define the 37 European numbers and implement the winning logic.
- **Cartas (J4):** Create a virtual deck of 52 cards and implement "no-replacement" drawing logic.
- **Slots (J5):** Implement 3 reels with randomized symbols and payout logic.
- **Blackjack (J6):** Implement basic "Hit/Stand" logic against a dealer.
- **Patrones (J7):** Set up data structures to store historical results (for Chart.js in Track 3).
- **Mitos (J8):** Implement the "Gambler's Fallacy" simulation.

### 3. Visual Feedback
- Integrate win/loss colors (`--accent-green`, `--accent-red`) into the game UIs.
- Add entry/exit animations for each game view.

## Verification & Testing
- **Randomness Test:** Verify `Math.random()` distributions are fair across 100+ trials.
- **Suspense Check:** Ensure `setTimeout` creates the desired "Premium" suspense.
- **Modularity Check:** Ensure errors in one game don't crash the lobby.
- **Memory Management:** Ensure old game data doesn't persist inappropriately between sessions.
