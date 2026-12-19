# Mandala Memory — DruiD MagicaL TribE

A meditative memory-matching game featuring authentic NFT mandalas from the DruiD MagicaL TribE VisioN collection. Match pairs of sacred mandalas, unlock math bonuses for extra points and NFT discount rewards, and play solo or with up to 4 friends.

![Mandala Memory](assets/mandala-memory-logo.svg)

Play: https://dopetmystic.github.io/mandala-memory/
Tribe: https://druidmagicaltribe.com/
Privacy Policy: https://druidmagicaltribe.com/privacy-mandala-memory
Terms and Conditions: https://druidmagicaltribe.com/terms-mandala-memory

Developed by John and Ren · DruiD MagicaL TribE · Music by DruiD MagicaL TribE

## Features

- **Sacred Mandalas**: Real artworks from the DruiD MagicaL TribE VisioN collection, 18 distinct mandalas, each pair once per board, diagonal artwork-name watermark.
- **Square boards**: 16 cards = 4×4, 24 cards = 5×5 with the DruiD logo in the centre cell (12 pairs), 36 cards = 6×6. Board centre sits at screen centre at game start.
- **Math Bonus**: After every non-final match, solve a timed multiple-choice arithmetic challenge (+ − × ÷, 3 answers). Difficulty scales with stage and selected level. The final pair ends the stage immediately, with no final math bonus.
- **Anti-cheat**: The math bonus timer never pauses. Pause/Exit freeze the board, preview and turn clocks, but the math countdown keeps running; if it expires while paused or while the Exit prompt is open, that bonus counts as wrong and earns no points. No calculator, AI or external help for discount points.
- **NFT Discount Points**: Hard mode only, each correct math bonus awards 25 points. 10,000 points = 10% discount, 25,000 points = 20%. Points are kept on this device until real login arrives; if paid Hard is released, points will be verified on our server to prevent cheating.
- **Paid Hard plan**: Paid Hard mode is not live yet and needs approval. If approved, one NFT discount claim per paid Hard unlock, prizes are not transferable, claim verified by email, discounted NFT reserved only for the winner's public Ethereum address. See PAID-HARD-PLAN.md and the Terms.
- **Multiplayer**: 1–4 players, local pass-and-play, turn-based. A graphic Player 1/2/3/4 announcement shows for 3 seconds on turn change. At the end, a graphic PLAYER X WINS announcement shows immediately, before the stats.
- **Extra life**: Correct pairs in a row grant +1 life — Easy every 3, Medium every 5, Hard every 10. A miss or turn timeout resets that player's streak. Progress is shown below the board and a heart floats over the board when the extra life is earned.
- **Daily Mandala**: A featured mandala rotates every day, shown by artwork name.
- **Local Leaderboard & Discount Bank**: Scores and discount points saved in your browser on this device.
- **Music**: Sound starts ON from the main screen (browser may need a first tap), Next track cycles AUM → DOUBTS? → ZEUS, continuous through play and game over, OFF to stop.
- **Pause / Exit**: Exit button next to Pause asks "Quit current game?" before returning to the entering lounge.
- **Shareable Score Cards**: Generate and share a visual score image with DruiD MagicaL TribE game information.

## Difficulties

- **Easy**: 8-second preview, 10 lives, 60-second turns (2+ players), 20-second math, no NFT discount points, +1 extra life every 3 correct pairs in a row.
- **Medium**: 2-second preview, 5 lives, 30-second turns, 8-second math, +1 extra life every 5 correct pairs in a row.
- **Hard (Bonus)**: 2-second preview, 5 lives, 30-second turns, 8-second math, NFT discount points (+25 per correct bonus), +1 extra life every 10 correct pairs in a row.

## How to Play

1. Enter your name (or choose from previous players).
2. Select number of players (1–4), board size (16 / 24 / 36 cards), and difficulty (Easy / Medium / Hard).
3. Tap **Play**.
4. Flip two cards to find matching mandala pairs.
5. On a non-final match you earn points + a math bonus challenge. The final pair ends the stage immediately with the winner announcement.
6. Wrong match costs a life and resets your extra-life streak. Turn timeout closes the open card and passes the turn, no life lost.
7. Clear the board or survive until all lives are gone. Play again keeps the same settings, or choose Change settings.

## Run Locally or on GitHub Pages

This is a pure static site (HTML + CSS + JS). No build step required.

```bash
git clone https://github.com/DoPeTMySTiC/mandala-memory.git
cd mandala-memory
# Open index.html in a browser, or serve with any static server:
python3 -m http.server 8000
```
