/**
 * @param {number[][]} mat
 * @param {number[][]} target
 * @return {boolean}
 */
function findRotation(mat, target) {
  for (let rotationCnt = 0; rotationCnt < 4; rotationCnt++) {
    rotate(mat);

    if (isEqual(mat, target)) return true;
  }

  return false;
}

function rotate(matrix) {
  const n = matrix.length;

  for (let r = 0; r < n >> 1; r++) {
    for (let c = 0; c < (n + 1) >> 1; c++) {
      [
        matrix[r][c],
        matrix[n - 1 - c][r],
        matrix[n - 1 - r][n - 1 - c],
        matrix[c][n - 1 - r]
      ] = [
          matrix[n - 1 - c][r],
          matrix[n - 1 - r][n - 1 - c],
          matrix[c][n - 1 - r],
          matrix[r][c]
        ];
    }
  }
}

function isEqual(matrixA, matrixB) {
  const n = matrixA.length;

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrixA[r][c] !== matrixB[r][c]) {
        return false;
      }
    }
  }

  return true;
}
