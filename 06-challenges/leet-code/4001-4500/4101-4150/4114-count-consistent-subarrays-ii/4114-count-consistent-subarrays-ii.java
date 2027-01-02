// https://leetcode.com/problems/count-consistent-subarrays-ii/

// Solution: Count by the Leftmost Minimum with Per-Bit Blockers — O(n log V) time, O(n) space
class Solution {
    public long countConsistent(int[] nums) {
        int n = nums.length;
        int bits = 20; // nums[i] <= 10^6 < 2^20
        int[] left = new int[n];
        int[] lastUnset = new int[bits];
        Arrays.fill(lastUnset, -1);
        HashMap<Integer, Integer> lastIndexByVal = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int v = nums[i];
            int l = lastIndexByVal.getOrDefault(v, -1);
            for (int b = 0; b < bits; b++) {
                if (((v >> b) & 1) == 1) {
                    l = Math.max(l, lastUnset[b]);
                } else {
                    lastUnset[b] = i;
                }
            }
            left[i] = l;
            lastIndexByVal.put(v, i);
        }
        long ans = 0;
        int[] nextUnset = new int[bits];
        Arrays.fill(nextUnset, n);
        for (int i = n - 1; i >= 0; i--) {
            int v = nums[i];
            int r = n;
            for (int b = 0; b < bits; b++) {
                if (((v >> b) & 1) == 1) {
                    r = Math.min(r, nextUnset[b]);
                } else {
                    nextUnset[b] = i;
                }
            }
            ans += (long) (i - left[i]) * (r - i);
        }
        return ans;
    }
}
