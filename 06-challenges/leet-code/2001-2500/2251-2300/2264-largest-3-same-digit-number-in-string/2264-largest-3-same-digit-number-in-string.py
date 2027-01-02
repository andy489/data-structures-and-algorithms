# https://leetcode.com/problems/largest-3-same-digit-number-in-string/

class Solution:
    def largestGoodInteger(self, num: str) -> str:
        best = ""  # largest digit that forms a triple, "" means none yet
        for i in range(len(num) - 2):
            if num[i] == num[i + 1] == num[i + 2] and num[i] > best:
                best = num[i]
        return best * 3
