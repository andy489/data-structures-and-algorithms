# https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/

class Solution:
    def minSetBits(self, nums: list[int], k: int) -> int:
        n = len(nums)
        B = 17
        full = (1 << B) - 1

        # pre[i] = AND of nums[blockStart..i], suf[i] = AND of nums[i..blockEnd]
        pre = [0] * n
        suf = [0] * n
        for i in range(n):
            pre[i] = nums[i] if i % k == 0 else pre[i - 1] & nums[i]
        for i in range(n - 1, -1, -1):
            suf[i] = nums[i] if i == n - 1 or (i + 1) % k == 0 else suf[i + 1] & nums[i]

        # has[c] = True if some window AND is a subset of mask c
        has = [False] * (full + 1)
        for i in range(n - k + 1):
            has[suf[i] & pre[i + k - 1]] = True
        for b in range(B):
            bit = 1 << b
            for m in range(full + 1):
                if m & bit and has[m ^ bit]:
                    has[m] = True

        # y is valid iff no window AND is a subset of ~y
        ans = -1
        for y in range(1, full + 1):
            if not has[full ^ y]:
                bits = bin(y).count("1")
                if ans == -1 or bits < ans:
                    ans = bits
        return ans
