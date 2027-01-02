// https://leetcode.com/problems/design-exam-scores-tracker/

// Solution: Prefix Sums + Binary Search — O(1) Record, O(log n) TotalScore, O(n) space
public class ExamTracker {
    private List<int> times;
    private List<long> prefix; // prefix[i] = sum of the first i scores

    public ExamTracker() {
        times = new List<int>();
        prefix = new List<long>();
        prefix.Add(0L);
    }

    public void Record(int time, int score) {
        times.Add(time);
        prefix.Add(prefix[prefix.Count - 1] + score);
    }

    public long TotalScore(int startTime, int endTime) {
        int lo = FirstAtLeast(startTime);
        int hi = FirstAtLeast(endTime + 1);
        return prefix[hi] - prefix[lo];
    }

    // index of the first recorded time >= target (times.Count if none)
    private int FirstAtLeast(int target) {
        int lo = 0;
        int hi = times.Count;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (times[mid] >= target) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }
}

/**
 * Your ExamTracker object will be instantiated and called as such:
 * ExamTracker obj = new ExamTracker();
 * obj.Record(time,score);
 * long param_2 = obj.TotalScore(startTime,endTime);
 */
