/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} original
 * @param {TreeNode} cloned
 * @param {TreeNode} target
 * @return {TreeNode}
 */

function getTargetCopy(original, cloned, target) {
  function dfs (originalNode, clonedNode) {
    if (!originalNode) return null;
    if (originalNode === target) return clonedNode;

    return dfs(originalNode.left, clonedNode.left)
      || dfs(originalNode.right, clonedNode.right);
  }

  return dfs(original, cloned);
}
