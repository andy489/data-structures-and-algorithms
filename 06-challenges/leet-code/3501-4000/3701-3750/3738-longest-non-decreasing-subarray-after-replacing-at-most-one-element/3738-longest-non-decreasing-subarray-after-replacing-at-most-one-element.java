// https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/

// Solution: Prefix / Suffix Run Lengths — O(n) time, O(n) space
class Solution {
    public int longestSubarray(int[] nums) {
        int n = nums.length;
        int[] left = new int[n];
        int[] right = new int[n];

        for (int i = 0; i < n; ++i) {
            left[i] = (i > 0 && nums[i - 1] <= nums[i]) ? left[i - 1] + 1 : 1;
        }

        for (int i = n - 1; i >= 0; --i) {
            right[i] = (i < n - 1 && nums[i] <= nums[i + 1]) ? right[i + 1] + 1 : 1;
        }

        int ans = 1;

        for (int i = 0; i < n; ++i) {
            int l = i > 0 ? left[i - 1] : 0;
            int r = i < n - 1 ? right[i + 1] : 0;

            if (l > 0 && r > 0 && nums[i - 1] > nums[i + 1]) {
                ans = Math.max(ans, Math.max(l, r) + 1);
            } else {
                ans = Math.max(ans, l + r + 1);
            }
        }

        return ans;
    }
}

// Solution 2: Run-by-Run Scan — O(n) time, O(1) space
class Solution2 {
    public int longestSubarray(int[] nums) {
        int n = nums.length;
        int ans = 1;
        int prevLen = 0;
        int i = 0;

        while (i < n) {
            int j = i;
            while (j + 1 < n && nums[j] <= nums[j + 1]) {
                ++j;
            }
            int curLen = j - i + 1;
            ans = Math.max(ans, curLen);

            if (prevLen > 0) {
                int e = i - 1;
                ans = Math.max(ans, Math.max(prevLen, curLen) + 1);

                boolean canJoin = prevLen == 1 || nums[e - 1] <= nums[i]
                        || curLen == 1 || nums[e] <= nums[i + 1];
                if (canJoin) {
                    ans = Math.max(ans, prevLen + curLen);
                }
            }

            prevLen = curLen;
            i = j + 1;
        }

        return ans;
    }
}
