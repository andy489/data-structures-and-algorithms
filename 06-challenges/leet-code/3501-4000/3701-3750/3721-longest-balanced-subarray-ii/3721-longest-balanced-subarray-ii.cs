// https://leetcode.com/problems/longest-balanced-subarray-ii/

// Solution: Sweep the Right End + Segment Tree (Range Add, Leftmost Zero) — O(n log n) time, O(n + V) space
public class Solution {
    private int[] minVal;
    private int[] maxVal;
    private int[] lazy;

    private void Apply(int node, int delta) {
        minVal[node] += delta;
        maxVal[node] += delta;
        lazy[node] += delta;
    }

    private void Push(int node) {
        if (lazy[node] != 0) {
            Apply(2 * node, lazy[node]);
            Apply(2 * node + 1, lazy[node]);
            lazy[node] = 0;
        }
    }

    private void Add(int node, int lo, int hi, int ql, int qr, int delta) {
        if (ql <= lo && hi <= qr) {
            Apply(node, delta);
            return;
        }
        Push(node);
        int mid = (lo + hi) / 2;
        if (ql <= mid) {
            Add(2 * node, lo, mid, ql, qr, delta);
        }
        if (qr > mid) {
            Add(2 * node + 1, mid + 1, hi, ql, qr, delta);
        }
        minVal[node] = Math.Min(minVal[2 * node], minVal[2 * node + 1]);
        maxVal[node] = Math.Max(maxVal[2 * node], maxVal[2 * node + 1]);
    }

    private int LeftmostZero(int size) {
        if (minVal[1] > 0 || maxVal[1] < 0) {
            return -1;
        }
        int node = 1;
        int lo = 0;
        int hi = size - 1;
        while (lo < hi) {
            Push(node);
            int mid = (lo + hi) / 2;
            // adjacent values differ by at most 1, so min <= 0 <= max means a zero exists
            if (minVal[2 * node] <= 0 && 0 <= maxVal[2 * node]) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
        return lo;
    }

    public int LongestBalanced(int[] nums) {
        int n = nums.Length;
        int size = 1;
        while (size < n) {
            size *= 2;
        }
        // leaf l holds (distinct evens - distinct odds) of nums[l..r]; nodes keep min/max of their range
        minVal = new int[2 * size];
        maxVal = new int[2 * size];
        lazy = new int[2 * size];

        int maxNum = 0;
        foreach (int v in nums) {
            maxNum = Math.Max(maxNum, v);
        }
        int[] lastIndexByValue = new int[maxNum + 1];
        Array.Fill(lastIndexByValue, -1);

        int best = 0;
        for (int r = 0; r < n; r++) {
            int v = nums[r];
            Add(1, 0, size - 1, lastIndexByValue[v] + 1, r, v % 2 == 0 ? 1 : -1);
            lastIndexByValue[v] = r;
            int l = LeftmostZero(size);
            if (l != -1 && l <= r) {
                best = Math.Max(best, r - l + 1);
            }
        }
        return best;
    }
}
