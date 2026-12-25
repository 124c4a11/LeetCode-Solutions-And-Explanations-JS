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
 * @return {TreeNode}
 */
function increasingBST(root) {
  const dummy = new TreeNode(0);
  let prev = dummy;

  !function dfs(curr = root) {
    if (!curr) return;

    dfs(curr.left);

    prev.right = curr;
    curr.left = null;
    prev = curr;

    dfs(curr.right);
  }();

  return dummy.right;
}
