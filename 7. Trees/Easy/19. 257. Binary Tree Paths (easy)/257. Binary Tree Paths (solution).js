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
 * @return {string[]}
 */
function binaryTreePaths(root) {
  const allPaths = [];
  const currPath = [];

  !function dfs(node = root) {
    if (!node) return;

    currPath.push(node.val);

    if (!node.left && !node.right) {
      allPaths.push(currPath.join('->'));
    } else {
      dfs(node.left);
      dfs(node.right);
    }

    currPath.pop();
  }();

  return allPaths;
}
