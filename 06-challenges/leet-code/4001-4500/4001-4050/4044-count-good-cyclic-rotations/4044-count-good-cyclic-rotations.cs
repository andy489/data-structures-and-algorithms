// https://leetcode.com/problems/count-good-cyclic-rotations/

// Solution: Sliding Window over the Circular Array — O(n) time, O(1) space
public class Solution {
    public int CountGoodRotations(int[] nums) {
        int n = nums.Length;
        int half = n / 2;
        long total = 0;
        foreach (int x in nums) {
            total += x;
        }
        long firstHalf = 0; // sum of the first n/2 elements of the current rotation
        for (int i = 0; i < half; i++) {
            firstHalf += nums[i];
        }
        int result = 0;
        for (int r = 0; r < n; r++) {
            if (2 * firstHalf > total) { // first half > second half
                result++;
            }
            // rotate by one: drop nums[r] from the front half, take in nums[(r + half) % n]
            firstHalf += nums[(r + half) % n] - nums[r];
        }
        return result;
    }
}
