# Mandala Memory — DruiD MagicaL TribE

A meditative memory-matching game featuring authentic NFT mandalas from the DruiD MagicaL TribE VisioN collection. Match pairs, solve math bonuses, play solo or online with 2–4 players worldwide. Free, no in-app purchases.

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
- **Anti-cheat**: The math bonus timer never pauses. Pause/Exit freeze the board, preview and turn clocks, but the math countdown keeps running; if it expires while paused or while the Exit prompt is open, that bonus counts as wrong and earns no points. No calculator, AI or external help.
- **Bonus points**: Hard math bonus +25 points, fun/progress only, no prize or discount claim.
- **Online multiplayer**: Solo on your device, or online 2–4 players worldwide with a room code and display name. No account, no chat.
- **Extra life**: Correct pairs in a row grant +1 life — Easy every 3, Medium every 5, Hard every 10. A miss or turn timeout resets that player's streak. Progress is shown below the board and a heart floats over the board when the extra life is earned.
- **Daily Mandala**: A featured mandala rotates every day, shown by artwork name.
- **Local Leaderboard**: Scores saved in your browser on this device.
- **Music**: Sound starts ON from the main screen (browser may need a first tap), Next track cycles AUM → DOUBTS? → ZEUS, continuous through play and game over, OFF to stop.
- **Pause / Exit**: Exit button next to Pause asks "Quit current game?" before returning to the entering lounge.
- **Shareable Score Cards**: Generate and share a visual score image with DruiD MagicaL TribE game information.

## Difficulties

- **Easy**: 8-second preview, 10 lives, 60-second turns (2+ players), 20-second math, no bonus points, +1 extra life every 3 correct pairs in a row.
- **Medium**: 2-second preview, 5 lives, 30-second turns, 8-second math, +1 extra life every 5 correct pairs in a row.
- **Hard (Bonus)**: 2-second preview, 5 lives, 30-second turns, 8-second math, bonus points (+25 per correct bonus), +1 extra life every 10 correct pairs in a row.

## How to Play

1. Enter your name (or choose from previous players).
2. Solo or online room, board size (16 / 24 / 36 cards), and difficulty (Easy / Medium / Hard).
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
