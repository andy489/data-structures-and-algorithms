# https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/

from bisect import bisect_right


class Solution:
    def countTasks(self, tasks: list[int], shifts: list[int]) -> list[int]:
        n = len(tasks)
        prefix = []
        running = 0
        for t in tasks:
            running += t
            prefix.append(running)  # time needed to finish tasks 0..i
        total = running
        ans = []
        done = 0  # work completed in the current pass over the tasks
        for s in shifts:
            done += s
            if done >= total:
                ans.append(0)
                done = 0  # unused time is discarded, next shift restarts from task 0
            else:
                ans.append(n - bisect_right(prefix, done))
        return ans
