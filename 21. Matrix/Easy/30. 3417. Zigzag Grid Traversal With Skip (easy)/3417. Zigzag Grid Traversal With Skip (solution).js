/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function zigzagTraversal(grid) {
  const result = [];
  let shouldInclude = true;
  for (let r = 0; r < grid.length; r++) {
    if ((r & 1) === 1) grid[r].reverse();

    for (const num of grid[r]) {
      if (shouldInclude) result.push(num);

      shouldInclude = !shouldInclude;
    }
  }

  return result;
}
