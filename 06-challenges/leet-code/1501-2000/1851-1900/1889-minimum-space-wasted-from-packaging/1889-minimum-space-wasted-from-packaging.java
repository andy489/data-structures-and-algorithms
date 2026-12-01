// https://leetcode.com/problems/minimum-space-wasted-from-packaging/

// Solution: Sort + Prefix Sum + Binary Search per Supplier — O((n + T) log n) time, O(n) space
class Solution {
    public int minWastedSpace(int[] packages, int[][] boxes) {
        final long MOD = 1_000_000_007L;
        int n = packages.length;
        long[] sorted = new long[n];
        for (int i = 0; i < n; i++) {
            sorted[i] = packages[i];
        }
        Arrays.sort(sorted);
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + sorted[i];
        }
        long best = Long.MAX_VALUE;
        for (int[] supplierBoxes : boxes) {
            long[] boxSizes = new long[supplierBoxes.length];
            for (int k = 0; k < supplierBoxes.length; k++) {
                boxSizes[k] = supplierBoxes[k];
            }
            Arrays.sort(boxSizes);
            if (boxSizes[boxSizes.length - 1] < sorted[n - 1]) {
                continue;
            }
            long waste = 0;
            int prev = 0;
            for (long box : boxSizes) {
                int pos = upperBound(sorted, box);
                if (pos == prev) {
                    continue;
                }
                long count = pos - prev;
                long sumPkgs = prefix[pos] - prefix[prev];
                waste += count * box - sumPkgs;
                prev = pos;
            }
            best = Math.min(best, waste);
        }
        if (best == Long.MAX_VALUE) {
            return -1;
        }
        return (int) (best % MOD);
    }

    private int upperBound(long[] arr, long target) {
        int lo = 0, hi = arr.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (arr[mid] <= target) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }
}
