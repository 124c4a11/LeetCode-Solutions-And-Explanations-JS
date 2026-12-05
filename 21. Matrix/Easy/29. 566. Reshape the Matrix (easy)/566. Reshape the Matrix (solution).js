/**
 * @param {number[][]} mat
 * @param {number} r
 * @param {number} c
 * @return {number[][]}
 */
function matrixReshape(mat, r, c) {
  const ROWS = mat.length;
  const COLS = mat[0].length;

  if (ROWS * COLS !== r * c) return mat;

  const reshapedMatrix = Array.from(
    { length: r },() => new Array(c)
  );
  let linearNdx = 0;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const nr = Math.floor(linearNdx / c);
      const nc = linearNdx % c;

      reshapedMatrix[nr][nc] = mat[row][col];
      linearNdx++;
    }
  }

  return reshapedMatrix;
}
