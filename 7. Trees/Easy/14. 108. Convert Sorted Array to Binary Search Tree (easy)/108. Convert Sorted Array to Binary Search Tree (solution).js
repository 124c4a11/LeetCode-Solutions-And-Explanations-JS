/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
function sortedArrayToBST(nums) {
  function buildBST(l, r) {
    if (l > r) return null;

    const midd = Math.floor(l + (r - l) / 2);

    return new TreeNode(
      nums[midd],
      buildBST(l, midd - 1),
      buildBST(midd + 1, r)
    );
  }

  return buildBST(0, nums.length - 1);
}
