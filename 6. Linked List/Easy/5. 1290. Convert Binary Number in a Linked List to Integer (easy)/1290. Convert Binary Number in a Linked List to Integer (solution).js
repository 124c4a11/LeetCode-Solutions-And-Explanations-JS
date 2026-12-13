/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {number}
 */
function getDecimalValue(head) {
  let decimalResult = 0;
  let currNode = head;
  while (currNode !== null) {
    decimalResult = (decimalResult << 1) | currNode.val;
    currNode = currNode.next;
  }

  return decimalResult;
}
