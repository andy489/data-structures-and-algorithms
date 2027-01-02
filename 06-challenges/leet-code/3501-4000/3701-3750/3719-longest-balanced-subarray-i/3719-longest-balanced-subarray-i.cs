// https://leetcode.com/problems/longest-balanced-subarray-i/

// Solution: Fix the Start, Extend the End with a Balance Counter — O(n^2) time, O(V) space
public class Solution {
    public int LongestBalanced(int[] nums) {
        int n = nums.Length;
        int maxVal = 0;
        foreach (int v in nums) {
            maxVal = Math.Max(maxVal, v);
        }
        int[] seenForStart = new int[maxVal + 1]; // last start index for which the value was already seen
        Array.Fill(seenForStart, -1);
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
                    best = Math.Max(best, j - i + 1);
                }
            }
        }
        return best;
    }
}
