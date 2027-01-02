// https://leetcode.com/problems/longest-balanced-subarray-i/

// Solution: Fix the Start, Extend the End with a Balance Counter — O(n^2) time, O(V) space
class Solution {
    public int longestBalanced(int[] nums) {
        int n = nums.length;
        int maxVal = 0;
        for (int v : nums) {
            maxVal = Math.max(maxVal, v);
        }
        int[] seenForStart = new int[maxVal + 1]; // last start index for which the value was already seen
        Arrays.fill(seenForStart, -1);
        int best = 0;
        for (int i = 0; i < n; i++) {
            int balance = 0; // distinct evens - distinct odds in nums[i..j]
            for (int j = i; j < n; j++) {
                int v = nums[j];
                if (seenForStart[v] != i) {
                    seenForStart[v] = i;
                    if (v % 2 == 0) {
                        balance++;
                    } else {
                        balance--;
                    }
                }
                if (balance == 0) {
                    best = Math.max(best, j - i + 1);
                }
            }
        }
        return best;
    }
}
