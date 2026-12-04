"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { createGame, gameReducer, readScores } from "./game.mjs";
import { Mark } from "./marks";

const storageKey = "moth-and-ember:scores";
const players = { moth: "Moth", ember: "Ember", draw: "Draws" };
const axis = (index) => [Math.floor(index / 3), index % 3];

function WinLines({ lines }) {
  const centers = [17, 50, 83];
  return (
    <svg className="win-lines" viewBox="0 0 100 100" aria-hidden="true">
      {lines.map(([start, , end]) => {
        const [row1, col1] = axis(start);
        const [row2, col2] = axis(end);
        return <line key={start + ":" + end} pathLength="1" x1={centers[col1]} y1={centers[row1]} x2={centers[col2]} y2={centers[row2]} />;
      })}
    </svg>
  );
}

export default function Game() {
  const [game, dispatch] = useReducer(gameReducer, undefined, createGame);
  const [ready, setReady] = useState(false);
  const dialog = useRef(null);
  const cells = useRef([]);
  const { board, turn, outcome, scores } = game;
  const winningCells = outcome?.lines.flat() ?? [];
  const active = outcome?.winner ?? turn;
  const status = outcome
    ? outcome.winner === "draw" ? "It’s a draw" : `${players[outcome.winner]} wins`
    : `${players[turn]}’s turn`;
  const hint = outcome ? "Ready for a rematch?" : "Choose an open square.";

  useEffect(() => {
    try {
      dispatch({ type: "restore", scores: readScores(localStorage.getItem(storageKey)) });
    } catch {
      // The game still works when browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(scores));
    } catch {
      // The current scoreboard remains available in memory.
    }
  }, [ready, scores]);

  function moveFocus(event, index) {
    const [row, col] = axis(index);
    const directions = {
      ArrowLeft: row * 3 + (col + 2) % 3,
      ArrowRight: row * 3 + (col + 1) % 3,
      ArrowUp: ((row + 2) % 3) * 3 + col,
      ArrowDown: ((row + 1) % 3) * 3 + col,
    };
    if (!(event.key in directions) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    cells.current[directions[event.key]]?.focus();
  }

  function newGame() {
    dispatch({ type: "new" });
    cells.current[0]?.focus();
  }

  return (
    <div className="game frame" id="game" tabIndex={-1} data-active={active} data-result={outcome?.winner}>
      <div className="game-top">
        <div className="turn-mark"><Mark kind={active} /></div>
        <div className="turn-copy" role="status" aria-atomic="true">
          <h2>{status}</h2>
          <p>{hint}</p>
        </div>
        <button className="btn btn--ghost help" type="button" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
          <span aria-hidden="true">?</span> Rules
        </button>
      </div>

      <div className="board" role="group" aria-label="3 by 3 tic-tac-toe board">
        {board.map((mark, index) => {
          const [row, col] = axis(index);
          const unavailable = Boolean(mark || outcome);
          const winner = winningCells.includes(index);
          return (
            <button
              key={index}
              className="square"
              ref={(element) => { cells.current[index] = element; }}
              type="button"
              aria-label={`Row ${row + 1}, column ${col + 1}: ${mark ? players[mark] : "empty"}${winner ? ", winning square" : ""}`}
              aria-disabled={unavailable || undefined}
              data-mark={mark}
              data-won={winner || undefined}
              onClick={() => dispatch({ type: "play", index })}
              onKeyDown={(event) => moveFocus(event, index)}
            >
              {mark ? <Mark kind={mark} className="placed" /> : <span className="pip" aria-hidden="true" />}
              {!unavailable && <Mark kind={turn} className="preview" />}
            </button>
          );
        })}
        {outcome?.lines.length > 0 && <WinLines lines={outcome.lines} />}
      </div>

      <button className="btn btn--primary new-game" type="button" onClick={newGame}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 10a8 8 0 1 1 1.5 7M4 10V4m0 6h6" />
        </svg>
        New Game
      </button>

      <div className="scoreboard" aria-label="Scoreboard">
        <p className="score-title">Scoreboard</p>
        <dl>
          {["moth", "draw", "ember"].map((kind) => (
            <div className="score" key={kind} data-score={kind}>
              <dt><Mark kind={kind} /> {players[kind]}</dt>
              <dd>{scores[kind]}</dd>
            </div>
          ))}
        </dl>
      </div>

      <dialog ref={dialog} className="rules" aria-labelledby="rules-title">
        <h2 id="rules-title">Rules of the game</h2>
        <p>Moth goes first. Take turns choosing an open square on the same screen.</p>
        <p>Mark three in a row, column, or diagonal to win. A full board with no winner is a draw.</p>
        <p>Use Tab or the arrow keys to move around the board, then Enter or Space to place your mark.</p>
        <form method="dialog"><button className="btn btn--primary" type="submit" autoFocus>Back to game</button></form>
      </dialog>
    </div>
  );
}
