// https://leetcode.com/problems/weighted-range-sum-queries/

// Solution: Two Fenwick Trees (sum of values, sum of index-weighted values) — O((n + q) log n) time, O(n) space
class Solution {
    private void add(long[] tree, int i, long delta) {
        for (i++; i < tree.length; i += i & -i) {
            tree[i] += delta;
        }
    }

    // sum of positions 0..i
    private long prefix(long[] tree, int i) {
        long sum = 0;
        for (i++; i > 0; i -= i & -i) {
            sum += tree[i];
        }
        return sum;
    }

    public List<Long> rangeWeightedSum(int[] nums, int[][] queries) {
        int n = nums.length;
        long[] sumTree = new long[n + 1];      // sum of nums[i]
        long[] weightedTree = new long[n + 1]; // sum of i * nums[i]
        int[] cur = nums.clone();
        for (int i = 0; i < n; i++) {
            add(sumTree, i, cur[i]);
            add(weightedTree, i, (long) i * cur[i]);
        }
        List<Long> ans = new ArrayList<>();
        for (int[] q : queries) {
            if (q[0] == 1) {
                int idx = q[1];
                long delta = q[2] - cur[idx];
                cur[idx] = q[2];
                add(sumTree, idx, delta);
                add(weightedTree, idx, delta * idx);
            } else {
                int l = q[1];
                int r = q[2];
                long s = prefix(sumTree, r) - prefix(sumTree, l - 1);
                long t = prefix(weightedTree, r) - prefix(weightedTree, l - 1);
                ans.add(t - (long) (l - 1) * s);
            }
        }
        return ans;
    }
}
