// https://leetcode.com/problems/weighted-range-sum-queries/

// Solution: Two Fenwick Trees (sum of values, sum of index-weighted values) — O((n + q) log n) time, O(n) space
public class Solution {
    private void Add(long[] tree, int i, long delta) {
        for (i++; i < tree.Length; i += i & -i) {
            tree[i] += delta;
        }
    }

    // sum of positions 0..i
    private long Prefix(long[] tree, int i) {
        long sum = 0;
        for (i++; i > 0; i -= i & -i) {
            sum += tree[i];
        }
        return sum;
    }

    public IList<long> RangeWeightedSum(int[] nums, int[][] queries) {
        int n = nums.Length;
        long[] sumTree = new long[n + 1];      // sum of nums[i]
        long[] weightedTree = new long[n + 1]; // sum of i * nums[i]
        int[] cur = (int[]) nums.Clone();
        for (int i = 0; i < n; i++) {
            Add(sumTree, i, cur[i]);
            Add(weightedTree, i, (long) i * cur[i]);
        }
        List<long> ans = new List<long>();
        foreach (int[] q in queries) {
            if (q[0] == 1) {
                int idx = q[1];
                long delta = q[2] - cur[idx];
                cur[idx] = q[2];
                Add(sumTree, idx, delta);
                Add(weightedTree, idx, delta * idx);
            } else {
                int l = q[1];
                int r = q[2];
                long s = Prefix(sumTree, r) - Prefix(sumTree, l - 1);
                long t = Prefix(weightedTree, r) - Prefix(weightedTree, l - 1);
                ans.Add(t - (long) (l - 1) * s);
            }
        }
        return ans;
    }
}
