// https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/

// Solution: Prefix/Suffix Runs — O(n) time, O(n) space
class Solution {
    public int longestArithmetic(int[] nums) {
        int n = nums.length;

        // left[i]  = length of the longest arithmetic subarray ending at i
        // right[i] = length of the longest arithmetic subarray starting at i
        int[] left = new int[n];
        int[] right = new int[n];
        left[0] = 1;
        left[1] = 2;
        for (int i = 2; i < n; i++) {
            if (nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]) {
                left[i] = left[i - 1] + 1;
            } else {
                left[i] = 2;
            }
        }
        right[n - 1] = 1;
        right[n - 2] = 2;
        for (int i = n - 3; i >= 0; i--) {
            if (nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1]) {
                right[i] = right[i + 1] + 1;
            } else {
                right[i] = 2;
            }
        }

        int ans = 0;
        for (int i = 0; i < n; i++) {
            ans = Math.max(ans, Math.max(left[i], right[i]));
        }

        for (int i = 0; i < n; i++) {
            // replace nums[i] to extend the run ending at i - 1
            if (i > 0) {
                ans = Math.max(ans, left[i - 1] + 1);
            }
            // replace nums[i] to extend the run starting at i + 1
            if (i < n - 1) {
                ans = Math.max(ans, right[i + 1] + 1);
            }
            // replace nums[i] to join the run ending at i - 1 with the run starting at i + 1
            if (i > 0 && i < n - 1) {
                int span = nums[i + 1] - nums[i - 1];
                if (span % 2 == 0) {
                    int d = span / 2;
                    int l = 1;
                    if (left[i - 1] >= 2 && nums[i - 1] - nums[i - 2] == d) {
                        l = left[i - 1];
                    }
                    int r = 1;
                    if (right[i + 1] >= 2 && nums[i + 2] - nums[i + 1] == d) {
                        r = right[i + 1];
                    }
                    ans = Math.max(ans, l + r + 1);
                }
            }
        }
        return ans;
    }
}
