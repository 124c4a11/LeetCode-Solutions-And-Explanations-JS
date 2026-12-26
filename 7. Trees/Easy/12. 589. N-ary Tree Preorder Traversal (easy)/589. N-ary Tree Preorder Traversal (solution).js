/**
 * // Definition for a _Node.
 * function _Node(val, children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */

/**
 * @param {_Node|null} root
 * @return {number[]}
 */
function preorder(root) {
  const result = [];

  !function dfs(node = root) {
    if (!node) return;

    result.push(node.val);

    for (const child of node.children) dfs(child);
  }();

  return result;
}
