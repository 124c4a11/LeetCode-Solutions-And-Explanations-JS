/**
 * @param {number[][]} nums
 * @return {number}
 */
function diagonalPrime(nums) {
  const n = nums.length;

  let maxPrime = 0;
  for (let i = 0; i < n; i++) {
    const mainDiagonalElem = nums[i][i];
    if (mainDiagonalElem > maxPrime) {
      if (isPrime(mainDiagonalElem)) maxPrime =  mainDiagonalElem;
    }

    const antiDiagonalElem = nums[i][n - i - 1];
    if (antiDiagonalElem > maxPrime) {
      if (isPrime(antiDiagonalElem)) maxPrime = antiDiagonalElem;
    }
  }

  return maxPrime;
}

function isPrime(x) {
  if (x < 2) return false;
  if (x === 2) return true;
  if (x % 2 === 0) return false;

  for (let d = 3; d <= Math.sqrt(x); d++) {
    if (x % d === 0) return false;
  }

  return true;
}
