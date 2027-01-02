# 3705. Find Golden Hour Customers — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/find-golden-hour-customers/

---

## Solution: SQL — Conditional Aggregation per Customer

**Idea:** Every criterion is a per-customer aggregate, so one `GROUP BY customer_id` is enough. Count all orders, count the orders whose time of day falls inside a peak window (a boolean expression summed as 0/1), count the rated orders (`COUNT(order_rating)` ignores `NULL`), and average the ratings (`AVG` also ignores `NULL`). Then filter on those aggregates and format the output columns.

**Algorithm:**
1. In a CTE `customer_stats`, group `restaurant_orders` by `customer_id` and compute:
   - `total_orders` = `COUNT(*)`
   - `peak_orders` = `SUM` of the condition `TIME(order_timestamp)` in `11:00:00..14:00:00` or `18:00:00..21:00:00`
   - `rated_orders` = `COUNT(order_rating)`
   - `avg_rating` = `AVG(order_rating)`
2. Keep customers with `total_orders >= 3`, `peak_orders * 100 >= 60 * total_orders` (at least 60% peak orders), `rated_orders * 2 >= total_orders` (at least 50% rated) and `avg_rating >= 4.0`. The percentage checks are written with multiplication, so no fractions are compared.
3. Output `peak_hour_percentage = ROUND(100 * peak_orders / total_orders)` and `average_rating = ROUND(avg_rating, 2)`.
4. Order by `average_rating DESC`, then `customer_id DESC`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — grouping by customer (plus sorting the result) |
| Space | O(n) — aggregation state per customer |
