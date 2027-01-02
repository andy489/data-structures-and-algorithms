// https://leetcode.com/problems/maximize-expression-of-three-elements/

// Solution: Two Largest and the Smallest — O(n) time, O(1) space
public class Solution {
    public int MaximizeExpressionOfThree(int[] nums) {
        int max1 = int.MinValue; // largest value
        int max2 = int.MinValue; // second largest value (counted with multiplicity)
        int min1 = int.MaxValue; // smallest value
        foreach (int x in nums) {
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
