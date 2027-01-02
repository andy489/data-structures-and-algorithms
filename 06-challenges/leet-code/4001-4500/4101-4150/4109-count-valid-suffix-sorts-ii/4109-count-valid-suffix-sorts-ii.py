# https://leetcode.com/problems/count-valid-suffix-sorts-ii/

class Solution:
    def countSuffix(self, nums: list[int], target: list[int]) -> list[int]:
        n = len(nums)
        m = len(target)

        # Z-function of nums + [0] + target: z[n + 1 + k] = lcp(nums, target[k:])
        comb = nums + [0] + target
        length = len(comb)
        z = [0] * length
        l = r = 0
        for i in range(1, length):
            if i < r:
                z[i] = min(r - i, z[i - l])
            while i + z[i] < length and comb[z[i]] == comb[i + z[i]]:
                z[i] += 1
            if i + z[i] > r:
                l, r = i, i + z[i]

        # run_start[j] = start of the maximal non-increasing run of target ending at j
        run_start = [0] * m
        for j in range(1, m):
            run_start[j] = run_start[j - 1] if target[j - 1] >= target[j] else j

        # diff_by_value[v] = count of v in nums - count of v in the current window
        diff_by_value = {}
        non_zero = 0

        def update(v: int, delta: int) -> None:
            nonlocal non_zero
            before = diff_by_value.get(v, 0)
            after = before + delta
            diff_by_value[v] = after
            if before == 0:
                non_zero += 1
            if after == 0:
                non_zero -= 1

        for v in nums:
            update(v, 1)
        for j in range(n):
            update(target[j], -1)

        ans = [0] * (m - n + 1)
        for k in range(m - n + 1):
            if k > 0:
                update(target[k - 1], 1)
                update(target[k + n - 1], -1)
            if non_zero == 0:
                lo = max(0, run_start[k + n - 1] - k)
                hi = min(z[n + 1 + k], n - 1)
                ans[k] = max(0, hi - lo + 1)
        return ans
