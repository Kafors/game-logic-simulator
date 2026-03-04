/**
 * Validates chess move
 * @param {"pawn"|"rook"|"knight"|"bishop"|"queen"|"king"} piece
 * @param {string} from e.g. "e2"
 * @param {string} to e.g. "e4"
 * @returns {boolean}
 */
export function validateChessMove(piece, from, to) {
  const parse = pos => ({
    col: pos.charCodeAt(0) - 97,
    row: Number(pos[1]) - 1
  });

  const f = parse(from);
  const t = parse(to);

  const dx = Math.abs(f.col - t.col);
  const dy = Math.abs(f.row - t.row);

  switch (piece) {
    case "pawn":
      return dx === 0 && (dy === 1 || dy === 2);
    case "rook":
      return dx === 0 || dy === 0;
    case "knight":
      return (dx === 2 && dy === 1) || (dx === 1 && dy === 2);
    case "bishop":
      return dx === dy;
    case "queen":
      return dx === dy || dx === 0 || dy === 0;
    case "king":
      return dx <= 1 && dy <= 1;
    default:
      return false;
  }
}