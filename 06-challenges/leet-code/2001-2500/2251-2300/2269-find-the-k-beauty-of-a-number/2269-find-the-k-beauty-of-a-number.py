# https://leetcode.com/problems/find-the-k-beauty-of-a-number/

# Solution: Sliding Window over the Digit String — O(d · k) time, O(d) space
class Solution:
    def divisorSubstrings(self, num: int, k: int) -> int:
        s = str(num)
        count = 0
        for i in range(len(s) - k + 1):
            sub = int(s[i:i + k])
            if sub != 0 and num % sub == 0:
                count += 1
        return count


# Solution 2: Arithmetic Windows (No Strings) — O(d) time, O(1) space
class Solution2:
    def divisorSubstrings(self, num: int, k: int) -> int:
        digits = len(str(num))
        mod = 10 ** k
        count = 0
        rest = num
        for _ in range(digits - k + 1):
            sub = rest % mod
            if sub != 0 and num % sub == 0:
                count += 1
            rest //= 10
        return count
