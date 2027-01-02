// https://leetcode.com/problems/valid-prefix-sum-rearrangement/

// Solution: Sort and Repair the Single Bad Prefix — O(n log n) time, O(1) extra space
class Solution {
    public int[] rearrangeArray(int[] nums, long k) {
        int n = nums.length;
        long total = 0;
        for (int x : nums) {
            total += x;
        }
        if (total == k) {
            return new int[0];
        }
        Arrays.sort(nums);
        long prefix = 0;
        int i = -1; // index where the prefix sum equals k
        for (int idx = 0; idx < n; idx++) {
            prefix += nums[idx];
            if (prefix == k) {
                i = idx;
                break;
            }
        }
        if (i == -1) {
            return nums;
        }
        // here total > k, so i < n - 1
        if (nums[n - 1] != nums[i]) {
            swap(nums, i, n - 1);
            return nums;
        }
        // nums[i..n-1] are all the maximum value: pull it in front of the last smaller element
        int p = i - 1;
        while (p >= 0 && nums[p] == nums[i]) {
            p--;
        }
        if (p < 0) {
            return new int[0];
        }
        swap(nums, p, n - 1);
        return nums;
    }

    private void swap(int[] nums, int a, int b) {
        int tmp = nums[a];
        nums[a] = nums[b];
        nums[b] = tmp;
    }
}
