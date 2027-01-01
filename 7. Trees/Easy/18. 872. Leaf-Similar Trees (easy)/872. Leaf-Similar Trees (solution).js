/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {boolean}
 */
function leafSimilar(root1, root2) {
  const leafValues1 = [];
  const leafValues2 = [];

  function dfs(node, leafValues) {
    if (!node) return;

    if (!node.left && !node.right) {
      leafValues.push(node.val);
      return;
    }

    if (node.left) dfs(node.left, leafValues);
    if (node.right) dfs(node.right, leafValues);
  }

  dfs(root1, leafValues1);
  dfs(root2, leafValues2);

  if (leafValues1.length !== leafValues2.length) return false;

  for (let i = 0; i < leafValues1.length; i++) {
    if (leafValues1[i] !== leafValues2[i]) return false;
  }

  return true;
}
