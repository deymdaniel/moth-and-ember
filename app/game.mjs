const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export const emptyScores = { moth: 0, ember: 0, draw: 0 };

export function createGame() {
  return {
    board: Array(9).fill(null),
    turn: "moth",
    outcome: null,
    scores: emptyScores,
  };
}

export function readScores(value) {
  try {
    const scores = JSON.parse(value);
    return Object.fromEntries(
      Object.keys(emptyScores).map((key) => [
        key,
        Number.isSafeInteger(scores?.[key]) && scores[key] > 0 ? scores[key] : 0,
      ]),
    );
  } catch {
    return emptyScores;
  }
}

export function getOutcome(board) {
  const wins = lines.filter(([a, b, c]) => board[a] && board[a] === board[b] && board[b] === board[c]);
  if (wins.length) return { winner: board[wins[0][0]], lines: wins };
  return board.every(Boolean) ? { winner: "draw", lines: [] } : null;
}

export function gameReducer(state, action) {
  switch (action.type) {
    case "restore":
      return { ...state, scores: action.scores };
    case "new":
      return { ...createGame(), scores: state.scores };
    case "play": {
      const { index } = action;
      if (state.outcome || !Number.isInteger(index) || index < 0 || index > 8 || state.board[index]) {
        return state;
      }
      const board = [...state.board];
      board[index] = state.turn;
      const outcome = getOutcome(board);
      const scores = outcome
        ? { ...state.scores, [outcome.winner]: state.scores[outcome.winner] + 1 }
        : state.scores;
      return { board, outcome, scores, turn: state.turn === "moth" ? "ember" : "moth" };
    }
    default:
      return state;
  }
}
