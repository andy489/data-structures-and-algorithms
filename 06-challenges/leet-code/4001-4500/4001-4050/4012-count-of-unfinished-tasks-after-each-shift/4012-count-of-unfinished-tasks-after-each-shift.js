// https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/

/**
 * @param {number[]} tasks
 * @param {number[]} shifts
 * @return {number[]}
 */
var countTasks = function(tasks, shifts) {
    const n = tasks.length;
    const prefix = new Array(n);
    let running = 0;
    for (let i = 0; i < n; i++) {
        running += tasks[i];
        prefix[i] = running; // time needed to finish tasks 0..i (at most 10^14, exact in a double)
    }
    const total = running;
    const ans = new Array(shifts.length);
    let done = 0; // work completed in the current pass over the tasks
    for (let j = 0; j < shifts.length; j++) {
        done += shifts[j];
        if (done >= total) {
            ans[j] = 0;
            done = 0; // unused time is discarded, next shift restarts from task 0
        } else {
            let lo = 0;
            let hi = n; // number of prefix sums <= done
            while (lo < hi) {
                const mid = (lo + hi) >>> 1;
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
};
