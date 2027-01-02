# https://leetcode.com/problems/sum-of-subarray-extremum-ratios-ii/

class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        def solve(lo: int, hi: int) -> float:
            if lo == hi:
                return 1.0
            mid = (lo + hi) // 2
            ans = solve(lo, mid) + solve(mid + 1, hi)

            # right half: running max / min of nums[mid+1..mid+1+k]
            m = hi - mid
            r_max = [0] * m
            r_min = [0] * m
            cur_max = 0
            cur_min = float("inf")
            for k in range(m):
                cur_max = max(cur_max, nums[mid + 1 + k])
                cur_min = min(cur_min, nums[mid + 1 + k])
                r_max[k] = cur_max
                r_min[k] = cur_min
            pre_max = [0.0] * (m + 1)      # sum of r_max[0..k-1]
            pre_inv_min = [0.0] * (m + 1)  # sum of 1 / r_min[0..k-1]
            suf_ratio = [0.0] * (m + 1)    # sum of r_max[k..m-1] / r_min[k..m-1]
            for k in range(m):
                pre_max[k + 1] = pre_max[k] + r_max[k]
                pre_inv_min[k + 1] = pre_inv_min[k] + 1.0 / r_min[k]
            for k in range(m - 1, -1, -1):
                suf_ratio[k] = suf_ratio[k + 1] + r_max[k] / r_min[k]

            # left half: extend i leftwards, advance two monotone pointers
            l_max = 0
            l_min = float("inf")
            p1 = 0  # number of j with r_max[j] <= l_max
            p2 = 0  # number of j with r_min[j] >= l_min
            for i in range(mid, lo - 1, -1):
                l_max = max(l_max, nums[i])
                l_min = min(l_min, nums[i])
                while p1 < m and r_max[p1] <= l_max:
                    p1 += 1
                while p2 < m and r_min[p2] >= l_min:
                    p2 += 1
                a = min(p1, p2)
                b = max(p1, p2)
                ans += a * (l_max / l_min)
                if p1 < p2:
                    ans += (pre_max[p2] - pre_max[p1]) / l_min
                elif p2 < p1:
                    ans += l_max * (pre_inv_min[p1] - pre_inv_min[p2])
                ans += suf_ratio[b]
            return ans

        return solve(0, len(nums) - 1)
