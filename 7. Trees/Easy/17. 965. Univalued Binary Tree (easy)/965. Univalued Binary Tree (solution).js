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
 * @return {boolean}
 */
function isUnivalTree(root) {
  if (!root) return true;

  const rootVal = root.val;

  function dfs(node) {
    if (!node) return true;

    return node.val === rootVal
      && dfs(node.left)
      && dfs(node.right);
  }

  return dfs(root);
}
