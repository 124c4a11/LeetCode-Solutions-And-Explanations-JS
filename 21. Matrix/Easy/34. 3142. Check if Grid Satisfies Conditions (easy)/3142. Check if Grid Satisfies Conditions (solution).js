/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function satisfiesConditions(grid) {
  const ROWS = grid.length;
  const COLS = grid[0].length;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (
        r + 1 < ROWS
        && grid[r][c] !== grid[r + 1][c]
      ) return false;

      if (
        c + 1 < COLS
        && grid[r][c] === grid[r][c + 1]
      ) return false;
    }
  }

  return true;
}
