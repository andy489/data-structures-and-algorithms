// https://leetcode.com/problems/count-subarrays-with-distant-sums/

// Solution: Complement Counting with Prefix Sums and a Fenwick Tree — O(n log n) time, O(n) space
class Solution {
    public long distantSubarrays(int[] nums, int goal, int k) {
        int n = nums.length;
        long total = (long) n * (n + 1) / 2;
        if (k == 0) {
            return total;
        }

        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) {
            pre[i + 1] = pre[i] + nums[i];
        }

        long[] sorted = pre.clone();
        Arrays.sort(sorted);

        int[] tree = new int[n + 2];
        long close = 0;

        add(tree, upperBound(sorted, pre[0]));
        for (int j = 1; j <= n; j++) {
            long lo = pre[j] - ((long) goal + k - 1);
            long hi = pre[j] - ((long) goal - k + 1);
            close += query(tree, upperBound(sorted, hi)) - query(tree, upperBound(sorted, lo - 1));
            add(tree, upperBound(sorted, pre[j]));
        }

        return total - close;
    }

    // number of elements in sorted that are <= value
    private int upperBound(long[] sorted, long value) {
        int l = 0;
        int r = sorted.length;
        while (l < r) {
            int mid = (l + r) >>> 1;
            if (sorted[mid] <= value) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    }

    private void add(int[] tree, int idx) {
        // idx = upperBound >= 1 (value itself is always present in sorted)
        for (; idx < tree.length; idx += idx & -idx) {
            tree[idx]++;
        }
    }

    private int query(int[] tree, int idx) {
        int sum = 0;
        for (; idx > 0; idx -= idx & -idx) {
            sum += tree[idx];
        }
        return sum;
    }
}
