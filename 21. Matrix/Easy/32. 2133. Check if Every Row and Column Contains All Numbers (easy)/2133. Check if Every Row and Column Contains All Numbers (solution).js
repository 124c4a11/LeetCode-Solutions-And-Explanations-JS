/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
function checkValid(matrix) {
  const n = matrix.length;

  for (let r = 0; r < n; r++) {
    const rowValToSeen = new Array(n + 1);
    const colValToSeen = new Array(n + 1);
    for (let c = 0; c < n; c++) {
      const rowVal = matrix[r][c];
      const colVal = matrix[c][r];

      if (
        rowValToSeen[rowVal]
        || colValToSeen[colVal]
      ) return false;

      rowValToSeen[rowVal] = true;
      colValToSeen[colVal] = true;
    }
  }

  return true;
}
