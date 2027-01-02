// https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/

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
 * @return {number}
 */
var averageOfSubtree = function(root) {
    let matches = 0;

    // returns [sum of subtree, number of nodes in subtree]
    const dfs = (node) => {
        if (node === null) {
            return [0, 0];
        }
        const [leftSum, leftCount] = dfs(node.left);
        const [rightSum, rightCount] = dfs(node.right);
        const sum = leftSum + rightSum + node.val;
        const count = leftCount + rightCount + 1;
        if (node.val === Math.floor(sum / count)) {
            matches++;
        }
        return [sum, count];
    };

    dfs(root);
    return matches;
};
