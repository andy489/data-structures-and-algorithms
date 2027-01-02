# 4014. Minimum Total Price After Applying Discounts — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-total-price-after-applying-discounts/

---

## Solution: Sort and Pair Largest with Largest (Greedy) — O(n log n + m log m) time, O(1) extra space

**Idea:** Applying a discount of `d` percent to price `p` saves `p * d / 100`. Every discount is at least 1 percent, so using a discount never increases the total; it is always worth using as many discounts as possible, i.e. `k = min(n, m)` of them. Only the `k` largest discounts matter, and they should go to the `k` most expensive items. The total saving is a sum of products `price * discount`, which by the rearrangement inequality is maximised by pairing the largest price with the largest discount, the second largest with the second largest, and so on. All remaining items keep their full price.

**Algorithm:**
1. Sort `prices` and `discounts` in ascending order.
2. Let `k = min(n, m)`. For `i = 0 .. n - 1`, take the `i`-th largest price `p`:
   - if `i < k`, add `p * (100 - d)` where `d` is the `i`-th largest discount;
   - otherwise add `p * 100`.
3. The sum is kept as an exact integer scaled by 100; return it divided by `100.0`.

For `prices = [10,30,21]`, `discounts = [50,60]`: sorted prices descending are `30, 21, 10` and discounts `60, 50`, so the scaled total is `30*40 + 21*50 + 10*100 = 3250` and the answer is `32.5`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n + m log m) — dominated by sorting the two arrays |
| Space | O(1) extra — the arrays are sorted in place (O(log n) for the sort itself) |
