/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
function isToeplitzMatrix(matrix) {
  const ROWS = matrix.length;
  const COLS = matrix[0].length;

  for (let r = 1; r < ROWS; r++) {
    for (let c = 1; c < COLS; c++) {
      if ( matrix[r - 1][c - 1] !== matrix[r][c]) {
        return false;
      }
    }
  }

  return true;
}
