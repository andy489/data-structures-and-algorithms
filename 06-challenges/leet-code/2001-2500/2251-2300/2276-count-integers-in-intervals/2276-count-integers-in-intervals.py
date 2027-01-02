# https://leetcode.com/problems/count-integers-in-intervals/

from bisect import bisect_left, bisect_right


class CountIntervals:

    def __init__(self):
        self.starts = []
        self.ends = []
        self.total = 0

    def add(self, left: int, right: int) -> None:
        i = bisect_left(self.ends, left - 1)  # first interval with end >= left - 1
        j = bisect_right(self.starts, right + 1)  # first interval with start > right + 1
        if i < j:
            for k in range(i, j):
                self.total -= self.ends[k] - self.starts[k] + 1
            left = min(left, self.starts[i])
            right = max(right, self.ends[j - 1])
        self.starts[i:j] = [left]
        self.ends[i:j] = [right]
        self.total += right - left + 1

    def count(self) -> int:
        return self.total


# Your CountIntervals object will be instantiated and called as such:
# obj = CountIntervals()
# obj.add(left,right)
# param_2 = obj.count()
