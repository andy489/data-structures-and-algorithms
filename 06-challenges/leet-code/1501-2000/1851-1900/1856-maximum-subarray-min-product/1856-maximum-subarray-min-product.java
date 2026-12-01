// https://leetcode.com/problems/maximum-subarray-min-product/

// Solution: Monotonic Stack + Prefix Sums — O(n) time, O(n) space
class Solution {
    public int maxSumMinProduct(int[] nums) {
        int n = nums.length;
        final int MOD = 1_000_000_007;

        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + nums[i];
        }

        int[] left = new int[n];   // index of nearest smaller to the left
        int[] right = new int[n];  // index of nearest smaller-or-equal to the right
        int[] stack = new int[n];
        int top = -1;

        for (int i = 0; i < n; i++) {
            while (top >= 0 && nums[stack[top]] >= nums[i]) {
                top--;
            }
            left[i] = top < 0 ? -1 : stack[top];
            stack[++top] = i;
        }

        top = -1;
        for (int i = n - 1; i >= 0; i--) {
            while (top >= 0 && nums[stack[top]] > nums[i]) {
                top--;
            }
            right[i] = top < 0 ? n : stack[top];
            stack[++top] = i;
        }

        long ans = 0;
        for (int i = 0; i < n; i++) {
            long sum = prefix[right[i]] - prefix[left[i] + 1];
            long minProduct = (long) nums[i] * sum;
            if (minProduct > ans) {
                ans = minProduct;
            }
        }

        return (int) (ans % MOD);
    }
}
