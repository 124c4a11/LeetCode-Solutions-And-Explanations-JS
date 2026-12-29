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
 * @return {number[]}
 */
function averageOfLevels(root) {
  const averages = [];
  const q = new Queue([root]);
  while (!q.isEmpty()) {
    const levelSize = q.size();

    let levelSum = 0;
    for (let i = 0; i < levelSize; i++) {
      const node = q.dequeue();

      levelSum += node.val;

      if (node.left) q.enqueue(node.left);
      if (node.right) q.enqueue(node.right);
    }

    averages.push(levelSum / levelSize);
  }

  return averages;
}
