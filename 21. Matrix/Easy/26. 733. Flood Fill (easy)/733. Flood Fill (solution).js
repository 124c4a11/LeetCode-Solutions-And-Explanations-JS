/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
function floodFill(image, sr, sc, color) {
  const ROWS = image.length;
  const COLS = image[0].length;

  const originalColor = image[sr][sc];

  if (originalColor === color) return image;

  !function dfs(r, c) {
    if (
      Math.min(r, c) < 0
      || r === ROWS
      || c === COLS
      || image[r][c] !== originalColor
    ) return;

    image[r][c] = color;

    dfs(r + 1, c)
    dfs(r - 1, c)
    dfs(r, c + 1)
    dfs(r, c - 1)
  }(sr, sc);

  return image;
}
