# https://leetcode.com/problems/design-exam-scores-tracker/

from bisect import bisect_left


class ExamTracker:

    def __init__(self):
        self.times = []
        self.prefix = [0]  # prefix[i] = sum of the first i scores

    def record(self, time: int, score: int) -> None:
        self.times.append(time)
        self.prefix.append(self.prefix[-1] + score)

    def totalScore(self, startTime: int, endTime: int) -> int:
        lo = bisect_left(self.times, startTime)
        hi = bisect_left(self.times, endTime + 1)
        return self.prefix[hi] - self.prefix[lo]


# Your ExamTracker object will be instantiated and called as such:
# obj = ExamTracker()
# obj.record(time,score)
# param_2 = obj.totalScore(startTime,endTime)
