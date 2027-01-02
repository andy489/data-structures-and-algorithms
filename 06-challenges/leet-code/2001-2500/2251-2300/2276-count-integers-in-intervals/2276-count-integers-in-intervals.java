// https://leetcode.com/problems/count-integers-in-intervals/

// Solution: Sorted Disjoint Intervals with Merging — O(log n + k) per add (amortized), O(1) per count, O(n) space
class CountIntervals {
    private final List<Integer> starts = new ArrayList<>();
    private final List<Integer> ends = new ArrayList<>();
    private int total = 0;

    public CountIntervals() {
    }

    public void add(int left, int right) {
        // first interval with end >= left - 1
        int lo = 0;
        int hi = ends.size();
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (ends.get(mid) >= left - 1) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        int i = lo;
        // first interval with start > right + 1
        lo = i;
        hi = starts.size();
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (starts.get(mid) > right + 1) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        int j = lo;
        if (i < j) {
            for (int k = i; k < j; k++) {
                total -= ends.get(k) - starts.get(k) + 1;
            }
            left = Math.min(left, starts.get(i));
            right = Math.max(right, ends.get(j - 1));
            starts.subList(i, j).clear();
            ends.subList(i, j).clear();
        }
        starts.add(i, left);
        ends.add(i, right);
        total += right - left + 1;
    }

    public int count() {
        return total;
    }
}

/**
 * Your CountIntervals object will be instantiated and called as such:
 * CountIntervals obj = new CountIntervals();
 * obj.add(left,right);
 * int param_2 = obj.count();
 */
