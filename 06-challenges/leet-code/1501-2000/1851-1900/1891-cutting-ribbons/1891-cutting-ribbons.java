// https://leetcode.com/problems/cutting-ribbons/

// Solution: Binary Search on Length — O(n log(max)) time, O(1) space
class Solution {
    public int maxLength(int[] ribbons, int k) {
        int max = 0;
        for (int r : ribbons) {
            max = Math.max(max, r);
        }
        int lo = 1, hi = max, ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (canCut(ribbons, k, mid)) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }

    private boolean canCut(int[] ribbons, int k, int len) {
        int pieces = 0;
        for (int r : ribbons) {
            pieces += r / len;
        }
        return pieces >= k;
    }
}
