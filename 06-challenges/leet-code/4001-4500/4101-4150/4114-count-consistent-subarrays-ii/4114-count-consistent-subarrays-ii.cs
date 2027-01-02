// https://leetcode.com/problems/count-consistent-subarrays-ii/

// Solution: Count by the Leftmost Minimum with Per-Bit Blockers — O(n log V) time, O(n) space
public class Solution {
    public long CountConsistent(int[] nums) {
        int n = nums.Length;
        int bits = 20; // nums[i] <= 10^6 < 2^20
        int[] left = new int[n];
        int[] lastUnset = new int[bits];
        Array.Fill(lastUnset, -1);
        Dictionary<int, int> lastIndexByVal = new Dictionary<int, int>();
        for (int i = 0; i < n; i++) {
            int v = nums[i];
            int l = lastIndexByVal.ContainsKey(v) ? lastIndexByVal[v] : -1;
            for (int b = 0; b < bits; b++) {
                if (((v >> b) & 1) == 1) {
                    l = Math.Max(l, lastUnset[b]);
                } else {
                    lastUnset[b] = i;
                }
            }
            left[i] = l;
            lastIndexByVal[v] = i;
        }
        long ans = 0;
        int[] nextUnset = new int[bits];
        Array.Fill(nextUnset, n);
        for (int i = n - 1; i >= 0; i--) {
            int v = nums[i];
            int r = n;
            for (int b = 0; b < bits; b++) {
                if (((v >> b) & 1) == 1) {
                    r = Math.Min(r, nextUnset[b]);
                } else {
                    nextUnset[b] = i;
                }
            }
            ans += (long) (i - left[i]) * (r - i);
        }
        return ans;
    }
}
