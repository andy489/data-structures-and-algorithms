// https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/

// Solution: Sort and Measure Gaps — O(n log n) time, O(1) extra space
class Solution {
    public int maxConsecutive(int bottom, int top, int[] special) {
        Arrays.sort(special);
        int n = special.length;
        int best = Math.max(special[0] - bottom, top - special[n - 1]);
        for (int i = 1; i < n; i++) {
            best = Math.max(best, special[i] - special[i - 1] - 1);
        }
        return best;
    }
}
