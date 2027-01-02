// https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/

// Solution: Sort and Measure Gaps — O(n log n) time, O(1) extra space
public class Solution {
    public int MaxConsecutive(int bottom, int top, int[] special) {
        Array.Sort(special);
        int n = special.Length;
        int best = Math.Max(special[0] - bottom, top - special[n - 1]);
        for (int i = 1; i < n; i++) {
            best = Math.Max(best, special[i] - special[i - 1] - 1);
        }
        return best;
    }
}
