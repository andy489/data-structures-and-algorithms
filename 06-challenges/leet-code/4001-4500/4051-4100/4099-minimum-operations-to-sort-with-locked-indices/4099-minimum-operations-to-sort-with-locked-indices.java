// https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/

// Solution: Forced Unlocks plus Inversion Count with a Fenwick Tree — O(n log n) time, O(n) space
class Solution {
    public int minOperations(int[] nums, int[] locked, int k) {
        int n = nums.length;

        int unlocks = 0;
        int prefixMax = 0;
        for (int i = 0; i < n; i++) {
            // a locked index may stay locked only if it is a fixed point that splits the array
            if (locked[i] == 1 && !(nums[i] == i + 1 && prefixMax == i)) {
                unlocks++;
            }
            prefixMax = Math.max(prefixMax, nums[i]);
        }
        if (unlocks > k) {
            return -1;
        }

        int[] tree = new int[n + 1];
        long inversions = 0;
        for (int i = 0; i < n; i++) {
            int seenNotGreater = 0;
            for (int x = nums[i]; x > 0; x -= x & -x) {
                seenNotGreater += tree[x];
            }
            inversions += i - seenNotGreater;
            for (int x = nums[i]; x <= n; x += x & -x) {
                tree[x]++;
            }
        }

        return (int) (unlocks + inversions);
    }
}
