# https://leetcode.com/problems/time-needed-to-receive-candy/

class Solution:
    def candyDistribution(self, numAdults: int, numChildren: int) -> int:
        adults = numAdults
        children = numChildren + 1  # Bob is the last child
        time = 0
        while True:
            # unused adult candies (if fewer than 4 adults remain) go to the children
            cap = 8 + max(0, 4 - adults)
            if children <= cap:
                return time
            children -= cap
            adults -= min(adults, 4)
            time += 5
