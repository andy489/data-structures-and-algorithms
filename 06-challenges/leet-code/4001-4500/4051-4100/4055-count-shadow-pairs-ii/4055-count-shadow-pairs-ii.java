// https://leetcode.com/problems/count-shadow-pairs-ii/

// Solution: Divide and Conquer on Indices + Fenwick Tree — O(n log^2 n) time, O(n) space
class Solution {
    private int[] rank;
    private int[] succ;
    private int[] pred;
    private int[] nxt;
    private int[] prv;
    private int[] tree;
    private int inf;

    public int shadowPairs(int[] nums) {
        int n = nums.length;
        int[] sortedVals = nums.clone();
        Arrays.sort(sortedVals);
        int m = 0;
        for (int i = 0; i < n; i++) {
            if (i == 0 || sortedVals[i] != sortedVals[i - 1]) {
                sortedVals[m++] = sortedVals[i];
            }
        }

        rank = new int[n];
        for (int i = 0; i < n; i++) {
            rank[i] = Arrays.binarySearch(sortedVals, 0, m, nums[i]);
        }
        inf = m;
        succ = new int[n];
        pred = new int[n];
        nxt = new int[n];
        prv = new int[n];
        tree = new int[m + 2];

        return (int) solve(0, n - 1);
    }

    private long solve(int lo, int hi) {
        if (lo >= hi) {
            return 0;
        }
        int mid = (lo + hi) >>> 1;
        long result = solve(lo, mid) + solve(mid + 1, hi);

        // left half: succ[i] = smallest rank > rank[i] among (i, mid]
        int leftSize = mid - lo + 1;
        long[] keys = new long[leftSize];
        for (int t = 0; t < leftSize; t++) {
            int idx = lo + t;
            keys[t] = (long) rank[idx] * (rank.length + 1) + (rank.length - idx);
        }
        Arrays.sort(keys);
        int[] order = new int[leftSize];
        int[] leftRanks = new int[leftSize];
        for (int t = 0; t < leftSize; t++) {
            order[t] = rank.length - (int) (keys[t] % (rank.length + 1));
            leftRanks[t] = rank[order[t]];
        }
        link(order);
        for (int i = lo; i <= mid; i++) {
            succ[i] = nxt[i] != -1 ? rank[nxt[i]] : inf;
            unlink(i);
        }

        // right half: pred[j] = largest rank < rank[j] among [mid + 1, j)
        int rightSize = hi - mid;
        long[] rkeys = new long[rightSize];
        for (int t = 0; t < rightSize; t++) {
            int idx = mid + 1 + t;
            rkeys[t] = (long) rank[idx] * (rank.length + 1) + (rank.length - idx);
        }
        Arrays.sort(rkeys);
        int[] rorder = new int[rightSize];
        for (int t = 0; t < rightSize; t++) {
            rorder[t] = rank.length - (int) (rkeys[t] % (rank.length + 1));
        }
        link(rorder);
        for (int j = hi; j > mid; j--) {
            pred[j] = prv[j] != -1 ? rank[prv[j]] : -1;
            unlink(j);
        }

        // pairs with pred[j] <= rank[i] < rank[j] <= succ[i]
        // = #(pred[j] <= rank[i] < rank[j]) - #(rank[i] >= pred[j] and succ[i] < rank[j])
        for (int j = mid + 1; j <= hi; j++) {
            result += lowerBound(leftRanks, rank[j]) - lowerBound(leftRanks, pred[j]);
        }

        long[] succKeys = new long[leftSize];
        for (int t = 0; t < leftSize; t++) {
            succKeys[t] = (long) succ[lo + t] * (rank.length + 1) + (lo + t);
        }
        Arrays.sort(succKeys);
        long[] rankKeys = new long[rightSize];
        for (int t = 0; t < rightSize; t++) {
            int idx = mid + 1 + t;
            rankKeys[t] = (long) rank[idx] * (rank.length + 1) + idx;
        }
        Arrays.sort(rankKeys);

        int ptr = 0;
        int added = 0;
        for (int t = 0; t < rightSize; t++) {
            int j = (int) (rankKeys[t] % (rank.length + 1));
            while (ptr < leftSize && succKeys[ptr] / (rank.length + 1) < rank[j]) {
                int i = (int) (succKeys[ptr] % (rank.length + 1));
                add(rank[i], 1);
                added++;
                ptr++;
            }
            int below = pred[j] > 0 ? countBelow(pred[j]) : 0;
            result -= added - below;
        }
        for (int t = 0; t < ptr; t++) {
            int i = (int) (succKeys[t] % (rank.length + 1));
            add(rank[i], -1);
        }

        return result;
    }

    private void link(int[] order) {
        for (int t = 0; t < order.length; t++) {
            nxt[order[t]] = t + 1 < order.length ? order[t + 1] : -1;
            prv[order[t]] = t > 0 ? order[t - 1] : -1;
        }
    }

    private void unlink(int i) {
        if (prv[i] != -1) {
            nxt[prv[i]] = nxt[i];
        }
        if (nxt[i] != -1) {
            prv[nxt[i]] = prv[i];
        }
    }

    // number of elements in sorted that are < value
    private int lowerBound(int[] sorted, int value) {
        int l = 0;
        int r = sorted.length;
        while (l < r) {
            int mid = (l + r) >>> 1;
            if (sorted[mid] < value) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    }

    private void add(int rankIdx, int delta) {
        for (int idx = rankIdx + 1; idx < tree.length; idx += idx & -idx) {
            tree[idx] += delta;
        }
    }

    // number of added ranks strictly smaller than bound
    private int countBelow(int bound) {
        int sum = 0;
        for (int idx = bound; idx > 0; idx -= idx & -idx) {
            sum += tree[idx];
        }
        return sum;
    }
}
