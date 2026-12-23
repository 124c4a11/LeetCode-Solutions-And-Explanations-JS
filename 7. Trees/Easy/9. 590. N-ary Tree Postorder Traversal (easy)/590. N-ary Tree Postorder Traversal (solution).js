/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */

/**
 * @param {_Node|null} root
 * @return {number[]}
 */
function postorder(root) {
  const result = [];

  !function dfs(node = root) {
    if (!node) return;

    for (const child of node.children) dfs(child);

    result.push(node.val);
  }();

  return result;
}
