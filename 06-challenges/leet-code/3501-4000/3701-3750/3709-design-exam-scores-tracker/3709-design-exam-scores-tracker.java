// https://leetcode.com/problems/design-exam-scores-tracker/

// Solution: Prefix Sums + Binary Search — O(1) record, O(log n) totalScore, O(n) space
class ExamTracker {
    private List<Integer> times;
    private List<Long> prefix; // prefix.get(i) = sum of the first i scores

    public ExamTracker() {
        times = new ArrayList<>();
        prefix = new ArrayList<>();
        prefix.add(0L);
    }

    public void record(int time, int score) {
        times.add(time);
        prefix.add(prefix.get(prefix.size() - 1) + score);
    }

    public long totalScore(int startTime, int endTime) {
        int lo = firstAtLeast(startTime);
        int hi = firstAtLeast(endTime + 1);
        return prefix.get(hi) - prefix.get(lo);
    }

    // index of the first recorded time >= target (times.size() if none)
    private int firstAtLeast(int target) {
        int lo = 0;
        int hi = times.size();
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (times.get(mid) >= target) {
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
 * obj.record(time,score);
 * long param_2 = obj.totalScore(startTime,endTime);
 */
