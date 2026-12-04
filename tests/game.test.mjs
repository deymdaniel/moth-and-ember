import assert from "node:assert/strict";
import { test } from "node:test";
import { createGame, gameReducer, getOutcome, readScores } from "../app/game.mjs";

const play = (moves, state = createGame()) => moves.reduce(
  (game, index) => gameReducer(game, { type: "play", index }),
  state,
);

test("players alternate and occupied squares reject additional moves", () => {
  const state = play([4, 4, 0]);
  assert.equal(state.board[4], "moth");
  assert.equal(state.board[0], "ember");
  assert.equal(state.turn, "moth");
});

test("recognizes each horizontal, vertical, and diagonal line", () => {
  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (const line of winningLines) {
    const board = createGame().board;
    for (const index of line) board[index] = "moth";
    assert.deepEqual(getOutcome(board), { winner: "moth", lines: [line] });
  }
});

test("counts both players and draws once while New Game clears the board", () => {
  const mothWin = play([0, 3, 1, 4, 2]);
  assert.equal(mothWin.outcome.winner, "moth");
  assert.equal(play([5], mothWin), mothWin);

  const cleared = gameReducer(mothWin, { type: "new" });
  assert.deepEqual(cleared.board, Array(9).fill(null));
  assert.equal(cleared.turn, "moth");
  assert.deepEqual(cleared.scores, { moth: 1, ember: 0, draw: 0 });

  const emberWin = play([0, 3, 1, 4, 8, 5], cleared);
  assert.equal(emberWin.outcome.winner, "ember");
  const draw = play([0, 1, 2, 4, 3, 5, 7, 6, 8], gameReducer(emberWin, { type: "new" }));
  assert.equal(draw.outcome.winner, "draw");
  assert.deepEqual(draw.scores, { moth: 1, ember: 1, draw: 1 });
});

test("a final move can win along both diagonals on a full board", () => {
  const state = play([0, 1, 2, 3, 6, 5, 8, 7, 4]);
  assert.deepEqual(state.outcome, { winner: "moth", lines: [[0, 4, 8], [2, 4, 6]] });
  assert.equal(state.scores.moth, 1);
});

test("restores valid scores and tolerates malformed browser storage", () => {
  assert.deepEqual(readScores('{"moth":2,"ember":-1,"draw":"4"}'), { moth: 2, ember: 0, draw: 0 });
  assert.deepEqual(readScores("invalid"), createGame().scores);
});
