# Mandala Memory — DruiD MagicaL TribE

A meditative memory-matching game featuring authentic NFT mandalas from the DruiD MagicaL TribE VisioN collection. Match pairs of sacred mandalas, unlock math bonuses for extra points and NFT discount rewards, and play solo or with up to 4 friends.

![Mandala Memory](assets/logo.png)

## Features

- **Sacred Mandalas**: Real artworks from the DruiD MagicaL TribE collection (Energy, Love, Wealth, Wisdom, and more).
- **Math Bonus**: After every non-final match, solve a timed arithmetic challenge (+ − × ÷). Difficulty scales with stage and selected level.
- **NFT Discount Points**: On Hard mode, each correct math bonus awards 25 points. 10,000 points = 10% discount, 25,000 points = 20% (stored locally until login arrives).
- **Multiplayer**: 1–4 players with shared lives and turn-based play. In multiplayer, each turn has a 30-second limit.
- **Daily Mandala**: A featured mandala rotates every day.
- **Local Leaderboard & Discount Bank**: Scores and discount points saved in your browser.
- **Ambient Sound**: Optional Aum soundtrack by DruiD MagicaL TribE.
- **Shareable Score Cards**: Generate and share a visual score image.

## How to Play

1. Enter your name (or choose from previous players).
2. Select number of players (1–4), board size (16 / 24 / 36 cards), and difficulty (Easy / Normal / Hard).
3. Tap **Play**.
4. Flip two cards to find matching mandala pairs.
5. On a non-final match you earn points + a math bonus challenge (time depends on difficulty). The final pair ends the stage immediately with the winner announcement — no final math bonus.
6. Wrong match or timeout costs a life. Combos can restore lives.
7. Clear the board or survive until all lives are gone.

### Rules Summary

- 5 lives per player.
- Non-final match = points + math bonus; final pair ends the stage immediately, with no final math bonus.
- Miss = lose 1 life and pass turn (in multiplayer).
- Hard mode math bonuses award NFT discount points.
- The math bonus timer never pauses — Pause/Exit do not stop it, so there is no extra time to calculate; if it expires while paused or while the Exit prompt is open, that bonus counts as wrong.
- 2+ players: 30-second turn timer; time-up closes open cards and passes turn (no life lost).

## Run Locally or on GitHub Pages

This is a pure static site (HTML + CSS + JS). No build step required.

```bash
git clone https://github.com/DoPeTMySTiC/mandala-memory.git
cd mandala-memory
# Open index.html in a browser, or serve with any static server:
python3 -m http.server 8000
```
