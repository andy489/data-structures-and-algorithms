// https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/

// Solution: Complement Counting with Sorted Ends and Binary Search — O(n log n) time, O(n) space
class Solution {
    public long countIntersectingIntervals(int[][] intervals) {
        int n = intervals.length;
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            ends[i] = intervals[i][1];
        }
        Arrays.sort(ends);

        // pairs (i, j) with end_i < start_j; each non-intersecting pair is counted exactly once
        long disjoint = 0;
        for (int[] interval : intervals) {
            disjoint += lowerBound(ends, interval[0]);
        }

        return (long) n * (n - 1) / 2 - disjoint;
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
}
