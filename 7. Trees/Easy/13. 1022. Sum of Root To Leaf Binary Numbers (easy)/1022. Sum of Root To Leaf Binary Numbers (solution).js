/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
function sumRootToLeaf(root) {
  function dfs(node, binaryNum) {
    if (!node) return 0;

    const { val, left, right } = node;

    binaryNum = (binaryNum << 1) | val;

    if (!left && !right) return binaryNum;

    return dfs(left, binaryNum) + dfs(right, binaryNum);
  }

  return dfs(root, 0);
}
