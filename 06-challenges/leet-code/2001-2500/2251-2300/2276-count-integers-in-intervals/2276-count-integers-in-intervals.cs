// https://leetcode.com/problems/count-integers-in-intervals/

// Solution: Sorted Disjoint Intervals with Merging — O(log n + k) per Add (amortized), O(1) per Count, O(n) space
public class CountIntervals {
    private readonly List<int> starts = new List<int>();
    private readonly List<int> ends = new List<int>();
    private int total = 0;

    public CountIntervals() {
    }

    public void Add(int left, int right) {
        // first interval with end >= left - 1
        int lo = 0;
        int hi = ends.Count;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (ends[mid] >= left - 1) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        int i = lo;
        // first interval with start > right + 1
        lo = i;
        hi = starts.Count;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (starts[mid] > right + 1) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        int j = lo;
        if (i < j) {
            for (int k = i; k < j; k++) {
                total -= ends[k] - starts[k] + 1;
            }
            left = Math.Min(left, starts[i]);
            right = Math.Max(right, ends[j - 1]);
            starts.RemoveRange(i, j - i);
            ends.RemoveRange(i, j - i);
        }
        starts.Insert(i, left);
        ends.Insert(i, right);
        total += right - left + 1;
    }

    public int Count() {
        return total;
    }
}

/**
 * Your CountIntervals object will be instantiated and called as such:
 * CountIntervals obj = new CountIntervals();
 * obj.Add(left,right);
 * int param_2 = obj.Count();
 */
