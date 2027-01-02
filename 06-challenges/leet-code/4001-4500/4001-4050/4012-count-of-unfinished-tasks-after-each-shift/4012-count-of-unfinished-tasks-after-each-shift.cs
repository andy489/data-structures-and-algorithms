// https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/

// Solution: Prefix Sums + Binary Search — O(n + m log n) time, O(n) space
public class Solution {
    public int[] CountTasks(int[] tasks, int[] shifts) {
        int n = tasks.Length;
        long[] prefix = new long[n];
        long running = 0;
        for (int i = 0; i < n; i++) {
            running += tasks[i];
            prefix[i] = running; // time needed to finish tasks 0..i
        }
        long total = running;
        int[] ans = new int[shifts.Length];
        long done = 0; // work completed in the current pass over the tasks
        for (int j = 0; j < shifts.Length; j++) {
            done += shifts[j];
            if (done >= total) {
                ans[j] = 0;
                done = 0; // unused time is discarded, next shift restarts from task 0
            } else {
                int lo = 0;
                int hi = n; // number of prefix sums <= done
                while (lo < hi) {
                    int mid = lo + (hi - lo) / 2;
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
