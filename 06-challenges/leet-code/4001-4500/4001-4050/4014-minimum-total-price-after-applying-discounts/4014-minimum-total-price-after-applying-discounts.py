# https://leetcode.com/problems/minimum-total-price-after-applying-discounts/

class Solution:
    def minPrice(self, prices: list[int], discounts: list[int]) -> float:
        n = len(prices)
        m = len(discounts)
        prices.sort(reverse=True)
        discounts.sort(reverse=True)
        k = min(n, m)
        scaledTotal = 0  # total price multiplied by 100, kept exact
        for i in range(n):
            if i < k:
                scaledTotal += prices[i] * (100 - discounts[i])
            else:
                scaledTotal += prices[i] * 100
        return scaledTotal / 100
