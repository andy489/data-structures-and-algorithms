# https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/


class Solution:
    def longestSubarray(self, nums: list[int], k: int) -> int:
        n = len(nums)
        first = [-1] * k
        best = [-1] * k
        ptr = [0] * k
        order = [0] * k

        first[0] = 0
        cnt = 1

        ans = 0
        pref_mod = 0
        for r in range(1, n + 1):
            m = r - 1
            c = (2 * nums[m]) % k

            for i in range(ptr[c], cnt):
                res = order[i]
                d = (res + c) % k
                if best[d] == -1 or first[res] < best[d]:
                    best[d] = first[res]
            ptr[c] = cnt

            pref_mod = (pref_mod + nums[m]) % k
            if first[pref_mod] == -1:
                first[pref_mod] = r
                order[cnt] = pref_mod
                cnt += 1

            ans = max(ans, r - first[pref_mod])
            if best[pref_mod] != -1:
                ans = max(ans, r - best[pref_mod])

        return ans
