// https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/

// Solution: Prefix Sums + Binary Search — O(n + m log n) time, O(n) space
class Solution {
    public int[] countTasks(int[] tasks, int[] shifts) {
        int n = tasks.length;
        long[] prefix = new long[n];
        long running = 0;
        for (int i = 0; i < n; i++) {
            running += tasks[i];
            prefix[i] = running; // time needed to finish tasks 0..i
        }
        long total = running;
        int[] ans = new int[shifts.length];
        long done = 0; // work completed in the current pass over the tasks
        for (int j = 0; j < shifts.length; j++) {
            done += shifts[j];
            if (done >= total) {
                ans[j] = 0;
                done = 0; // unused time is discarded, next shift restarts from task 0
            } else {
                int lo = 0;
                int hi = n; // number of prefix sums <= done
                while (lo < hi) {
                    int mid = (lo + hi) >>> 1;
                    if (prefix[mid] <= done) {
                        lo = mid + 1;
                    } else {
                        hi = mid;
                    }
                }
                ans[j] = n - lo;
            }
        }
        return ans;
    }
}
