/**
 * @param {character[][]} grid
 * @return {boolean}
 */
function canMakeSquare(grid) {
  const directions = [0, 0, 1, 1, 0];

  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      let whiteCnt = 0;
      let blackCnt = 0;
      for (let k = 0; k < 4; k++) {
        const currRow = r + directions[k];
        const currCol = c + directions[k + 1];

        if (grid[currRow][currCol] === "W") whiteCnt++;
        else blackCnt++;
      }

      if (whiteCnt !== blackCnt) return true;
    }
  }

  return false;
}
