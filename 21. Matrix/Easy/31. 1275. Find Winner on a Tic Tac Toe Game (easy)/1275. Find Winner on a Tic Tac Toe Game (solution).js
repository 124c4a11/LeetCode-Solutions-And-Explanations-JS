/**
 * @param {number[][]} moves
 * @return {string}
 */
function tictactoe(moves) {
  const totalMoves = moves.length;

  const winConditionCounts = new Int32Array(8);
  for (let moveNdx = totalMoves - 1; moveNdx >= 0; moveNdx -= 2) {
    const r = moves[moveNdx][0];
    const c = moves[moveNdx][1];

    winConditionCounts[r]++;
    winConditionCounts[c + 3]++;

    if (r === c) winConditionCounts[6]++;
    if (r + c === 2)  winConditionCounts[7]++;

    if (
      winConditionCounts[r] === 3
      || winConditionCounts[c + 3] === 3
      || winConditionCounts[6] === 3
      || winConditionCounts[7] === 3
    ) return (moveNdx & 1) === 0 ? 'A' : 'B';
  }

  return totalMoves === 9 ? 'Draw' : 'Pending';
}
