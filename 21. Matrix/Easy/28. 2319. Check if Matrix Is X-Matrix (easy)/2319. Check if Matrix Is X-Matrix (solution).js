/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function checkXMatrix(grid) {
  const n = grid.length;

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const isOnMainDiagonal = r === c;
      const isOnAntiDiagonal = r + c === n - 1;
      const isOnDiagonal = isOnMainDiagonal || isOnAntiDiagonal;

      if (isOnDiagonal) {
        if (grid[r][c] === 0) return false;
      } else {
        if (grid[r][c] !== 0) return false;
      }
    }
  }

  return true;
}
