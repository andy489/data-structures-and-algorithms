// https://leetcode.com/problems/minimum-total-price-after-applying-discounts/

// Solution: Sort and Pair Largest with Largest (Greedy) — O(n log n + m log m) time, O(1) extra space
public class Solution {
    public double MinPrice(int[] prices, int[] discounts) {
        int n = prices.Length;
        int m = discounts.Length;
        Array.Sort(prices);
        Array.Sort(discounts);
        int k = Math.Min(n, m);
        long scaledTotal = 0; // total price multiplied by 100, kept exact
        for (int i = 0; i < n; i++) {
            long price = prices[n - 1 - i];
            if (i < k) {
                scaledTotal += price * (100 - discounts[m - 1 - i]);
            } else {
                scaledTotal += price * 100;
            }
        }
        return scaledTotal / 100.0;
    }
}
