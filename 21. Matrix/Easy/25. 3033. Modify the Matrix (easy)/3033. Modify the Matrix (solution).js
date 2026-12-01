/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
function modifiedMatrix(matrix) {
  const ROWS = matrix.length;
  const COLS = matrix[0].length;

  for (let c = 0; c < COLS; c++) {
    let maxInCol = 0;
    for (let r = 0; r < ROWS; r++) {
      maxInCol = Math.max(maxInCol, matrix[r][c]);
    }

    for (let r = 0; r < ROWS; r++) {
      if (matrix[r][c] == -1) matrix[r][c] = maxInCol;
    }
  }

  return matrix;
}
