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
 * @return {TreeNode}
 */
function mergeTrees(root1, root2) {
  if (!root1 && !root2) return null;

  if (!root1) return root2;
  if (!root2) return root1;

  const mergedLeft = mergeTrees(root1.left, root2.left);
  const mergedRight = mergeTrees(root1.right, root2.right);

  const mergedNode = new TreeNode(
    root1.val + root2.val,
    mergedLeft,
    mergedRight
  );

  return mergedNode;
}
