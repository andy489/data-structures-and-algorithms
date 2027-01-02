// https://leetcode.com/problems/maximize-expression-of-three-elements/

// Solution: Two Largest and the Smallest — O(n) time, O(1) space
class Solution {
    public int maximizeExpressionOfThree(int[] nums) {
        int max1 = Integer.MIN_VALUE; // largest value
        int max2 = Integer.MIN_VALUE; // second largest value (counted with multiplicity)
        int min1 = Integer.MAX_VALUE; // smallest value
        for (int x : nums) {
            if (x > max1) {
                max2 = max1;
                max1 = x;
            } else if (x > max2) {
                max2 = x;
            }
            if (x < min1) {
                min1 = x;
            }
        }
        return max1 + max2 - min1;
    }
}
