/**
 * @param {number[][]} img
 * @return {number[][]}
 */
function imageSmoother(img) {
  const ROWS = img.length;
  const COLS = img[0].length;

  const result = Array.from(
    { length: ROWS },
    () => new Array(COLS)
  );
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      let sum = 0;
      let validCellCount = 0;
      for (let neighborR = r - 1; neighborR <= r + 1; neighborR++) {
        for (let neighborC = c - 1; neighborC <= c + 1; neighborC++) {
          if (
            neighborR >= 0
            && neighborR < ROWS
            && neighborC >= 0
            && neighborC < COLS
          ) {
            validCellCount++;
            sum += img[neighborR][neighborC];
          }
        }
      }

      result[r][c] = Math.floor(sum / validCellCount);
    }
  }

  return result;
}
