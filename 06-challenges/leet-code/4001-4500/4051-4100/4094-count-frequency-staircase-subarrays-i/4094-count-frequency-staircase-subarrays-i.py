# https://leetcode.com/problems/count-frequency-staircase-subarrays-i/

class Solution:
    def countStaircase(self, nums: list[int]) -> int:
        n = len(nums)
        res = 0

        for i in range(n):
            count_by_value = {}
            first_seen = []
            k = 1
            target = 1

            for j in range(i, n):
                value = nums[j]
                if value not in count_by_value:
                    count_by_value[value] = 0
                    first_seen.append(value)
                count_by_value[value] += 1

                # only lengths 1, 3, 6, 10, ... can be a staircase
                if j - i + 1 == target:
                    if len(first_seen) == k and all(
                        count_by_value[seen] == t + 1 for t, seen in enumerate(first_seen)
                    ):
                        res += 1
                    k += 1
                    target += k

        return res
