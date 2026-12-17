// https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/

// Solution: Window ANDs + Subset DP over 17 Bits — O(n + 2^B * B) time, O(2^B + n) space
class Solution {
    public int minSetBits(int[] nums, int k) {
        int n = nums.length;
        int B = 17;
        int full = (1 << B) - 1;

        // pre[i] = AND of nums[blockStart..i], suf[i] = AND of nums[i..blockEnd]
        int[] pre = new int[n];
        int[] suf = new int[n];
        for (int i = 0; i < n; i++) {
            pre[i] = (i % k == 0) ? nums[i] : (pre[i - 1] & nums[i]);
        }
        for (int i = n - 1; i >= 0; i--) {
            suf[i] = (i == n - 1 || (i + 1) % k == 0) ? nums[i] : (suf[i + 1] & nums[i]);
        }

        // has[c] = true if some window AND is a subset of mask c
        boolean[] has = new boolean[full + 1];
        for (int i = 0; i + k <= n; i++) {
            has[suf[i] & pre[i + k - 1]] = true;
        }
        for (int b = 0; b < B; b++) {
            for (int m = 0; m <= full; m++) {
                if ((m & (1 << b)) != 0 && has[m ^ (1 << b)]) {
                    has[m] = true;
                }
            }
        }

        // y is valid iff no window AND is a subset of ~y
        int ans = -1;
        for (int y = 1; y <= full; y++) {
            if (!has[full ^ y]) {
                int bits = Integer.bitCount(y);
                if (ans == -1 || bits < ans) {
                    ans = bits;
                }
            }
        }
        return ans;
    }
}
