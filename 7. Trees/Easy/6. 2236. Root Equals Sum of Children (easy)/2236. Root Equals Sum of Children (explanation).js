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
 *
 * checkTree принимает корень бинарного дерева, состоящего ровно из трёх
 * узлов: корня, его левого потомка и его правого потомка.
 *
 * Возвращает true, если значение корневого узла равно сумме значений его
 * двух потомков, иначе возвращает false.
 *
 * Пример для:
 *   root = [10, 4, 6]
 * Результат:
 *   true
 * Пояснение:
 *   Значения корня, левого и правого потомков равны 10, 4 и 6
 *   соответственно.
 *
 *   10 = 4 + 6, поэтому возвращаем true.
 *
 *
 * Пример для:
 *   root = [5, 3, 1]
 * Результат:
 *   false
 * Пояснение:
 *   Значения корня, левого и правого потомков равны 5, 3 и 1
 *   соответственно.
 *
 *   5 != 3 + 1, поэтому возвращаем false.
 */
function checkTree(root) {

  // Сравниваем значение корня с суммой значений левого и правого потомков.
  //
  // Возвращаем true, если значения равны, иначе false.
  return root.val === root.left.val + root.right.val;
}
