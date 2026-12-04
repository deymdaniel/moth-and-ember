# Moth & Ember

A local two-player tic-tac-toe game built with React and Next.js. Share one screen and play as Moth or Ember. Three in a row wins. A full board with no winner is a draw.

- **New Game** clears the board and gives Moth the first move.
- The scoreboard tracks both players’ wins and draws in the current browser.
- Use Tab or the arrow keys to move between squares. Press Enter or Space to place a mark.
- The game respects reduced motion. No login, backend, or environment variables are needed.

[Play Moth & Ember](https://moth-and-ember.vercel.app)

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm test` for the game-logic tests and `npm run build` to create the static site in `out/`.

## Artwork

The luna moth is an adapted public-domain illustration by R. P. Nodder from *The Zoological Miscellany* (1815). The game marks were drawn for this project. [Illustration source](https://commons.wikimedia.org/wiki/File:ActiasLuna.jpg)

## Screenshots

[Desktop](submission/01-desktop.png) · [Winning round](submission/02-winning-round.png) · [Mobile](submission/03-mobile.png) · [18-second demo](submission/04-demo.mp4)
