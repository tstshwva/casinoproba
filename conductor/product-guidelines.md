# Product Guidelines - CasinoProba

## Design Principles
1. **Rule of Gold:** "Llamativo visualmente sin exceder".
2. **Quality over Quantity:** "Una buena página no es la que tiene más contenido si no la que sabe qué contenido mostrar".
3. **Elegance & Fluidity:** Professional casinos are elegant, fluid, and responsive; they avoid intermittent images.

## Color Palette (CSS Variables)
- **Primary Background:** Very dark tones (Near-black, Midnight Blue, Dark Green).
- **Accents (Glows):** Gold (coins/victories), Neon Red (losses/errors), Bright Green (successes).

## Typography
- **Instructions/Content:** Clean sans-serif (Roboto, Montserrat).
- **Titles/Emphasis:** Bold/Elegant (Bebas Neue, Playfair Display).

## Animation Guidelines
- **Hover effects:** Subtle elevation (`translateY`) and glow (`box-shadow`).
- **Dynamic Feedback:** Real-time color changes for counters (green/red).
- **Entry Animations:** `fade-in` for new games/content.
- **Game Suspense:** Use `setTimeout` for simulated delays (e.g., spinning coins/rolling dice).

## Technical Requirements
- **Modularity:** Separate `.js` files for each game logic.
- **Probability:** Use `Math.random()` for core mechanics.
- **Visualization:** Use `Chart.js` for real-time statistical tracking.
